# Islamic Calendar Engine

Status: implementation specification. This calendar presents sourced historical and devotional information. It does not independently issue religious rulings or guarantee a universal moon-sighting date.

## Content types

Include historical events, anniversaries, recommended acts and supplications. Each displayed item links to its source, attributed authority and reviewed revision. A recommended act is attributed to the cited tradition/work or authority; the interface must not convert it into an unqualified universal obligation. Where a supplication's text or translation cannot be redistributed, show bibliographic metadata and an external reference instead of copying it.

Historical event dates, recurring commemorative anniversaries and a user's local observance date are distinct records. An event may have one historically reported date, several anniversary conventions and different local Gregorian observance days. All documented, approved alternatives must remain visible.

## Calendar context

At first use, let the reader inspect the active region, timezone and date method. Distinguish a calculated Hijri calendar, a named authority's announced calendar and a user-selected convention. A computed date is an estimate under its method, not a recorded sighting. Store the authority, region, method, version and effective interval. Do not silently infer religious authority from browser locale.

The default demonstration may use a clearly labeled calculated method with a visible caveat; production defaults require a documented editorial choice. Preserve user choice and make it easy to change. A custom day offset, if offered, changes only the display preference; it must not overwrite historical date assertions or masquerade as an official announcement.

## Day boundaries and conversion

Account for Islamic evening-to-evening observance where relevant. A Gregorian civil day begins at midnight, while an observance may begin the preceding evening. Store source calendar components separately from UTC instants and derived local display intervals. Timezones apply to timed occurrences and display, not by shifting the original historical date text.

If sunset times are used, the calculation requires location, algorithm and edge-case behavior, including places/dates without an ordinary sunset. Prefer a clearly stated evening label when precise sunset data is not available. Do not fabricate a precise sunset instant. Handle daylight-saving changes and distinguish a local date from an ISO timestamp.

A source date in AH remains a source date in AH. Its Gregorian equivalent must record conversion method and uncertainty. Different historical or contemporary methods may yield different results. Never imply an exact one-to-one universal mapping. Do not convert unknown day/month fields into invented values to fit a calendar grid.

## Logical observance record

An observance contains: stable ID; title; type; associated event/person/topic IDs; original recurring rule or one-time date assertion; original source/locator; attributed tradition or authority; geographic scope if any; alternative date assertions; permitted text/translations; publication revision; and rights/attribution. A display occurrence adds the selected calendar profile, local interval or date, derived Hijri/Gregorian labels, conversion provenance and an uncertainty note.

Recurrence rules must retain a human-readable source interpretation. Model a specified Hijri month/day separately from a timed Gregorian recurrence. A month length mismatch must not silently move an observance to another date; follow a documented authority-specific rule or show unresolved scheduling.

## Reader experience

Provide Hijri and Gregorian labels together, with the active method visible. Month, day and list views show concise entries and clear type labels. An entry opens historical context, all approved date alternatives, source references, associated acts/supplications and relevant Turath/Quran/research links. “Tonight” and “tomorrow” use the user's selected timezone and method and must be tested at evening and midnight boundaries.

Filters separate events from devotional material without implying either has greater historical certainty. The main historical item and its recurring observance remain linked. Avoid an unqualified “today is” statement when the method is calculated or regional alternatives exist. Do not send notifications, subscribe the reader or create an external calendar without an explicit user action.

## Shared data and change handling

The calendar queries approved historical event/date records used by the timeline. It does not maintain an independent spreadsheet of event dates. Editorial changes create a new revision and regenerate affected occurrences/cache keys. Recalculation after a calendar-method update must be reproducible; retain the earlier method version used for a prior display or export.

If an iCalendar export is added later, include timezone semantics, stable UIDs, source URLs, method/uncertainty notes and revision sequence handling. Exporting a date does not make an estimated date authoritative. Calendar integration and notifications are post-launch unless explicitly prioritized and tested.

## Acceptance criteria

Alternate date traditions show without data loss. A region or method change updates derived Gregorian occurrences but preserves source dates. Evening/midnight and daylight-saving boundary tests pass. A year-only historical claim does not become a day-specific anniversary. Every act and supplication has an attributed source and rights decision. Unknown or pending local announcements are labeled pending. Month/list views are accessible and usable on mobile. Timeline and calendar open the same event and date revision. Development fixtures are visibly marked and cannot be mistaken for religious scheduling guidance.
