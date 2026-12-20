# ADR 0011 · Private review packets and draft version checks

The protected reading preview has no reviewer login or publication action. A reviewer still needs to detect when the draft being read has changed since a private handoff.

The source API attaches a SHA-256 identifier to each pending study and independent heritage record. The input is the full staged JSON record under the format tag sirat-reading-draft-v1. Object keys are sorted and array order is preserved because paragraphs are addressed by position. The digest includes the method and evidence fields carried by the record. It excludes external web pages, linked records, and separately fetched Arabic and English editions. A digest identifies content only. It carries no author identity or signature.

A review link loads the current uncached preview and compares the digest before rendering the requested record. Missing, withdrawn and changed records have no fallback to the current draft under that link. Ordinary navigation leaves the version check. The link does not grant access or retrieve an old version.

Generate a private handoff with `node --env-file=.env.cloud.local --import tsx scripts/review-packet.mjs "$PREVIEW_URL"` using the reader role and the protected deployment origin. The HTML worksheet and JSON snapshot go under ignored data/private/reviews. The packet hashes the staged records together with the local method, governance, source and permission registers. A later register change can change the packet ID without changing an individual draft ID. Retain the accompanying repository revision when reviewing those files. Handle exported copies privately and retire obsolete copies after withdrawal.

The worksheet does not collect decisions. Formal approval requires verified human identity, conflicts and independence checks, and a separately controlled immutable release bundle. No packet, URL or digest can substitute for that workflow.
