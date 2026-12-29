# Updating the observance calendar

The public app and its tests use the committed subset in `apps/web/lib/observances-data.json`. They require no private files. The catalogue of recurring names and rules comes from the owner's 29 December 2026 export, `Shia-Calendar-All-Data.md`. Its original heading and one-based line number locate each rule. The short titles are editorial labels. Each recurring date is a calendar convention. Any underlying historical claim or devotional attribution needs its own evidence.

## Reproduce a release

Use Node 24 with ICU support for the Islamic civil calendar. From the repository root, pass the original file's absolute path. The first command builds the complete local working index under ignored `outputs/`. Never commit that index or the attachment.

```sh
node scripts/calendar/compile.mjs /path/to/Shia-Calendar-All-Data.md
```

Review each proposed date against an identified edition. Record the exact heading, source URL, edition label, locator and any qualifications in `apps/web/lib/occasion-sources.json` or `apps/web/lib/calendar-reviewed.json`. Retain supporting and contrary evidence. The compiler can check that the fields exist. It cannot establish a source's authority or verify its interpretation.

```sh
node scripts/calendar/compile.mjs /path/to/Shia-Calendar-All-Data.md --release
node --import tsx --test tests/unit/observances.test.ts
```

Release mode only includes entries covered by the reviewed files. The inherited source URL alone cannot add an entry. Inactive variant IDs are removed from the published links. A changed export requires checking the edition digest, stable ID mapping, locators, recurrence boundaries, available alternatives and approved labels before updating the pinned importer.

## Date conventions

Both commands recalculate all 952 rows for 2025–2032 and compare them with the export. The fixed UTC day boundaries are for calendar arithmetic. The browser uses the selected time zone to determine which civil date to display. Timing remains approximate and local sightings may differ.

* Named nights use the preceding civil evening. The Hijri label already refers to the following day. No clock time is inferred.
* The export's recurrence for Laylat al-Raghāʾib specifies the first Thursday evening of Rajab. Retain the table's Thursday date and show the evening label even though its general timing column says “Calendar day”.
* The last day of Dhu al-Qi'dah follows the calculated month boundary. Multiple occasions on one date share one agenda entry with individual links. A group of devotional days keeps each independently supplied recurrence.
* The last published month ends at 31 December 2032. Forward navigation stops there.
