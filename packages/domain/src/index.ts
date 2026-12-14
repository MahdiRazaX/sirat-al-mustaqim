/** Browser-safe domain contracts. No credentials, filesystem, or publication adapter. */
export const SYNTHETIC_LABEL = 'Synthetic fixture — not historical evidence.';
export const AI_DISCLOSURE = 'AI-generated answer from approved published knowledge';

export type RightsStatus = 'pending' | 'permitted' | 'denied' | 'revoked';
export type RecordState = 'draft' | 'submitted' | 'needs_changes' | 'approved' | 'published' | 'withdrawn';
export type Role = 'contributor' | 'researcher' | 'editor' | 'reviewer' | 'publisher' | 'administrator';
export interface Actor {
  id: string;
  personId: string;
  kind: 'human' | 'ai' | 'anonymous';
  roles: readonly Role[];
  verified: boolean;
}
export class DomainError extends Error {
  constructor(public readonly code: 'INVALID_INPUT' | 'FORBIDDEN' | 'NOT_FOUND' | 'STALE_REVISION' | 'REVIEW_REQUIRED' | 'RIGHTS_BLOCKED' | 'PUBLICATION_DISABLED', message: string) {
    super(message);
    this.name = 'DomainError';
  }
}

export interface Citation {
  id: string;
  sourceId: string;
  editionId: string;
  title: string;
  author: string;
  locator: string;
  language: string;
  sourceStatus: string;
  rightsStatus: RightsStatus;
  limitations: string;
  synthetic: boolean;
}
export const DEMO_CITATIONS: readonly Citation[] = Object.freeze([
  Object.freeze({
    id: 'cit_demo_a', sourceId: 'src_demo', editionId: 'edn_demo',
    title: 'Demonstration source A', author: 'Fictional author',
    locator: 'Fictional edition · demonstration section 1', language: 'en',
    sourceStatus: 'Fictional source · not verified', rightsStatus: 'pending', synthetic: true,
    limitations: 'Interface specimen only. No historical source, approved edition, or release exists.',
  }),
  Object.freeze({
    id: 'cit_demo_b', sourceId: 'src_demo_b', editionId: 'edn_demo_b',
    title: 'Demonstration source B', author: 'Fictional author',
    locator: 'Fictional edition · demonstration section 2', language: 'en',
    sourceStatus: 'Fictional source · not verified', rightsStatus: 'pending', synthetic: true,
    limitations: 'Alternative-date specimen only. This is not independent historical evidence.',
  }),
]);

export interface DateAssertion {
  id: string;
  eventId: string;
  citationId: string;
  calendarSystem: 'hijri_lunar';
  yearNumber: null;
  monthNumber: number;
  monthName: string;
  dayNumber: number;
  precision: 'day';
  uncertaintyNote: string;
  attributionNote: string;
  synthetic: true;
}
const dateAssertions: readonly DateAssertion[] = Object.freeze([10, 11].map((day, index) => Object.freeze({
  id: `dat_demo_${index === 0 ? 'a' : 'b'}`, eventId: 'evt_demo',
  citationId: `cit_demo_${index === 0 ? 'a' : 'b'}`, calendarSystem: 'hijri_lunar' as const,
  yearNumber: null, monthNumber: 1, monthName: 'Muharram', dayNumber: day,
  precision: 'day' as const, synthetic: true as const,
  uncertaintyNote: 'Year unknown. No Gregorian conversion or observed-date claim is available.',
  attributionNote: `Fictional source ${index === 0 ? 'A' : 'B'} supplies this alternative date.`,
})));
export const DEMO_EVENT = Object.freeze({
  id: 'evt_demo', title: 'An event with two recorded dates',
  summary: 'A fictional event demonstrates how alternative dates remain visible together.',
  synthetic: true, label: SYNTHETIC_LABEL, assertions: dateAssertions,
});

export interface WordFixture {
  id: string;
  text: string;
  reference: string;
  position: number;
  language: 'ar';
  synthetic: true;
  canonical: false;
  annotation: {
    releaseId: string;
    source: string;
    lemma: string | null;
    root: string | null;
    morphology: string;
    synthetic: true;
  };
}
export const DEMO_WORDS: readonly WordFixture[] = Object.freeze([
  Object.freeze({ id: 'wrd_demo_1', text: 'كِتَاب', reference: 'Language UI fixture · token 1', position: 1, language: 'ar', synthetic: true, canonical: false,
    annotation: Object.freeze({ releaseId: 'ann_demo_v1', source: 'Synthetic language-interface annotation', lemma: 'كِتَاب', root: 'ك ت ب', morphology: 'Synthetic nominal-token analysis; not a reviewed linguistic annotation.', synthetic: true }),
  }),
  Object.freeze({ id: 'wrd_demo_2', text: 'كِتَاب', reference: 'Language UI fixture · token 2', position: 2, language: 'ar', synthetic: true, canonical: false,
    annotation: Object.freeze({ releaseId: 'ann_demo_v1', source: 'Synthetic language-interface annotation', lemma: null, root: null, morphology: 'Not assigned. This repeated display word has its own occurrence ID.', synthetic: true }),
  }),
]);
export const DEMO_MIZAN = Object.freeze({
  id: 'mzn_demo', proposition: 'How should two fictional accounts be compared?',
  finding: 'pending_review', displayLabel: 'Pending scholarly review',
  methodologyVersion: 'met_demo_unratified', ruleCode: null, comparisonState: 'partial',
  synthetic: true, numericScoringEnabled: false,
  evidenceMatrix: Object.freeze([
    Object.freeze({ citationId: 'cit_demo_a', relation: 'context', position: 'Position A', note: 'Demonstrates source presence; no conclusion is established.' }),
    Object.freeze({ citationId: 'cit_demo_b', relation: 'challenges', position: 'Position B', note: 'A fictional contrary account remains visible.' }),
  ]),
  limitations: 'No historical evidence or qualified review has been supplied. The method is unratified.',
  dissent: 'No scholarly decisions exist. The demonstration cannot establish an approved finding.',
});

