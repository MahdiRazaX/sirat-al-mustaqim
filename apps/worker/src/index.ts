/** Isolated draft-only worker contract. No provider, database, network or publisher credentials. */
import { DomainError, assertOnlyKeys, requireString } from '../../../packages/domain/src/index';

export interface ResearchJob {
  id: string;
  question: string;
  allowedSourceIds: readonly string[];
  maxOutputCharacters: number;
}
export function parseResearchJob(input: unknown): ResearchJob {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new DomainError('INVALID_INPUT', 'A bounded research job is required.');
  const data = input as Record<string, unknown>;
  assertOnlyKeys(data, ['id', 'question', 'allowedSourceIds', 'maxOutputCharacters']);
  requireString(data.id, 'id', 100);
  requireString(data.question, 'question', 2000);
  if (!Array.isArray(data.allowedSourceIds) || data.allowedSourceIds.length > 20 || data.allowedSourceIds.some(id => typeof id !== 'string' || !/^[a-zA-Z0-9_-]{1,100}$/.test(id))) throw new DomainError('INVALID_INPUT', 'Supply at most 20 explicit source IDs.');
  if (!Number.isSafeInteger(data.maxOutputCharacters) || Number(data.maxOutputCharacters) < 1 || Number(data.maxOutputCharacters) > 10000) throw new DomainError('INVALID_INPUT', 'Output budget must be 1–10000 characters.');
  return structuredClone(data) as unknown as ResearchJob;
}
export function runDraftResearchJob(input: unknown) {
  const job = parseResearchJob(input);
  return Object.freeze({ jobId: job.id, state: 'awaiting_authorized_provider' as const, outputType: 'draft_only' as const,
    publishAllowed: false as const, approved: false as const, proposals: [],
    note: 'No provider is configured. An authorized, source-bounded adapter may propose drafts after source rights and access are checked.',
  });
}
