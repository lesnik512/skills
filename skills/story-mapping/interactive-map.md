# Interactive story map

Use when creating or revising a map with linked interactive prototypes.

## Layout and navigation

Make the activity backbone the main navigation. Display activity columns with compact cards underneath. Use horizontal release rows or another explicit slice indicator when release planning is in scope. Give each story a stable link that opens its detail and prototype at a consistent starting point.

The detail view should expose the scenario's user goal, starting conditions, steps, expected result, rules, evidence and unresolved questions, with links to relevant sources. Keep the prototype close to that detail view, and provide navigation back to the map. Show the selected scenario and its behavior/evidence status. Support narrow screens and keyboard navigation. Provide a textual or tabular representation if a canvas is difficult to access.

Use the same canonical story data to generate cards and detail views. Choose a simple editable representation suited to the project. An interactive map can contain that data directly; a larger project can generate the view from existing Markdown or structured records. Keep stable IDs independent of displayed titles or positions.

## Scenario prototypes

Reuse a shared fixture-based implementation of the product experience where scenarios overlap. Make each consequential scenario reachable with a deep link such as `?scenario=S03`. Initialize it with a named fixture and provide a reset to the same starting state. For alternatives, link to explicit variants of the same scenario.

Use controls that perform the relevant interactions and show the ensuing state. A screen image is suitable evidence or design context; its purpose differs from a runnable scenario. Implement the degree of fidelity required to demonstrate the question. Existing-product prototypes should preserve available evidence about rules, state transitions and user-facing behavior. Proposed-product prototypes should expose the assumptions being explored and let users compare alternatives when useful.

Use disposable synthetic data, deterministic dates or other inputs where needed, and isolated in-memory state by default. Choose existing reusable code or a simple self-contained HTML artifact where that meets the task. Represent platform APIs, external integrations, permissions and persistence with explicit simulations if they are unavailable or outside the prototype scope. State any differences that affect interpretation. Choose the audience from the discovery question. For product review, show scenario instructions, evidence and a visible state view alongside the prototype. For participant usability research, provide a direct launch into the experience with reviewer notes, expected results and state inspection hidden. Keep policy or fixture selectors outside the simulated product; within it, users should perform the actions that the candidate design actually offers. Each variant should start independently so one variant's outcome cannot change another's starting state.

## Verification

Run the artifact using its documented launch method. Confirm that each card resolves to the intended scenario, its fixture initializes correctly, reset restores the starting state, and the prototype responds to the scenario's interactions. Exercise any consequential alternate or failure paths. Check the rendered map and scenario view at relevant screen widths using a browser when available. If only DOM-level checks can run, report that visual and responsive behavior remains unverified. Verify links to source evidence and that the artifact can be reopened locally.

## Method references

These sources underpin the mapping approach and can be consulted when a task requires more detail:

- Jeff Patton, [The New User Story Backlog Is a Map](https://www.jpattonassociates.com/wp-content/uploads/2015/01/patton_story_mapping_bettersw_1109.pdf). Organizes user activity into a narrative, with detail underneath and end-to-end release slices.
- GOV.UK Service Manual, [How the discovery phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) and [Understand users and their needs](https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs). Establishes the problem, constraints, user context and evidence before committing to a solution.
- GOV.UK Service Manual, [Making prototypes](https://www.gov.uk/service-manual/design/making-prototypes). Describes choosing prototype fidelity for the research question and realistic interaction testing with disposable code.
- Cucumber, [Example Mapping](https://cucumber.io/docs/bdd/example-mapping/). Uses stories, rules, examples and open questions to clarify expected behavior.
