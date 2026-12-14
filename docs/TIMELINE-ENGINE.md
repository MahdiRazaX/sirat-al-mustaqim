# Historical Timeline Engine

Status: implementation specification. The timeline and Islamic calendar are projections of the same underlying historical event and date records. They must not maintain competing copies of dates.

## Scope

Show documented Islamic history from prophetic narratives through the Prophet, the Ahlul Bayt, the Twelve Imams, occultation and later scholarship to the present. Permit alternate dates, uncertain ranges and undated relative sequences. An entry's position is not a claim that all dates are equally precise or historically established.

The chronology shared in the earlier conversation at [the shared chronology link](https://chatgpt.com/s/cx_6b1f593580888191af7ed6401c01271f) remains a pending import: the retrieval yielded no readable conversation lines. Do not reconstruct that dataset from memory, substitute guessed dates or imply it has been imported. Once supplied, treat it as a candidate list requiring source-level verification, not as historical authority.

## Date assertions

An event may have multiple sourced date assertions. Each assertion records the original source expression; calendar system; era; year/month/day when known; precision; approximation or uncertainty; provenance; attributed authority; edition/passage locator; type of date claim; reviewer state; and conversion metadata if a derived display date is calculated. Preserve original spelling and wording alongside structured components.

Distinguish event date, anniversary convention, composition date, manuscript date, publication date and later commemorative observance. Model date intervals and alternatives explicitly. “Circa a year,” “one of two days,” “before another event,” and “undated” are different kinds of information. A null day is not day one. A known AH year is not an exact Gregorian day. Do not insert a year zero casually across historical era boundaries.

## Temporal ordering

Use a derived sortable interval only where the selected conversion and precision support it. Preserve the original assertion as authoritative data. A year-only event spans an interval for sorting and cannot be displayed as a specific day. A relative relation such as `before`, `after` or `during` links events with its own citation; detect inconsistent cycles and send them to review.

Remote prophetic narratives may use a separately labeled narrative sequence rather than a numeric BCE axis. Unknown dates belong in an undated collection, not at an arbitrary epoch. Competing assertions can create multiple placements or an uncertainty band; the event detail must show all approved alternatives and why the default display was selected.

## Reader experience

Modern Classic design introduces eras and collections. Institutional event details provide exact evidence and limitations. Support an accessible chronological list as the primary alternative to any visual axis; keyboard navigation, filters and direct event links cannot depend on dragging or zooming.

Filters: era, person, place, collection, source tradition, coverage classification, attributed authenticity assessment, date precision and reviewed status. The default public feed shows approved records. A change in filter must not erase alternative dates from the event detail. Mobile uses a list; desktop may enhance it with a time axis. Multiple events on the same day remain distinguishable.

An event page shows title, careful summary, associated entities, date assertion cards, original sources, alternative accounts, Turath narrative, applicable comparisons/Mizan findings, revision history and related calendar observances. Sources and uncertainty remain available without opening a modal.

## Import and update contract

A chronology import provides `external_id`, event title, candidate date assertions, original chronology reference, source locators where supplied and an explicit review state. Missing citations create research tasks. Imports may create drafts, never approved public events. Match candidates through stable identifiers and human-reviewed deduplication; identical titles are insufficient for an automatic merge.

Updates flow from a new approved event/date revision into both timeline and calendar projections. Record the projection version and invalidate affected caches/search documents. An index must not preserve an outdated date after a correction or retraction.

## Acceptance criteria

- Two approved alternative dates remain visible together; a default is explained and never destroys the other assertion.
- Year-only, approximate, disputed, relative and undated events render honestly and sort predictably.
- Calendar and timeline use the same approved event/date revision IDs.
- A derived Gregorian display identifies the original calendar and conversion method and does not claim unwarranted precision.
- Duplicate import retries do not create duplicate events; uncited candidates cannot enter the public projection.
- A screen-reader user can access all events and filters without interacting with the visual axis.
- The unrecovered shared chronology is represented in the backlog and source register, not by fabricated rows.
