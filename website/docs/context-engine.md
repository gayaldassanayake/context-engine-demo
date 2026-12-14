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

[The context problem](./context-problem.md) ended with what agents need: a governed, maintained context layer over the organisation's systems. The Context Engine is that layer. It reads records and documents from your systems, connects them into one graph, and answers questions from that graph with the evidence behind every part of the answer.

It is an **enterprise** context layer: one shared, governed layer over the organisation's systems, serving many agents, applications and people. It is not a personal context graph or a per-user memory for one agent.

<BenefitGrid
  items={[
    {
      icon: 'connect',
      title: 'One connected view',
      text: 'Structured records and unstructured documents from siloed systems become one graph, where a customer or person with the same name and kind is one entity, whichever system it came from.',
    },
    {
      icon: 'evolve',
      title: 'Context that evolves',
      text: 'As new records and documents arrive, their entities and relationships join the graph, so agents reason over context that grows and changes with the business.',
    },
    {
      icon: 'provenance',
      title: 'Provenance for every answer',
      text: 'Every statement keeps the passage or row, source and record it came from, and every query keeps a trace of what it used.',
    },
    {
      icon: 'fresh',
      title: 'Kept up to date',
      text: 'Sources keep sending changes from each system, so the context stays up to date as information changes.',
    },
    {
      icon: 'access-points',
      title: 'UI, MCP and API',
      text: 'Browse it in the UI, use it from agents over MCP, and from applications over the API.',
    },
  ]}
/>

## How it fits together

**Sources** send records and changes from each system to the engine: Salesforce, Google Drive, Google Calendar, PostgreSQL, MySQL, Microsoft SQL Server and others. The engine keeps them in a context graph. Agents, applications and people ask it questions over MCP, the REST API and the UI.

<ContextLayerArchitecture />

## The context graph

The engine keeps what it learns as a graph of **entities**, such as people, companies, engagements and policies, and the **relationships** between them. Like the engine itself, the graph is shared across the organisation, not built for one user or one agent.

The graph returns what it knows as **statements**: a subject, a relation and an object. Each statement keeps its **evidence**: the passage or row it came from, the source, the record and the record's version. Here are two links from the contractor chain on [the previous page](./context-problem.md), as the engine would hold them:

<StatementWithEvidence />

- **Records** from structured sources, such as database rows, become statements through a mapping. You can write the mapping yourself, or the engine generates one from the field names.
- **Documents** are read by a language model when they arrive, and the statements it finds keep the passage they came from.
- **The same entity across sources**, with the same name and kind, merges into one. If an agreement names a company exactly as the CRM does, the two become one entity, so a question can cross from one system to the other.

:::note[For developers]

Statements are subject–relation–object, similar to RDF triples. The engine stores them in its own graph, not as RDF: there is no RDF store, SPARQL endpoint or RDF export.

Structured sources are mapped with RML (the RDF Mapping Language), which says how each field of a record becomes a statement. You can write the mapping, or the engine generates one from field names only, never from values.

:::

## How a question is answered

The engine answers with an agent: a language model that explores the graph with tools. It searches the graph, follows relationships from what it finds, and reads the evidence behind statements, deciding at each step what to look at next, until it has enough. It then returns the statements that answer the question, each with its evidence, and, if asked, an answer written only from those statements. A trace of each query is kept.

<AgenticQueryFlow />

Because the answer is written only from the statements returned, you can follow every part of it to the records and passages it rests on.

:::note[For developers]

Provenance is kept at two levels. Per statement: the source, the record, the record's version, and the passage or row it was taken from. Per query: a trace of what the agent used to reach its result.

:::

## Access

Each query only sees what the caller is allowed to read, and the engine logs its access decisions.

## What the engine offers

| Feature | What you can do |
| --- | --- |
| **Connect** | Sources such as Salesforce, Google Drive, Google Calendar, PostgreSQL, MySQL and Microsoft SQL Server, kept up to date as they change |
| **Query** | Ask a question and get the statements that answer it, with evidence, and an answer written from them, if you ask for one |
| **Check** | Open the evidence behind any statement, and see the trace of what an answer used |
| **Explore** | Browse the graph and an entity's relationships |
| **Use it from** | MCP (`get_context`), the REST API (`POST /v1/context`) and the UI |

## Interfaces

- **MCP:** agents call one tool, `get_context`, with their question.
- **REST API:** applications send the question to `POST /v1/context`.
- **UI:** people ask questions, check the evidence behind statements, and browse the graph.

See it on a fictional firm's data in [the demo scenario](./scenario.md).
