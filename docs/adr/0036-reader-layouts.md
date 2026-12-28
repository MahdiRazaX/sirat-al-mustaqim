# Phase 13 · Mobile and desktop reading

December 28, 2026 · Preview only

The release units are independent. The public Phase 12 release remains available for comparison. This preview is a presentation and navigation change on the same published research. Keep the source texts, editions, AI attribution, competing readings, evidence checks, reviewer and publication rules unchanged.

## Design decisions

- The phone has a short bottom bar for home, Quran, debates, sources and saved readings. It clears the safe area and yields to text entry, landscape on short screens, the menu and a modal source sheet. Its initial destinations have explanatory text. The desktop header adds research and saved readings and opens a multi-column index.
- On phones, the comparison shows both readings initially. The reader can isolate one and can return to both. Opening a source presents its edition and location in a native dialog. Escape or Close restores the initiating button. On wider screens the same records occupy the evidence column. Both arguments remain rendered while using the source list. Links to external editions open separately.
- Quran options operate in memory. Larger text changes display size. Reading mode reduces interruptions by hiding per-verse study links and copy controls. Arabic stays verbatim, the English edition is individually optional, and attribution stays visible. Desktop uses parallel text when English is shown. The settings do not turn on history.
- The report index uses twelve items per page in a stable order. Navigation puts study, tradition, search and material filters in the URL. Search starts at page one. A returned page lands on the result count. This affects the index only. Individual report URLs and the underlying collection are unchanged.
- A controlled browser run covers synthetic, signed-out sessions. The tests use only the locally built app, with browser requests to external hosts blocked. The preview runner separates suites to keep the headless Chromium environment stable. The public application does not run test code.

## Release boundary

No new account types, paid services, database changes, trackers, model requests, evidence or editorial sign-offs. Keep the UI changes on the preview branch until publication is requested. Verify actual phones, assistive technology and account-only states separately from simulated layouts. See the [review findings](../PHASE-13-UI-UX.md).
