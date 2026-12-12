---
title: Where the engine helps
---

import {Flow} from '@site/src/components/Diagram';

# Where the engine helps

For a question about one record, plain document search often does fine. It falls short when the answer is spread over many similar documents, or when it depends on who did what in a document rather than on what the document is about. The two examples below use only the Google Drive documents of the [HHM Consulting scenario](./scenario.md).

## Two ways to read the same documents

**Plain document search** cuts documents into chunks and keeps the few closest to the question:

<Flow
  label="Plain document search"
  tone="neutral"
  steps={[{title: 'Documents'}, {title: 'Chunk index'}, {title: 'Top few chunks'}]}
  edges={['chunked and embedded', 'closest to the question']}
/>

**The Context Engine** turns documents into statements when they arrive, and the question finds statements:

<Flow
  label="The Context Engine"
  steps={[{title: 'Documents'}, {title: 'Context graph'}, {title: 'Statements with their evidence'}]}
  edges={['statements extracted', 'ground, traverse, rank']}
/>

Document search ranks passages by how close they are in meaning to the question and keeps the top few. If the answer needs more passages than that, or the right one ranks lower, it is left out, and nothing in the results says so.

The engine has already turned each document into statements, such as *final presentation, scheduled on, 2026-12-21*. A question about a date or a person then lands on the statements that hold it, not on the passages that read most like the question. See [how a question is answered](./context-engine.md#how-a-question-is-answered).

## An answer spread over many look-alike documents

> Which engagements have their final presentation on December 21, 2026?

The answer is six engagements: Burdock Garden Centres, Jasper Hardware, Lantern Home Stores, Mainsail Inns, Moorhen Solar and Vetch Builders. Each date is in the engagement's statement of work.

![Document search keeps six passages, three of them statements of work with other dates. The engine returns a "scheduled on 2026-12-21" statement for each of the six engagements.](/img/example-1-final-presentations.svg)

- **What document search gets wrong.** Every statement of work is written from the same template, so they all look alike to the search. The Foxtail, Pennyroyal and Millrace statements of work, with final presentations on other days, rank alongside the right ones and take half the slots.
- **How the engine gets it right.** Each statement of work gave the engine a statement linking that engagement's final presentation to its date. The question reaches all six through the date, each backed by its statement of work.

## A person mentioned once, and someone else with the same first name

> Which interim findings reports did Xavier Vance review?

The answer is two reports: Foxtail Metalworks supply chain review (prepared by Rosalind Zeller) and Quill Removals procurement review (prepared by Cormac Park).

![Document search's top six passages are mostly Capstan Grocers documents by Xavier Pham and Quill Removals meeting notes. The engine returns "Xavier Vance reviewed" statements for both reports.](/img/example-2-reviewer.svg)

- **What document search gets wrong.** "Reviewed by Xavier Vance" is one line at the top of each report, and the rest of the passage is about the client. Xavier Pham, a different person, prepared the Capstan Grocers report and wrote its meeting notes, and those passages outrank the Foxtail report. Whether Foxtail makes the cut depends on how the search is worded.
- **How the engine gets it right.** Xavier Vance and Xavier Pham are separate entities in the graph. The engine returns `Xavier Vance` → `reviewed` → each report, with who prepared each one.
