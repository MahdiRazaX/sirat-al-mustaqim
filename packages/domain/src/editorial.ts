/** Server/test-only local model. This is not authentication or a database release service. */
import { createHash } from 'node:crypto';
import { Actor, Citation, DomainError, RecordState, assertHuman, assertOnlyKeys, requireString } from './index';

export interface Revision {
  readonly id: string;
  readonly recordId: string;
  readonly authorId: string;
  readonly authorPersonId: string;
  readonly title: string;
  readonly text: string;
  readonly evidence: readonly Citation[];
  readonly methodologyVersion: string;
  readonly synthetic: boolean;
  readonly evidenceHash: string;
  readonly contentHash: string;
}
export interface ReviewSnapshot {
  readonly revision: Revision;
  readonly state: RecordState;
  readonly submittedHash: string;
  readonly evidenceHash: string;
}
export interface ReviewDecision {
  readonly reviewerId: string;
  readonly reviewerPersonId: string;
  readonly revisionId: string;
  readonly contentHash: string;
  readonly evidenceHash: string;
  readonly methodologyVersion: string;
  readonly decision: 'approve' | 'reject' | 'changes_required' | 'abstain' | 'withdraw';
  readonly rationale: string;
  readonly limitations: string;
}
function canonicalJson(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  return `{${Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, item]) => `${JSON.stringify(key)}:${canonicalJson(item)}`).join(',')}}`;
}
export function hashSnapshot(value: unknown): string {
  return createHash('sha256').update(canonicalJson(value), 'utf8').digest('hex');
}
export function createRevision(actor: Actor, input: unknown): Revision {
  assertHuman(actor, ['contributor', 'researcher', 'editor']);
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new DomainError('INVALID_INPUT', 'A revision object is required.');
  const data = input as Record<string, unknown>;
  assertOnlyKeys(data, ['id', 'recordId', 'title', 'text', 'evidence', 'methodologyVersion', 'synthetic']);
  if (!Array.isArray(data.evidence) || data.evidence.length < 1 || data.evidence.length > 50) throw new DomainError('INVALID_INPUT', 'Provide 1–50 evidence records.');
  const evidence: readonly Citation[] = Object.freeze(data.evidence.map((item: unknown) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new DomainError('INVALID_INPUT', 'Citation must be an object.');
    const citation = item as Record<string, unknown>;
    assertOnlyKeys(citation, ['id', 'sourceId', 'editionId', 'title', 'author', 'locator', 'language', 'sourceStatus', 'rightsStatus', 'limitations', 'synthetic']);
    for (const field of ['id', 'sourceId', 'editionId', 'title', 'author', 'locator', 'language', 'sourceStatus', 'limitations']) requireString(citation[field], field);
    if (!['pending', 'permitted', 'denied', 'revoked'].includes(String(citation.rightsStatus)) || typeof citation.synthetic !== 'boolean') throw new DomainError('INVALID_INPUT', 'Citation rights and synthetic status are required.');
    return Object.freeze({ ...citation }) as unknown as Citation;
  }));
  if (typeof data.synthetic !== 'boolean') throw new DomainError('INVALID_INPUT', 'Synthetic status is required.');
  const snapshot = {
    id: requireString(data.id, 'id', 100), recordId: requireString(data.recordId, 'recordId', 100),
    authorId: actor.id, authorPersonId: actor.personId,
    title: requireString(data.title, 'title', 200), text: requireString(data.text, 'text', 20000),
    evidence, methodologyVersion: requireString(data.methodologyVersion, 'methodologyVersion', 100),
    synthetic: data.synthetic, evidenceHash: hashSnapshot(evidence),
  };
  return Object.freeze({ ...snapshot, contentHash: hashSnapshot(snapshot) });
}
function assertIntegrity(revision: Revision): void {
  const { contentHash, ...snapshot } = revision;
  if (hashSnapshot(snapshot) !== contentHash || hashSnapshot(revision.evidence) !== revision.evidenceHash) throw new DomainError('STALE_REVISION', 'The immutable revision or evidence snapshot has changed.');
}
export function submitForReview(actor: Actor, revision: Revision, expectedHash: string): ReviewSnapshot {
  assertHuman(actor, ['contributor', 'researcher', 'editor']);
  if (actor.personId !== revision.authorPersonId && !actor.roles.includes('editor')) throw new DomainError('FORBIDDEN', 'Only the author or assigned editor may submit this local revision.');
  assertIntegrity(revision);
  if (revision.contentHash !== expectedHash) throw new DomainError('STALE_REVISION', 'The requested revision has changed.');
  return Object.freeze({ revision, state: 'submitted', submittedHash: revision.contentHash, evidenceHash: revision.evidenceHash });
}
export function recordReview(actor: Actor, snapshot: ReviewSnapshot, input: unknown): ReviewDecision {
  assertHuman(actor, ['reviewer', 'editor']);
  if (actor.personId === snapshot.revision.authorPersonId) throw new DomainError('FORBIDDEN', 'Authors cannot review their own revision, including through another account.');
  assertIntegrity(snapshot.revision);
  if (snapshot.state !== 'submitted') throw new DomainError('REVIEW_REQUIRED', 'Only a submitted immutable snapshot can be reviewed.');
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new DomainError('INVALID_INPUT', 'A review object is required.');
  const data = input as Record<string, unknown>;
  assertOnlyKeys(data, ['revisionId', 'contentHash', 'evidenceHash', 'methodologyVersion', 'decision', 'rationale', 'limitations']);
  if (data.revisionId !== snapshot.revision.id || data.contentHash !== snapshot.submittedHash || data.contentHash !== snapshot.revision.contentHash
    || data.evidenceHash !== snapshot.evidenceHash || data.evidenceHash !== snapshot.revision.evidenceHash || data.methodologyVersion !== snapshot.revision.methodologyVersion) {
    throw new DomainError('STALE_REVISION', 'Review must bind the exact revision, evidence and methodology snapshot.');
  }
  const decisions = ['approve', 'reject', 'changes_required', 'abstain', 'withdraw'] as const;
  if (!decisions.includes(data.decision as typeof decisions[number])) throw new DomainError('INVALID_INPUT', 'Unknown review decision.');
  return Object.freeze({ reviewerId: actor.id, reviewerPersonId: actor.personId, revisionId: snapshot.revision.id,
    contentHash: snapshot.revision.contentHash, evidenceHash: snapshot.revision.evidenceHash,
    methodologyVersion: snapshot.revision.methodologyVersion, decision: data.decision as ReviewDecision['decision'],
    rationale: requireString(data.rationale, 'rationale', 5000), limitations: requireString(data.limitations, 'limitations', 5000),
  });
}
export function readPrivateRevision(actor: Actor, revision: Revision): Revision {
  if (actor.kind !== 'human' || !actor.verified || actor.personId !== revision.authorPersonId) throw new DomainError('NOT_FOUND', 'Record not found.');
  return revision;
}
/** There is intentionally no release implementation until real policies and integration tests exist. */
export function assertReleaseDisabled(actor: Actor): never {
  assertHuman(actor, ['publisher']);
  throw new DomainError('PUBLICATION_DISABLED', 'Publication is disabled until database policies, independent review and launch authorization are verified.');
}