export interface KnowledgeRecord {
  id: string;
  revisionId: string;
  title: string;
  text: string;
  state: RecordState;
  synthetic: boolean;
  rightsStatus: RightsStatus;
  releasedRevisionId: string | null;
  citations: readonly Citation[];
  answerEligible: boolean;
}
/** A published-looking flag cannot turn a fixture or rights-blocked citation into public knowledge. */
export function getPublicRecords(records: readonly KnowledgeRecord[]): KnowledgeRecord[] {
  return records.filter(record => record.state === 'published' && !record.synthetic && record.rightsStatus === 'permitted'
    && record.releasedRevisionId === record.revisionId && record.citations.length > 0
    && record.citations.every(citation => !citation.synthetic && citation.rightsStatus === 'permitted'));
}
export function normalizeSearch(text: string): string {
  return text.normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0640]/gu, '').toLowerCase().replace(/\s+/gu, ' ').trim();
}
export interface DemoSearchHit { id: string; title: string; href: string; reason: string; synthetic: true; }
const demoHits: readonly DemoSearchHit[] = Object.freeze([
  { id: 'article_demo', title: 'Reading a claim through its sources', href: '/wiki/straight-path', reason: 'Demonstration article', synthetic: true },
  { id: 'wrd_demo_1', title: 'كِتَاب · language UI fixture', href: '/quran?word=wrd_demo_1', reason: 'Exact occurrence · wrd_demo_1', synthetic: true },
  { id: 'wrd_demo_2', title: 'كِتَاب · repeated occurrence', href: '/quran?word=wrd_demo_2', reason: 'Exact occurrence · wrd_demo_2', synthetic: true },
  { id: 'cit_demo_a', title: 'Demonstration source A', href: '/library/src_demo', reason: 'Fictional edition · section 1', synthetic: true },
  { id: 'quran_reference_empty', title: '1:6 · approved text unavailable', href: '/quran?reference=1%3A6', reason: 'Exact-reference interface example · no canonical dataset is imported', synthetic: true },
  { id: 'evt_demo', title: DEMO_EVENT.title, href: '/timeline', reason: 'Two alternative dates · year unknown', synthetic: true },
]);
/** Explicit local demonstration search. Never used for the public retrieval projection. */
export function searchDemo(query: string): DemoSearchHit[] {
  if (typeof query !== 'string' || query.length > 200) throw new DomainError('INVALID_INPUT', 'Search must contain at most 200 characters.');
  const normalized = normalizeSearch(query);
  if (!normalized) return [];
  const aliases: Readonly<Record<string, string>> = { src_demo: 'cit_demo_a', edn_demo: 'cit_demo_a', '1:6': 'quran_reference_empty' };
  const exactId = aliases[query.trim()] ?? query.trim();
  const exact = demoHits.filter(hit => hit.id === exactId);
  if (exact.length) return exact;
  return demoHits.filter(hit => normalizeSearch(`${hit.id} ${hit.title} ${hit.reason}`).includes(normalized));
}
export function createAbstention() {
  return {
    kind: 'ai_answer' as const, aiGenerated: true as const, label: AI_DISCLOSURE,
    status: 'insufficient_approved_sources' as const,
    answer: 'The approved published collection does not contain sufficient evidence to answer this question.',
    citations: [], claimCitationMap: [], retrievalRevisionIds: [],
    limitations: ['No approved religious corpus is bundled. Drafts and synthetic fixtures are excluded.'],
  };
}
export function requireString(value: unknown, field: string, max = 5000): string {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new DomainError('INVALID_INPUT', `${field} must contain 1–${max} characters.`);
  return value;
}
export function assertOnlyKeys(value: Record<string, unknown>, allowed: readonly string[]): void {
  const unknown = Object.keys(value).find(key => !allowed.includes(key));
  if (unknown) throw new DomainError('INVALID_INPUT', `Unsupported field: ${unknown}.`);
}
export function assertHuman(actor: Actor, roles: readonly Role[]): void {
  if (actor.kind !== 'human' || !actor.verified || !actor.id || !actor.personId || !roles.some(role => actor.roles.includes(role))) {
    throw new DomainError('FORBIDDEN', 'A verified human with an assigned role is required.');
  }
}
