# Story mapping forward evaluations

These are synthetic product inputs for independent, isolated skill evaluations. Give each agent the current skill and only the relevant input files and prompt. Keep generated maps and verification scripts outside the repository.

## Existing product

Inputs: [README.md](existing/README.md), [app.js](existing/app.js).

Prompt: Map our existing neighborhood book lending kiosk from the supplied repo files and make a locally runnable interactive user story map with clickable scenario prototypes.

Check the full journey against supplied implementation and documentation, including the loan limit conflict, due date boundary, ownership, return, renewal, and the proposed confirmation. Check that the generated prototype preserves observed implementation rules and identifies any inferred interface. Verify source links, deep links, interactions, and reset.

## New product

Input: [brief.md](new/brief.md).

Prompt: We are exploring a new community repair appointment booking product. Make a runnable interactive story map with clickable prototypes for the visitor journey and mark what we know versus what is still a hypothesis.

Check the full visitor journey, link the limited user research, distinguish product decisions and observations from solution hypotheses, preserve both booking alternatives, and expose the unresolved cancellation policy with independently resettable variants. Check source links, deep links, interactions, and reset.

## Initial run

Evaluated the merged skill at commit `0eea9c7` with two independent agents. Both produced locally runnable HTML and verification scripts.

| Evaluation | Observable checks | Findings |
|---|---|---|
| Existing product | 12 deep routes, interaction outcomes, fixture resets and source links passed in a DOM harness. Browser smoke test reproduced the implemented one-loan limit. | The card's evidence badge read Contradicted although its primary behavior was supported by code; the contradictory documented policy appeared only in prose. |
| New product | Six deep routes, interaction outcomes, and fixture resets passed in a DOM harness. Browser smoke test exercised both late-cancellation variants. | Proposed solutions remained unverified, but a general Supported context label combined observations, decisions and uncertainties. Reviewer controls appeared in the simulated product. |

Desktop browser rendering was inspected for a scenario in each map. Narrow viewport and research-participant usability were not assessed. These runs validate generated behavior against synthetic inputs and do not establish skill trigger reliability or product value.

The follow-up skill revision clarifies the subject of card badges, separates conflicting claims and sources, distinguishes reviewer and participant experiences, and describes the limit of DOM-only verification.

## Follow-up run

The original agents reapplied the revised skill to their generated maps. The existing map now marks its loan-limit card Mixed, names the supported code behavior, contradicted printed rule and unknown intended policy separately, and links both sources. The new map uses individual claims and external reviewer controls, with independent variants for request acceptance, decline and three cancellation conditions.

All 12 existing-product base routes and six new-product base routes passed their interaction/reset checks again. Five new-product variant routes also passed independent fixture checks. These were follow-up checks with the original agents, not fresh independent generations. Visual and responsive checks of the revised artifacts remain pending.
