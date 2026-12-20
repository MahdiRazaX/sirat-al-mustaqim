import { createHash } from "node:crypto";

// Only JSON from the staged projection. Array order matters for paragraph links.
function stable(value: unknown): string {
  if (value === null || typeof value === "string" || typeof value === "boolean" ||
      (typeof value === "number" && Number.isFinite(value))) return JSON.stringify(value);
  if (Array.isArray(value)) return "[" + value.map(stable).join(",") + "]";
  if (typeof value !== "object" || Object.getPrototypeOf(value) !== Object.prototype)
    throw new Error("Draft version requires plain JSON.");
  const object = value as Record<string,unknown>;
  return "{"+Object.keys(object).sort().map(k=>JSON.stringify(k)+":"+stable(object[k])).join(",")+"}";
}

export function draftHash(value:unknown) {
  return createHash("sha256").update(stable(value)).digest("hex");
}

export function versionDraft(row:Record<string,unknown>) {
  if (row.review !== "pending" || typeof row.id !== "string" || "draftHash" in row)
    throw new Error("Expected an unversioned pending record.");
  return {...row,draftHash:draftHash({format:"sirat-reading-draft-v1",row})};
}
