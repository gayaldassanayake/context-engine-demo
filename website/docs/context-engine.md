---
title: What is Context Engine?
sidebar_label: What is Context Engine?
---

import {Flow} from '@site/src/components/Diagram';

# What is Context Engine?

The Context Engine reads records and documents from your systems and builds a graph of the relationships in them. Each relationship keeps the passage or row it was taken from. Agents and people ask it questions and get back the relationships that answer them, with that evidence, and, when it can, an answer written from them.

## The problem

Take a question from the [HHM Consulting scenario](./scenario.md): *"What is Rosa Delgado's role, and which consultant works with her?"*

- **Document search finds a paragraph, not a relationship.** It can return the Pellow Outdoor Gear statement of work, but not the Salesforce record with Rosa's title.
- **Tools reach each system, but nothing joins the results.** Salesforce gives the contact, Google Calendar the meetings. Linking the consultant in those meetings to the one in the statement of work is left to the agent.
- **Joining it at question time is unreliable.** An agent can miss a source on one run and find it on the next, so the same question gets different answers.

## The context graph

Connectors send the engine records from each system, and keep sending changes: rows from Salesforce, SAP SuccessFactors and PostgreSQL, documents from Google Drive, events from Google Calendar. The engine turns them into **statements**: a subject, a relation and an object, such as `Xavier Vance` → `reviewed` → `Interim findings: Foxtail Metalworks`.

Rows become statements through a mapping, and documents are read by a language model when they arrive. Every statement keeps its **evidence**, the passages or rows it was taken from with their record and source, and an entity is a name and a kind, so a company and a person with the same name stay two entities.

## How a question is answered

<Flow
  label="How the engine answers a question"
  numbered
  steps={[
    {title: 'Question', terminal: true},
    {title: 'Ground', text: 'Closest entities, passages and statements'},
    {title: 'Traverse', text: "Spread along the graph's links"},
    {title: 'Rank', text: 'Score statements by weight at both ends'},
    {title: 'Compile', text: 'Statements, evidence and an answer'},
  ]}
/>

A statement between two parts of the question outranks one that only sounds like it. For the Rosa Delgado question, a statement linking Rosa to a consultant gets weight from both "Rosa Delgado" and "consultant".

The answer is written only from the statements returned. If they hold part of the answer, it gives that part and says what they don't show. If they disagree, it says so and gives each side. Every answer comes back with its numbered statements and their evidence, so you can follow it to the records it rests on.

## What the preview offers

| Feature | What you can do |
| --- | --- |
| **Connect** | Sources such as Salesforce, SAP SuccessFactors, Google Drive, Google Calendar, PostgreSQL, MySQL and Microsoft SQL Server |
| **Query** | Ask a question and get the statements that answer it, with evidence, and, when it can, an answer written from them |
| **Check** | Open the evidence behind any statement, and see which part of the graph an answer used |
| **Explore** | Browse the graph, an entity's relationships, and each source's records |
| **Use it from** | MCP (one tool, `get_context`), a REST API, and the demo site's UI |
