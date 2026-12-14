# Engineering execution plan

> The [seven-study reading edition](adr/0005-reading-edition.md) supersedes the account, AI and single-study scope below. Earlier milestones describe the development history.

Owner instruction: keep building toward a complete, contributor-ready project without requiring a new prompt for each routine step. Date: December 14, 2026, America/Toronto.

## Repeatable routine

Choose the next unmet milestone, implement one complete slice, test its actual boundaries, fix observed failures, inspect the public-source inventory, commit and push the authorized change, verify deployment, and update the remaining work. Preserve source rights and independent human scholarly authority throughout. A passing interface test does not prove an unbuilt backend.

This routine is recorded in root `AGENTS.md`. It is an instruction for ongoing work in this chat and future repository work; it is not a separately scheduled automation or a claim that work continues after a session is stopped or hits an access/usage limit.

## Current priority: Phase 1

The owner narrowed the immediate delivery to a connected database and real usable content. Complete the protected Quran source reader first. Broader research, email, publication and platform work follow as separate milestones; they are not prerequisites for reading this licensed source witness. See [Phase 1](PHASE-1-CONTENT.md).

## Engineering milestones

- [x] Build and test the branded interface and reading/research interactions.
- [x] Publish the source-only MIT repository under `MahdiRazaX/sirat-al-mustaqim`, with contribution instructions and CI.
- [x] Deploy the interface to the approved Vercel team; retain deployment protection.
- [x] Run native local PostgreSQL and apply real migrations.
- [x] Prove database permissions with actual non-superuser connections, immutable snapshots, independent reviews and edit supersession.
- [x] Implement dedicated auth/API credentials, persistent accounts and private submission/review routes.
- [x] Finish real HTTP/browser account verification, persistence and privacy checks.
- [x] Provision the approved free Neon database for Development and Preview; keep privileged provider credentials out of the Preview app runtime.
- [x] Import the untouched official Tanzil Uthmani v1.1 source witness with 114 surahs and 6,236 verses, full provenance and pending human verification.
- [x] Verify the actual cloud API role can read the source projection and cannot read raw imports, modify text or assume the owner role.
- [x] Display the licensed English edition at all 6,236 matching verse references and verify the returned texts against the publisher.
- [x] Open a verse directly from home and connect 2:255 to one pending Mizan study and three real Turath edition locators in the protected preview.
- [ ] Finish the owner's GitHub Login Connection in Vercel and enable approved automatic deployments.
- [ ] Configure a production-appropriate email delivery service; local mail capture is for engineering verification only.
- [x] Deploy and verify the protected source reader against actual hosted restricted credentials.
- [ ] Activate hosted verified accounts with real email delivery and verify that complete flow.
- [ ] Import and independently verify a named, rights-cleared canonical dataset.
- [ ] Complete and independently review one pilot research dossier.
- [ ] Implement and test a human-controlled publication transaction, operations, backups/restoration and corrections before any scholarly launch.

## External account steps

Neon installation and free database provisioning are complete. Vercel’s Git connection still requires the owner’s GitHub Login Connection. That remaining account step does not block the manually deployed source reader.

The approved scope includes the public repository, the Vercel preview, automatic Git deployment after account connection, and a free Neon resource for Development and Preview. Paid upgrades, domain registration, uncleared corpus redistribution and AI scholarly publication remain outside it.
