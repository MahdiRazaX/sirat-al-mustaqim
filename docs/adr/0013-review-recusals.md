# ADR 0013 · Reviewer conflicts and recusal

The database records a material conflict against the reviewer’s person identity and the submission. That scope prevents reassignment through an alias or later revision. A recusal has no automatic expiry. It leaves the immutable decisions in the audit history and removes the reviewer’s eligibility for the current Mizan bundle. Other submissions remain independent.

Migrations 0015 and 0016 belong together. Apply the full migration chain. The shared application, API, AI and public database roles cannot execute the recusal function or read its table. A future human review service would require a separately provisioned human login with the application and review officer roles. The function also checks verified identity, current role and either ownership of the review task or the assigning editor’s identity. No service or human account was appointed by these migrations.

The private record captures the task, person, actor, time, category and reason. The audit event contains the record identifier, with sensitive details confined to the recusal table. Reasons cover authorship, funding, affiliation, prior disputes and other conflicts. The function records an already determined recusal. It cannot determine whether a conflict is material.

Recusal removes task-derived access to the underlying revision and workflow. Existing authorship and unrelated drafting assignments remain separate permissions. A recused reviewer cannot issue a new decision except to withdraw their own decision under the existing qualification rules. An unanswered recused task no longer holds up independent review. An existing rejection remains a blocker even after an editor records the recusal. A replacement must qualify independently.

These controls do not collect general conflict declarations, resolve disputed recusals, appoint a board, establish independence outside the recorded identities, or authorize publication. No public correction or release procedure was added.
