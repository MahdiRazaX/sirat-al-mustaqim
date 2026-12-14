-- Ṣirāṭ al-Mustaqīm: PostgreSQL logical design reference, 2026-12-13.
-- NOT A PRODUCTION MIGRATION. No RLS/auth/storage/publication procedure or
-- immutability triggers are supplied. Do not expose this schema to a data API.
-- Run only on a disposable local database when implementing the real migrations.
BEGIN;
CREATE SCHEMA sirat_reference;
SET LOCAL search_path = sirat_reference, pg_catalog;

CREATE TYPE revision_workflow_state AS ENUM (
  'draft','submitted','triage','sourcing','editorial_review','scholarly_review',
  'approved','scheduled','published','needs_changes','rejected','appealed',
  'withdrawn','superseded','quarantined'
);

CREATE TABLE user_profiles (
  id text PRIMARY KEY,
  actor_type text NOT NULL CHECK (actor_type IN ('human','ai_service','import_service')),
  public_name text,
  verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE role_assignments (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES user_profiles(id),
  role_code text NOT NULL CHECK (role_code IN
    ('contributor','researcher','editor','scholarly_reviewer','board_member','publisher','administrator','ai_drafter','canonical_importer')),
  granted_by text NOT NULL REFERENCES user_profiles(id),
  granted_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  CHECK (revoked_at IS NULL OR revoked_at >= granted_at)
);
CREATE TABLE reviewer_qualifications (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES user_profiles(id),
  scope text NOT NULL,
  qualification_evidence text NOT NULL,
  approved_by text NOT NULL REFERENCES user_profiles(id),
  valid_from timestamptz NOT NULL,
  valid_until timestamptz,
  CHECK (valid_until IS NULL OR valid_until > valid_from)
);
CREATE TABLE traditions (
  id text PRIMARY KEY,
  name text NOT NULL UNIQUE,
  scope_note text NOT NULL
);
CREATE TABLE knowledge_records (
  id text PRIMARY KEY,
  kind text NOT NULL,
  created_by text NOT NULL REFERENCES user_profiles(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  retired_at timestamptz,
  retirement_reason text
);
CREATE TABLE record_revisions (
  id text PRIMARY KEY,
  record_id text NOT NULL REFERENCES knowledge_records(id),
  parent_revision_id text REFERENCES record_revisions(id),
  revision_number integer NOT NULL CHECK (revision_number > 0),
  language text NOT NULL,
  content jsonb NOT NULL CHECK (jsonb_typeof(content) = 'object'),
  evidence_manifest jsonb NOT NULL CHECK (jsonb_typeof(evidence_manifest) = 'object'),
  content_hash text NOT NULL CHECK (content_hash ~ '^[0-9a-f]{64}$'),
  authored_by text NOT NULL REFERENCES user_profiles(id),
  change_reason text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  frozen_at timestamptz,
  UNIQUE (record_id, revision_number),
  UNIQUE (id, record_id),
  UNIQUE (id, content_hash)
);
CREATE INDEX record_revisions_record_idx ON record_revisions(record_id, created_at DESC);
-- Workflow state is mutable operational metadata, separate from frozen content.
-- Allowed actor/transition rules and append-only history require implementation.
CREATE TABLE revision_workflow_states (
  revision_id text PRIMARY KEY REFERENCES record_revisions(id),
  state revision_workflow_state NOT NULL DEFAULT 'draft',
  changed_by text NOT NULL REFERENCES user_profiles(id),
  changed_at timestamptz NOT NULL DEFAULT now(),
  reason text NOT NULL
);
CREATE TABLE revision_workflow_events (
  id text PRIMARY KEY,
  revision_id text NOT NULL REFERENCES record_revisions(id),
  from_state revision_workflow_state,
  to_state revision_workflow_state NOT NULL,
  actor_id text NOT NULL REFERENCES user_profiles(id),
  occurred_at timestamptz NOT NULL DEFAULT now(),
  reason text NOT NULL,
  CHECK (from_state IS NULL OR from_state <> to_state)
);
CREATE INDEX revision_workflow_events_revision_idx
  ON revision_workflow_events(revision_id, occurred_at);

CREATE TABLE sources (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  title text NOT NULL,
  original_language text,
  author_attribution text,
  work_type text NOT NULL,
  composition_date_note text,
  canonical_url text,
  attribution_status text NOT NULL DEFAULT 'unverified'
    CHECK (attribution_status IN ('unverified','attributed','disputed','verified_bibliography'))
);
CREATE TABLE source_editions (
  id text PRIMARY KEY,
  source_id text NOT NULL REFERENCES sources(id),
  edition_label text NOT NULL,
  publisher text,
  editor_name text,
  translator_name text,
  language text NOT NULL,
  publication_date_literal text,
  identifier text,
  digital_witness_url text,
  sha256 text CHECK (sha256 IS NULL OR sha256 ~ '^[0-9a-f]{64}$')
);
CREATE INDEX source_editions_source_idx ON source_editions(source_id);
CREATE TABLE source_licenses (
  id text PRIMARY KEY,
  name text NOT NULL,
  spdx_identifier text,
  terms_url text,
  conditions_summary text NOT NULL,
  verified_at timestamptz,
  verified_by text REFERENCES user_profiles(id)
);
CREATE TABLE rights_clearances (
  id text PRIMARY KEY,
  edition_id text NOT NULL REFERENCES source_editions(id),
  license_id text REFERENCES source_licenses(id),
  intended_use text NOT NULL CHECK (intended_use IN
    ('metadata','link','quotation','full_text','translation','ocr','embedding','ai_retrieval','download','image','audio')),
  status text NOT NULL CHECK (status IN ('pending','cleared','denied','expired','revoked')),
  basis text NOT NULL,
  evidence_url text,
  decision_by text REFERENCES user_profiles(id),
  decided_at timestamptz,
  expires_at timestamptz,
  attribution_required text,
  restrictions text,
  CHECK (status <> 'cleared' OR (decision_by IS NOT NULL AND decided_at IS NOT NULL))
);
CREATE INDEX rights_clearances_edition_idx ON rights_clearances(edition_id, intended_use, status);
CREATE TABLE source_passages (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  edition_id text NOT NULL REFERENCES source_editions(id),
  locator text NOT NULL,
  language text NOT NULL,
  text_verbatim text,
  text_sha256 text CHECK (text_sha256 IS NULL OR text_sha256 ~ '^[0-9a-f]{64}$'),
  page_image_object_key text,
  transcription_status text NOT NULL DEFAULT 'not_transcribed'
    CHECK (transcription_status IN ('not_transcribed','ocr_unverified','transcribed','human_verified')),
  context_note text,
  UNIQUE (edition_id, locator, language)
);
CREATE TABLE dataset_imports (
  id text PRIMARY KEY,
  edition_id text NOT NULL REFERENCES source_editions(id),
  rights_clearance_id text NOT NULL REFERENCES rights_clearances(id),
  upstream_url text NOT NULL,
  upstream_version text NOT NULL,
  retrieved_at timestamptz NOT NULL,
  sha256 text NOT NULL CHECK (sha256 ~ '^[0-9a-f]{64}$'),
  adapter_version text NOT NULL,
  manifest jsonb NOT NULL CHECK (jsonb_typeof(manifest) = 'object'),
  validation_status text NOT NULL CHECK (validation_status IN ('staged','failed','validated','human_verified')),
  verified_by text REFERENCES user_profiles(id),
  verified_at timestamptz,
  UNIQUE (edition_id, upstream_version, sha256, adapter_version)
);

CREATE TABLE entities (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  entity_type text NOT NULL CHECK (entity_type IN ('person','place','topic','concept','event','organization')),
  preferred_name text NOT NULL,
  original_name text,
  honorific_first_mention text,
  biography_note text
);
CREATE TABLE entity_aliases (
  id text PRIMARY KEY,
  entity_id text NOT NULL REFERENCES entities(id),
  language text NOT NULL,
  alias text NOT NULL,
  normalized_alias text NOT NULL,
  alias_kind text NOT NULL DEFAULT 'name',
  UNIQUE (entity_id, language, alias)
);
CREATE INDEX entity_aliases_lookup_idx ON entity_aliases(normalized_alias);
CREATE TABLE scholars (
  id text PRIMARY KEY REFERENCES entities(id),
  tradition_id text REFERENCES traditions(id),
  affiliation_note text,
  bibliography_passage_id text REFERENCES source_passages(id),
  public_reviewer_profile_id text REFERENCES user_profiles(id)
);

CREATE TABLE quran_datasets (
  id text PRIMARY KEY,
  import_id text NOT NULL REFERENCES dataset_imports(id),
  name text NOT NULL,
  version text NOT NULL,
  reading text NOT NULL,
  script text NOT NULL,
  orthography text NOT NULL,
  numbering_convention text NOT NULL,
  tokenization_convention text NOT NULL,
  basmala_policy text NOT NULL,
  full_sha256 text NOT NULL CHECK (full_sha256 ~ '^[0-9a-f]{64}$'),
  approved_by text REFERENCES user_profiles(id),
  approved_at timestamptz,
  UNIQUE (name, version)
);
CREATE TABLE quran_surahs (
  id text PRIMARY KEY,
  dataset_id text NOT NULL REFERENCES quran_datasets(id),
  surah_number integer NOT NULL CHECK (surah_number BETWEEN 1 AND 114),
  name_arabic text NOT NULL,
  name_transliteration text,
  UNIQUE (dataset_id, surah_number)
);
CREATE TABLE quran_verses (
  id text PRIMARY KEY,
  surah_id text NOT NULL REFERENCES quran_surahs(id),
  ayah_number integer NOT NULL CHECK (ayah_number > 0),
  text_verbatim text NOT NULL,
  text_sha256 text NOT NULL CHECK (text_sha256 ~ '^[0-9a-f]{64}$'),
  search_normalized text NOT NULL,
  normalization_version text NOT NULL,
  source_passage_id text REFERENCES source_passages(id),
  UNIQUE (surah_id, ayah_number)
);
CREATE TABLE quran_roots (
  id text PRIMARY KEY,
  dataset_id text NOT NULL REFERENCES quran_datasets(id),
  root_arabic text NOT NULL,
  normalized_key text NOT NULL,
  UNIQUE (dataset_id, normalized_key)
);
CREATE TABLE quran_lemmas (
  id text PRIMARY KEY,
  dataset_id text NOT NULL REFERENCES quran_datasets(id),
  lemma_arabic text NOT NULL,
  root_id text REFERENCES quran_roots(id),
  analysis_source text NOT NULL
);
CREATE TABLE quran_tokens (
  id text PRIMARY KEY,
  verse_id text NOT NULL REFERENCES quran_verses(id),
  word_position integer NOT NULL CHECK (word_position > 0),
  surface_text text NOT NULL,
  lemma_id text REFERENCES quran_lemmas(id),
  root_id text REFERENCES quran_roots(id),
  analysis_note text,
  UNIQUE (verse_id, word_position)
);
CREATE INDEX quran_tokens_root_idx ON quran_tokens(root_id);
-- Primary token root/lemma fields are convenience projections only. Competing
-- source analyses are preserved here and never overwrite another source's row.
CREATE TABLE quran_token_analyses (
  id text PRIMARY KEY,
  token_id text NOT NULL REFERENCES quran_tokens(id),
  annotation_import_id text NOT NULL REFERENCES dataset_imports(id),
  upstream_analysis_key text NOT NULL,
  root_id text REFERENCES quran_roots(id),
  lemma_id text REFERENCES quran_lemmas(id),
  features jsonb NOT NULL CHECK (jsonb_typeof(features) = 'object'),
  alignment_status text NOT NULL CHECK (alignment_status IN ('exact','human_verified','partial','unresolved')),
  alignment_note text NOT NULL,
  UNIQUE (token_id, annotation_import_id, upstream_analysis_key)
);
CREATE TABLE external_id_mappings (
  id text PRIMARY KEY,
  import_id text NOT NULL REFERENCES dataset_imports(id),
  external_namespace text NOT NULL,
  external_version text NOT NULL,
  external_id text NOT NULL,
  target_kind text NOT NULL CHECK (target_kind IN ('verse','token','morpheme','analysis','entity','source','event')),
  target_id text NOT NULL,
  mapping_version text NOT NULL,
  alignment_status text NOT NULL CHECK (alignment_status IN ('exact','human_verified','partial','unresolved')),
  alignment_note text NOT NULL,
  UNIQUE (import_id, external_namespace, external_version, external_id, target_kind, target_id, mapping_version)
  -- target_id is polymorphic; validate target existence/kind in the importer.
);
CREATE INDEX external_id_mappings_lookup_idx
  ON external_id_mappings(external_namespace, external_version, external_id);
CREATE TABLE quran_morphemes (
  id text PRIMARY KEY,
  token_id text NOT NULL REFERENCES quran_tokens(id),
  segment_position integer NOT NULL CHECK (segment_position > 0),
  surface_text text NOT NULL,
  features jsonb NOT NULL CHECK (jsonb_typeof(features) = 'object'),
  annotation_import_id text NOT NULL REFERENCES dataset_imports(id),
  token_analysis_id text REFERENCES quran_token_analyses(id),
  UNIQUE (token_id, segment_position, annotation_import_id)
);
CREATE TABLE quran_translations (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  verse_id text NOT NULL REFERENCES quran_verses(id),
  edition_id text NOT NULL REFERENCES source_editions(id),
  language text NOT NULL,
  translated_text text NOT NULL,
  source_passage_id text REFERENCES source_passages(id),
  UNIQUE (verse_id, edition_id, language)
);
CREATE TABLE tafsir_passages (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  first_verse_id text NOT NULL REFERENCES quran_verses(id),
  last_verse_id text NOT NULL REFERENCES quran_verses(id),
  tradition_id text REFERENCES traditions(id),
  scope_note text NOT NULL
);

CREATE TABLE hadith_reports (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  collection_reference text NOT NULL,
  matn_language text NOT NULL,
  matn_text text,
  attribution_note text NOT NULL
);
CREATE TABLE hadith_narrators (
  id text PRIMARY KEY REFERENCES entities(id),
  disambiguation_note text NOT NULL
);
CREATE TABLE hadith_chains (
  id text PRIMARY KEY,
  report_id text NOT NULL REFERENCES hadith_reports(id),
  chain_label text NOT NULL,
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  completeness text NOT NULL CHECK (completeness IN ('complete_as_recorded','partial','unknown'))
);
CREATE TABLE hadith_chain_members (
  chain_id text NOT NULL REFERENCES hadith_chains(id),
  sequence_number integer NOT NULL CHECK (sequence_number > 0),
  narrator_id text REFERENCES hadith_narrators(id),
  name_as_recorded text NOT NULL,
  identification_note text,
  PRIMARY KEY (chain_id, sequence_number)
);
CREATE TABLE hadith_variants (
  id text PRIMARY KEY,
  report_a_id text NOT NULL REFERENCES hadith_reports(id),
  report_b_id text NOT NULL REFERENCES hadith_reports(id),
  relationship_note text NOT NULL,
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  CHECK (report_a_id <> report_b_id)
);
CREATE TABLE hadith_gradings (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  report_id text NOT NULL REFERENCES hadith_reports(id),
  chain_id text REFERENCES hadith_chains(id),
  scholar_id text NOT NULL REFERENCES scholars(id),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  grade_literal text NOT NULL,
  method_note text NOT NULL,
  scope_note text NOT NULL
);

CREATE TABLE claims (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  proposition text NOT NULL,
  claim_type text NOT NULL CHECK (claim_type IN ('textual','historical','linguistic','theological','philosophical','juridical','bibliographic')),
  scope_note text NOT NULL,
  primary_entity_id text REFERENCES entities(id)
);
CREATE TABLE relationships (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  subject_entity_id text NOT NULL REFERENCES entities(id),
  predicate text NOT NULL,
  object_entity_id text NOT NULL REFERENCES entities(id),
  assertion_claim_id text NOT NULL REFERENCES claims(id),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  qualification_note text
);
CREATE TABLE positions (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  claim_id text NOT NULL REFERENCES claims(id),
  scholar_id text REFERENCES scholars(id),
  tradition_id text REFERENCES traditions(id),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  position_text text NOT NULL,
  attribution_note text NOT NULL
);
CREATE TABLE arguments (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  position_id text NOT NULL REFERENCES positions(id),
  conclusion_claim_id text NOT NULL REFERENCES claims(id),
  reasoning text NOT NULL,
  assumptions text NOT NULL,
  limitations text NOT NULL,
  source_passage_id text REFERENCES source_passages(id)
);
CREATE TABLE argument_premises (
  argument_id text NOT NULL REFERENCES arguments(id),
  premise_claim_id text NOT NULL REFERENCES claims(id),
  sequence_number integer NOT NULL CHECK (sequence_number > 0),
  premise_role text NOT NULL CHECK (premise_role IN ('asserted','assumed','contested','derived')),
  PRIMARY KEY (argument_id, sequence_number)
);
CREATE TABLE evidence_families (
  id text PRIMARY KEY,
  label text NOT NULL,
  origin_passage_id text REFERENCES source_passages(id),
  dependence_note text NOT NULL,
  uncertainty_note text NOT NULL
);
CREATE TABLE evidence_links (
  id text PRIMARY KEY,
  claim_id text NOT NULL REFERENCES claims(id),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  evidence_family_id text REFERENCES evidence_families(id),
  relation text NOT NULL CHECK (relation IN ('supports','challenges','context','mentions')),
  rationale text NOT NULL,
  independence_note text NOT NULL
);
CREATE INDEX evidence_links_claim_idx ON evidence_links(claim_id);
CREATE TABLE comparisons (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  claim_id text NOT NULL REFERENCES claims(id),
  position_a_id text NOT NULL REFERENCES positions(id),
  position_b_id text NOT NULL REFERENCES positions(id),
  rule_code text CHECK (rule_code IN ('R01','R02','R03','R04')),
  classification_state text NOT NULL CHECK (classification_state IN
    ('classified','partial','mixed','not_addressed','insufficient_evidence','intra_tradition_disagreement')),
  rationale text NOT NULL,
  CHECK (position_a_id <> position_b_id),
  CHECK ((classification_state = 'classified') = (rule_code IS NOT NULL))
);
CREATE TABLE comparison_dimensions (
  comparison_id text NOT NULL REFERENCES comparisons(id),
  dimension text NOT NULL CHECK (dimension IN ('occurrence','details','wording','meaning','implications','conclusion','evidence')),
  agreement text NOT NULL CHECK (agreement IN ('same','different','partial','unknown','not_addressed','mixed')),
  rationale text NOT NULL,
  PRIMARY KEY (comparison_id, dimension)
);
CREATE TABLE methodology_versions (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  name text NOT NULL,
  version text NOT NULL,
  rubric jsonb NOT NULL CHECK (jsonb_typeof(rubric) = 'object'),
  numeric_scoring_enabled boolean NOT NULL DEFAULT false,
  board_approval_revision_id text REFERENCES record_revisions(id),
  UNIQUE (name, version)
);
CREATE TABLE mizan_assessments (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  comparison_id text NOT NULL REFERENCES comparisons(id),
  methodology_id text NOT NULL REFERENCES methodology_versions(id),
  finding text NOT NULL CHECK (finding IN
    ('supports_shia_position','supports_sunni_position','common_ground','inconclusive','insufficient_evidence','pending_review')),
  scope_note text NOT NULL,
  evidence_matrix jsonb NOT NULL CHECK (jsonb_typeof(evidence_matrix) = 'array'),
  counterarguments text NOT NULL,
  limitations text NOT NULL
  -- No numeric or sect-wide aggregate field exists in the launch model.
);

CREATE TABLE events (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  entity_id text NOT NULL UNIQUE REFERENCES entities(id),
  event_kind text NOT NULL,
  narrative_scope text NOT NULL
);
CREATE TABLE historical_accounts (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  event_id text REFERENCES events(id),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  report_id text REFERENCES hadith_reports(id),
  account_summary text NOT NULL,
  authenticity_attribution text NOT NULL,
  authenticity_passage_id text REFERENCES source_passages(id),
  devotional_context_note text
);
CREATE TABLE coverage_assessments (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  account_id text NOT NULL REFERENCES historical_accounts(id),
  coverage_code text NOT NULL CHECK (coverage_code IN ('C01','C02','C03','C04','C05','C06','C07')),
  searched_at timestamptz NOT NULL,
  corpus_scope jsonb NOT NULL CHECK (jsonb_typeof(corpus_scope) = 'array'),
  search_method text NOT NULL,
  limitations text NOT NULL
);
CREATE TABLE event_date_assertions (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  event_id text NOT NULL REFERENCES events(id),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  historical_account_id text REFERENCES historical_accounts(id),
  original_literal text NOT NULL,
  calendar_system text NOT NULL CHECK (calendar_system IN ('hijri_lunar','gregorian','julian','relative','unknown')),
  era text NOT NULL CHECK (era IN ('AH','BH','CE','BCE','not_applicable','unknown')),
  year_number integer CHECK (year_number IS NULL OR year_number > 0),
  month_number integer CHECK (month_number IS NULL OR month_number BETWEEN 1 AND 12),
  day_number integer CHECK (day_number IS NULL OR day_number BETWEEN 1 AND 31),
  precision text NOT NULL CHECK (precision IN ('day','month','year','range','relative','undated')),
  range_end_literal text,
  relative_to_event_id text REFERENCES events(id),
  relative_relation text CHECK (relative_relation IN ('before','after','during','contemporaneous')),
  uncertainty_note text NOT NULL,
  attribution_note text NOT NULL,
  CHECK (precision <> 'day' OR (month_number IS NOT NULL AND day_number IS NOT NULL)),
  CHECK (precision <> 'month' OR month_number IS NOT NULL),
  CHECK (precision <> 'year' OR year_number IS NOT NULL),
  CHECK (precision <> 'relative' OR (relative_to_event_id IS NOT NULL AND relative_relation IS NOT NULL)),
  CHECK (precision <> 'undated' OR (year_number IS NULL AND month_number IS NULL AND day_number IS NULL))
);
CREATE INDEX event_date_assertions_event_idx ON event_date_assertions(event_id);
CREATE TABLE date_conversions (
  id text PRIMARY KEY,
  assertion_id text NOT NULL REFERENCES event_date_assertions(id),
  method_name text NOT NULL,
  method_version text NOT NULL,
  location_or_authority text,
  result_calendar text NOT NULL,
  earliest_date_literal text NOT NULL,
  latest_date_literal text NOT NULL,
  calculated_at timestamptz NOT NULL,
  is_observed boolean NOT NULL DEFAULT false,
  observation_source_passage_id text REFERENCES source_passages(id),
  limitations text NOT NULL,
  CHECK (NOT is_observed OR observation_source_passage_id IS NOT NULL)
);
CREATE TABLE calendar_observances (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  event_id text REFERENCES events(id),
  date_assertion_id text REFERENCES event_date_assertions(id),
  tradition_id text REFERENCES traditions(id),
  title text NOT NULL,
  observance_type text NOT NULL CHECK (observance_type IN ('historical_event','anniversary','recommended_act','supplication')),
  recurrence jsonb NOT NULL CHECK (jsonb_typeof(recurrence) = 'object'),
  source_passage_id text NOT NULL REFERENCES source_passages(id),
  authority_note text NOT NULL,
  sunset_boundary_note text NOT NULL,
  limitations text NOT NULL
);

CREATE TABLE articles (
  id text PRIMARY KEY REFERENCES knowledge_records(id),
  slug text NOT NULL UNIQUE,
  primary_entity_id text REFERENCES entities(id),
  article_kind text NOT NULL
);
CREATE TABLE article_revisions (
  revision_id text PRIMARY KEY REFERENCES record_revisions(id),
  article_id text NOT NULL REFERENCES articles(id),
  title text NOT NULL,
  body_markdown text NOT NULL,
  claim_revision_manifest jsonb NOT NULL CHECK (jsonb_typeof(claim_revision_manifest) = 'array')
);
CREATE TABLE submissions (
  id text PRIMARY KEY,
  submitted_by text NOT NULL REFERENCES user_profiles(id),
  submission_type text NOT NULL CHECK (submission_type IN ('new_evidence','correction','challenge','new_article')),
  target_record_id text REFERENCES knowledge_records(id),
  submission_text text NOT NULL,
  source_reference text,
  consent_version text NOT NULL,
  status text NOT NULL CHECK (status IN ('received','triaged','researching','reviewing','accepted','rejected','returned','withdrawn')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE review_tasks (
  id text PRIMARY KEY,
  revision_id text NOT NULL REFERENCES record_revisions(id),
  assigned_to text NOT NULL REFERENCES user_profiles(id),
  required_scope text NOT NULL,
  assigned_by text NOT NULL REFERENCES user_profiles(id),
  status text NOT NULL CHECK (status IN ('assigned','in_progress','completed','declined','superseded')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE review_decisions (
  id text PRIMARY KEY,
  task_id text NOT NULL REFERENCES review_tasks(id),
  revision_id text NOT NULL,
  revision_hash text NOT NULL,
  reviewer_id text NOT NULL REFERENCES user_profiles(id),
  qualification_id text REFERENCES reviewer_qualifications(id),
  decision text NOT NULL CHECK (decision IN ('approve','reject','changes_required','abstain','withdraw')),
  rationale text NOT NULL,
  limitations text NOT NULL,
  conflict_declaration text NOT NULL,
  decided_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (revision_id, revision_hash) REFERENCES record_revisions(id, content_hash)
);
CREATE INDEX review_decisions_revision_idx ON review_decisions(revision_id, decision);
CREATE TABLE appeals (
  id text PRIMARY KEY,
  submission_id text REFERENCES submissions(id),
  review_decision_id text REFERENCES review_decisions(id),
  appellant_id text NOT NULL REFERENCES user_profiles(id),
  reason text NOT NULL,
  independent_assignee_id text REFERENCES user_profiles(id),
  status text NOT NULL CHECK (status IN ('received','assigned','reviewing','resolved')),
  resolution text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (submission_id IS NOT NULL OR review_decision_id IS NOT NULL)
);
CREATE TABLE publication_releases (
  id text PRIMARY KEY,
  publisher_id text NOT NULL REFERENCES user_profiles(id),
  idempotency_key text NOT NULL UNIQUE,
  release_type text NOT NULL CHECK (release_type IN ('publish','correct','retract','restore')),
  change_reason text NOT NULL,
  released_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE release_items (
  release_id text NOT NULL REFERENCES publication_releases(id),
  record_id text NOT NULL REFERENCES knowledge_records(id),
  revision_id text NOT NULL,
  revision_hash text NOT NULL,
  PRIMARY KEY (release_id, record_id),
  UNIQUE (release_id, record_id, revision_id),
  FOREIGN KEY (revision_id, record_id) REFERENCES record_revisions(id, record_id),
  FOREIGN KEY (revision_id, revision_hash) REFERENCES record_revisions(id, content_hash)
);
CREATE TABLE public_record_heads (
  record_id text PRIMARY KEY REFERENCES knowledge_records(id),
  release_id text NOT NULL,
  revision_id text NOT NULL,
  visibility text NOT NULL CHECK (visibility IN ('public','retracted')),
  FOREIGN KEY (release_id, record_id, revision_id)
    REFERENCES release_items(release_id, record_id, revision_id)
);
CREATE TABLE research_jobs (
  id text PRIMARY KEY,
  requested_by text NOT NULL REFERENCES user_profiles(id),
  question text NOT NULL,
  purpose text NOT NULL,
  status text NOT NULL CHECK (status IN ('queued','leased','running','completed','failed','cancelled','dead_letter')),
  budget_manifest jsonb NOT NULL CHECK (jsonb_typeof(budget_manifest) = 'object'),
  idempotency_key text NOT NULL UNIQUE,
  attempts integer NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  lease_until timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
CREATE TABLE research_job_sources (
  job_id text NOT NULL REFERENCES research_jobs(id),
  revision_id text NOT NULL REFERENCES record_revisions(id),
  rights_clearance_id text NOT NULL REFERENCES rights_clearances(id),
  PRIMARY KEY (job_id, revision_id, rights_clearance_id)
);
CREATE TABLE ai_outputs (
  id text PRIMARY KEY,
  job_id text REFERENCES research_jobs(id),
  output_kind text NOT NULL CHECK (output_kind IN ('draft','verification_proposal','approved_corpus_answer')),
  label text NOT NULL,
  content jsonb NOT NULL CHECK (jsonb_typeof(content) = 'object'),
  retrieval_revision_manifest jsonb NOT NULL CHECK (jsonb_typeof(retrieval_revision_manifest) = 'array'),
  provider_model_version text NOT NULL,
  prompt_version text NOT NULL,
  generated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE audit_events (
  id text PRIMARY KEY,
  actor_id text NOT NULL REFERENCES user_profiles(id),
  action text NOT NULL,
  record_id text REFERENCES knowledge_records(id),
  revision_id text REFERENCES record_revisions(id),
  release_id text REFERENCES publication_releases(id),
  occurred_at timestamptz NOT NULL DEFAULT now(),
  request_id text NOT NULL,
  payload_redacted jsonb NOT NULL CHECK (jsonb_typeof(payload_redacted) = 'object'),
  previous_event_hash text CHECK (previous_event_hash IS NULL OR previous_event_hash ~ '^[0-9a-f]{64}$'),
  event_hash text NOT NULL CHECK (event_hash ~ '^[0-9a-f]{64}$')
);
CREATE INDEX audit_events_record_idx ON audit_events(record_id, occurred_at);
CREATE INDEX research_jobs_queue_idx ON research_jobs(status, created_at);
COMMIT;

-- Required implementation work before production:
-- * private auth mapping, role grants and reviewer-person independence checks;
-- * RLS on every exposed table plus matching object-storage policies;
-- * immutable submitted revisions, reviews, imports, source text and audit triggers;
-- * same-record parent revision/task/article revision checks;
-- * same-dataset Quran annotation and ordered tafsir-range validation;
-- * report/chain consistency and historical date/calendar-validity validation;
-- * transactional human release/retraction function with rights/method/review gates;
-- * exact frozen dependency manifests and released rights-filtered read projections;
-- * indexes for measured production query plans and every relevant foreign key;
-- * denial tests under actual visitor/contributor/AI/reviewer/publisher roles.
