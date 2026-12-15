---
title: The Context Engine
sidebar_label: The Context Engine
---

import {
  BenefitGrid,
  ContextLayerArchitecture,
  StatementWithEvidence,
  AgenticQueryFlow,
} from '@site/src/components/EngineFigures';

# The Context Engine

## The Context Layer for your AI Agents

The Context Engine gives agents a governed, maintained context layer over the organisation's systems. It reads records and documents from your systems, connects them into one graph, and answers questions from that graph with the evidence behind every part of the answer.

It is an **enterprise** context layer: one shared, governed layer over the organisation's systems, serving many agents, applications and people. It is not a personal context graph or a per-user memory for one agent.

<BenefitGrid
  items={[
    {
      icon: 'connect',
      title: 'One connected view',
      text: 'Structured records and unstructured documents from siloed systems become one graph, where a customer or person with the same name and kind is one entity, whichever system it came from.',
    },
    {
      icon: 'fresh',
      title: 'Up to date as the business changes',
      text: "Sources keep sending changes from each system. New records add entities and relationships to the graph, and changed records update what's already there.",
    },
    {
      icon: 'provenance',
      title: 'Provenance for every answer',
      text: 'Every statement keeps the passage or row, source and record it came from, and every query keeps a trace of what it used.',
    },
    {
      icon: 'access-points',
      title: 'UI, MCP and API',
      text: 'Browse the graph in the UI. Agents ask questions over MCP, and applications use the REST API.',
    },
  ]}
/>

## From sources to agents

**Sources** send records and changes from each system to the engine: Salesforce, SAP SuccessFactors, Google Drive, Google Calendar, relational databases and others. The engine keeps them in a context graph. Agents, applications and people ask it questions over MCP, the REST API and the UI.

<ContextLayerArchitecture />

## The context graph

The engine keeps what it learns as a graph of **entities**, such as people, companies, engagements and policies, and the **relationships** between them. Like the engine itself, the graph is shared across the organisation, not built for one user or one agent.

![The context graph for HHM Consulting, in the demo site](/img/demo/graph-overview.jpg)

The graph returns what it knows as **statements**: a subject, a relation and an object. Each statement keeps its **evidence**: the passage or row it came from, the source, the record and the record's version. Here are two links from the contractor chain on [the previous page](./context-problem.md), as the engine would hold them:

<StatementWithEvidence />

- **Records** from structured sources, such as database rows, become statements through a mapping. You can write the mapping yourself, or the engine generates one from the field names.
- **Documents** are read by a language model when they arrive, and the statements it finds keep the passage they came from.
- **The same entity across sources**, with the same name and kind, merges into one. If an agreement names a company exactly as the CRM does, the two become one entity, so a question can cross from one system to the other.

:::note[For developers]

Statements are subject–relation–object, similar to RDF triples.

Structured sources are mapped with RML (the RDF Mapping Language), which says how each field of a record becomes a statement. You can write the mapping, or the engine generates one from field names only, never from values.

:::

## How a question is answered

The engine answers with an agent: a language model that explores the graph with tools. It searches the graph by meaning, follows relationships from what it finds, and reads the evidence behind statements, deciding at each step what to look at next, until it has enough. It then returns the statements that answer the question, each with its evidence, and, if asked, an answer written only from those statements. A trace of each query is kept.

<AgenticQueryFlow />

In the demo site, **See in graph** shows the statements an answer used, highlighted on the whole graph.

![The statements behind one answer, highlighted in the graph](/img/demo/graph-answer-subgraph-close.jpg)

Because the answer is written only from the statements returned, you can follow every part of it to the records and passages it rests on.

:::note[For developers]

Statements, entities and passages are stored as embeddings in a vector database alongside the graph, so the agent's searches find them by meaning.

Provenance is kept at two levels. Per statement: the source, the record, the record's version, and the passage or row it was taken from. Per query: a trace of what the agent used to reach its result.

:::

## Access

Each query only sees what the caller is allowed to read, and the engine logs its access decisions.

## What the engine offers

| Feature | What you can do |
| --- | --- |
| **Connect** | Sources such as Salesforce, SAP SuccessFactors, Google Drive, Google Calendar and relational databases, kept up to date as they change |
| **Query** | Ask a question and get the statements that answer it, with evidence, and an answer written from them, if you ask for one |
| **Check** | Open the evidence behind any statement, and see the trace of what an answer used |
| **Explore** | Browse the graph and an entity's relationships |
| **Use it from** | MCP (`get_context`), the REST API (`POST /v1/context`) and the UI |

## Interfaces

- **MCP:** agents call one tool, `get_context`, with their question.
- **REST API:** applications send the question to `POST /v1/context`.
- **UI:** people ask questions, check the evidence behind statements, and browse the graph.

See it on a fictional firm's data in [the demo scenario](./scenario.md).
