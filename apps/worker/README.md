# Draft research worker

This independent worker boundary validates a bounded question, source-ID allowlist and output budget. No AI provider, network retrieval, database access or publisher credentials are configured. `runDraftResearchJob` returns an explicit waiting state and creates no scholarly text or approval.

Future adapters must keep retrieved source text as evidence data, enforce per-source access and rights, and write draft proposals through a scoped identity. They cannot approve or release knowledge. A durable queue, deployment, provider setup and live database permissions remain unimplemented.
