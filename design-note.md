# Design note: choosing apps, skills, MCP, and APIs

**Status: proposal only.** This note explores possible ways to connect existing projects. The proposed skills, MCP servers, APIs, and cross-app workflows described below are not implemented or tested here. Existing apps remain useful on their own; conversion is not a goal.

## Choosing an interface

Start with who needs to use the capability:

| Interface | Best fit | Example |
|---|---|---|
| App or extension | A person needs an interface or in-page interaction. | Textify transforms images in the browser. |
| Skill | An agent needs reusable instructions for a workflow. A skill can tell the agent which available tools or commands to use; it is not itself a live data connection. | A possible audio-preparation recipe could guide an agent through analysis and creation of prepared copies. |
| MCP server | An agent needs discoverable, named tools backed by code or data. The server may wrap existing functions or an API. | A possible local TravelAgent adapter could expose selected reference lookups. |
| API | Another program needs a defined way to request data or invoke an operation. | A possible passport-and-destination lookup could return structured visa data. |

These are not mutually exclusive: a skill could describe a workflow that uses MCP tools, and an MCP server could call an API. An app may remain the best interface even when a separate adapter would be useful.

## Example: an offline-first travel chain

### Goal

Explore a trip-planning brief that brings route ideas, entry information, and destination preparation together while working offline after appropriate setup. This is a paper design, not an existing combined feature.

```text
Traveler's request
  -> TravelAgent: route ideas and places
  -> Resolve each place to a country code (unresolved: ask or show a gap)
  -> VisaBrowser: passport-specific entry information
  -> Travel-Prep: destination profiles and advisories
  -> Brief: facts, sources, dates, uncertainty, and missing coverage
```

The shared key would be a two-letter country code where the data supports it. A place name alone is not enough: names can be ambiguous, and the place-to-country step needs investigation before it can be trusted. The existing [TravelAgent README](https://github.com/kchorst/TravelAgent#before-you-go-travelprep-and-visabrowser) describes links to the separate companion apps, not this combined workflow.

### Responsibilities and boundaries

- **TravelAgent** could supply places or reference lookups through a narrowly scoped local adapter. Its existing local service and Kiwix archives require setup; available archive coverage varies.
- **VisaBrowser** could supply structured passport/destination records through a proposed lookup interface. Pending or conflicting information must remain visible, not be turned into a definitive answer.
- **Travel-Prep** could supply a matching country profile and advisories through a proposed lookup interface. Its published index currently describes 196 profiles; not every destination necessarily has one.
- **A skill** could describe the sequence and how to handle missing inputs. The local model would help organize and phrase the brief, not invent entry rules or fill data gaps.

The existing apps have separate data and storage arrangements. Offline operation of the proposed chain would require a local access method for each dataset, preparation before departure, and tests with networking disabled. One app's browser cache is not automatically available to another local process. Online use could refresh data before a trip, but external links and updates would still require connectivity.

### Safety and open questions

- Show the source and date for each factual item when available; label missing provenance or dates as unknown. Include dataset freshness and unresolved findings.
- Show missing countries, unsupported passports, ambiguous place names, unavailable services, and stale data as explicit gaps or errors. Never infer that a missing warning means travel is permitted.
- The model can drift or hallucinate. Keep retrieved facts separate from generated commentary and verify that the brief preserves qualifications.
- Entry, health, safety, and transit information can change. A brief is planning assistance, not authorization or a substitute for checking current official sources.
- First determine how places map reliably to country codes, how each dataset would be accessed locally, and which read-only operations each adapter needs. Scope and permissions need review before any implementation.

## Other candidates

These are initial design judgments based on project descriptions, not a full code audit:

| Projects | Possible fit | Reason or question |
|---|---|---|
| [audio-prep-suite](https://github.com/kchorst/audio-prep-suite) | Skill plus existing processing code | A recipe could coordinate preparation steps. Confirm which non-GUI operations are callable; protect originals and make output paths explicit. |
| [MIDI-Library-Manager](https://github.com/kchorst/MIDI-Library-Manager), [MIDI-Performer](https://github.com/kchorst/MIDI-Performer), [MIDI-Remixer](https://github.com/kchorst/MIDI-Remixer) | Possible app-to-tool chain; investigate an MCP adapter for library queries | A future design might find material, prepare a performance, and develop an arrangement. Interfaces and handoffs are not defined yet. |
| [LLM-Tester](https://github.com/kchorst/LLM-Tester), [tps-meter](https://github.com/kchorst/tps-meter), [LLM-Radar](https://github.com/kchorst/LLM-Radar) | Retain existing apps; adapters only if they add value | An agent can already call many local endpoints; an adapter should justify its maintenance and safety costs. |
| [Textify](https://github.com/kchorst/Textify), [Web-Time-Machine](https://github.com/kchorst/Web-Time-Machine), [AI Chat Navigator](https://github.com/kchorst/Ai-Chat-Navigator) | Browser extensions | Their in-browser interaction is central to the experience. A separate reusable core might be worth exploring, without replacing the extension. |

## Next design questions

1. Can place-to-country resolution be made reliable enough to show or ask about ambiguous matches?
2. How can local data be shared without relying on another app's browser cache?
3. What minimum source, date, and uncertainty fields must every lookup return?
4. Which small, read-only operation would demonstrate value before building a larger integration?
