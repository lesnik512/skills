---
name: story-mapping
description: Create or revise an interactive user story map for an existing or proposed product, linking user activities to scenario details, runnable prototypes, evidence, and business rules. Use for product discovery, mapping existing behavior, exploring new product journeys, and slicing a product experience into releases.
---

# Story mapping

Create a navigable map of the product experience. A reader should be able to follow a user's journey, select a story, understand its purpose and evidence, and try its behavior in a scenario-specific prototype. Follow the user's requested scope and artifact format. For an interactive map, read [interactive-map.md](interactive-map.md).

## 1. Frame the map

Identify the target users, circumstances, goal, product boundary, and question the map should answer. Choose the mode from the request:

- **Existing product:** Reconstruct the current experience from available screens, running behavior, code, tests, documentation, and research. Trace each in-scope user-facing entry point through its observed or documented outcomes. Check meaningful alternate, cancellation, and failure paths. Reconcile conflicting evidence or record the uncertainty.
- **New product:** Start from the intended outcome, available user research, and current alternatives or workarounds. Identify unsupported assumptions about users, needs, and solutions. Explore candidate journeys and alternatives as hypotheses, noting the experiment or evidence needed to evaluate each.
- **Evolving product:** Map the current experience as a baseline, then link proposed changes and alternatives to the relevant stories. Preserve evidence and identifiers for the baseline.

Use actual evidence supplied or accessible within the task. Ask focused questions where a missing product decision would change the map materially. Continue mapping independent areas while awaiting answers.

## 2. Build the story map

- Establish the **backbone** as user activities at a comparable goal level, arranged roughly in the order someone would narrate the experience. Use short action-oriented labels in the product's language.
- Place stories underneath the activity they support, including alternate paths and relevant edge cases. Keep technical work and cross-cutting rules linked to the stories they affect.
- Walk through the whole journey for each relevant actor and goal to identify missing steps, disconnected stories, and duplicate concepts. Show branches with linked scenario flows when the narrative ordering alone is insufficient.
- For release planning, arrange stories into horizontal slices. Each slice should let its target users achieve a coherent goal across the relevant activities. Identify the outcome, unresolved dependencies, and what is deferred. For an existing-product inventory, use the actual delivered scope and leave proposed release ordering open unless requested.

Keep the map readable at a glance. Put scenario-specific detail behind the cards rather than expanding everything onto the canvas.

## 3. Record scenarios and evidence

Give each story a stable identifier and a concise title expressing a user action or outcome. A consequential scenario should have:

- The user goal, context, starting conditions, action sequence, and observable result.
- Relevant behavior rules, alternative and failure outcomes, and concrete examples that distinguish cases that produce different results.
- Source references and open questions, including what each material question blocks.
- A prototype link that opens the corresponding starting state, when an interactive artifact is requested.

Track two independent kinds of status on each story or consequential claim:

| Dimension | States |
|---|---|
| Behavior | **Existing** (observed or supported by implementation evidence), **Proposed** (candidate behavior), **Unknown** (behavior unconfirmed) |
| Evidence for the relevant claim | **Unverified** (no supporting evidence), **Supported** (linked evidence supports it), **Contradicted** (linked evidence conflicts with it), **Inconclusive** (evidence is incomplete or mixed) |

Record what the claim concerns and what the evidence establishes. A passing test may establish specified behavior. Evidence of user need, usability, or outcome requires an appropriate observation or research result. A product decision can approve a proposed behavior; record who or what established the decision and keep its evidence status accurate. A proposed behavior with unverified evidence is a hypothesis; link it to a testable question and a way to resolve it. When a story contains distinct claims, name each claim, its status and its supporting or conflicting source. A card-level badge describes the primary behavior claim only; label the evidence subject, or use **Mixed** as a summary when the card covers claims with different statuses. Show their individual states in the detail view. For conflicting documentation and implementation, record both sources, the observable behavior, and the intended policy question separately.

## 4. Produce the artifact

Use the project's conventions or the user's chosen destination. For a small interactive map, a local static HTML document with a shared scenario-driven prototype is a practical default. Existing design files, documentation, and prototype routes can be reused where appropriate.

Deliver the map and linked scenarios, with launch instructions for any runnable artifact. Store durable scenario IDs, behavior, rules, and evidence in a canonical editable representation. Use stable scenario-specific links and resettable starting states. Keep discovery hypotheses visible in the prototype and its detail view.

## 5. Verify the map

Before handoff:

- Check coverage against the framed journey and available evidence. Mark inaccessible or uncertain areas explicitly.
- Confirm that activity labels describe user goals at comparable levels, stories belong under the correct activity, and any release slice supports its stated outcome.
- Check every source and scenario link and resolve missing references or flag them.
- Run the interactive artifact when produced. Open every scenario route, exercise the meaningful interactions and edge cases, and verify that observable results agree with the recorded rules. Report any behavior only simulated or unverified.
- Return the artifact location, how to open it, coverage, and the most consequential open questions. State which evidence and validation were actually obtained.
