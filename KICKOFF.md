# Kickoff — from ZIP to a local development project

## You need

The extracted folder, Codex with access to that folder, Git, and a Node.js version compatible with the framework version selected during setup. Python 3 is sufficient for checking this package; it is not an app dependency. Internet access will be needed later to select and install dependencies. No paid account or production secret is needed for the first interface milestone.

## First session

1. Extract the ZIP. Avoid nesting a second `sirat-al-mustaqim` folder inside the first.
2. Open the extracted root in Codex. This v1.1 handoff includes the enhanced brand library at `design/brand/`; read its master and open the self-contained HTML reference before UI work. Confirm `AGENTS.md`, `README.md` and `MASTER-CODEX-PROMPT.md` are visible.
3. Optionally initialize a local Git repository. These commands create no remote repository:

   ```sh
   git init -b main
   git add .
   git status
   ```

   Review the staged files. A first local commit is optional. Set your normal Git identity if Git requests it; this kit does not invent one. Do not add a remote or push.
4. Run the package check:

   ```sh
   python3 scripts/verify_package.py
   ```
5. Paste the entire root `MASTER-CODEX-PROMPT.md` into Codex. If you have only one file, open the standalone `MASTER-SPECIFICATION.md` and use the master prompt section within it.
6. Let Codex inspect the folder, choose compatible stable dependency versions using official documentation, save a lockfile and build locally. Record choices in an ADR. The generated framework's own guidance must supplement rather than replace this project's rules.

## What Codex should finish before the first handoff

- A local app in `apps/web`, with working home, article, Quran fixture, timeline/calendar fixture and methodology routes.
- Times New Roman system stack for every English UI element; Amiri for institutional Arabic; Aref Ruqaa for modern accents. No proprietary webfont files copied into the repository; reference PDF font subsets are not web assets.
- Shared design tokens; responsive reading layout, visible focus and usable Arabic text direction.
- Typography-only identity, square controls, the four reading layouts and canonical token integration.
- A reusable citation component with edition, locator, original language and source status.
- The first versioned claim → evidence → article → human review flow using synthetic data. Publishing disabled until database policies and tests exist.
- Lint, type checking, local production build and a meaningful browser smoke check. Report what ran and what remains blocked.
- A short demo guide and the next actionable issue. Do not stop after producing a plan if local implementation can proceed.

## How to judge the first result

You should be able to open the home page, enter a research layout, click an Arabic word, inspect a source record, see two alternative event dates and follow a draft contribution through review without exposing it publicly. Synthetic records must say “Synthetic fixture — not historical evidence.” The first milestone proves navigation and data flow, not religious conclusions.

## Decisions that can wait while coding proceeds

The exact domain, future scholarly board membership, content license for new articles, Mizan methodology ratification, licensed web-font delivery and the missing shared chronology do not block local layout work. Use the documented defaults and pending states. Do not guess the missing chronology or quote an Imam from memory.

## Before anything goes live

The owner must authorize external services and publication separately. Have a concrete release candidate ready: reviewed content inventory, source rights records, passing permission tests, backup/restore evidence, accessibility checks and known limitations. No credentials should be pasted into prompts or committed. Provider setup and a public GitHub repository are future work.
