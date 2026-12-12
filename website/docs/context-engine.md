---
title: What the context engine is
---

# What the context engine is

The WSO2 Context Engine reads records and documents from your systems and builds a graph of the relationships in them. Each relationship keeps the passage or row it was taken from. Agents and people ask it questions and get back the relationships that answer them, with that evidence, and an answer written from them.

## The problem

Take a question from the [HHM Consulting scenario](./scenario.md): *"What is Rosa Delgado's role, and which consultant works with her?"*

- **Document search finds a paragraph, not a relationship.** It can return the Pellow Outdoor Gear statement of work, but not the Salesforce record with Rosa's title.
- **Tools reach each system, but nothing joins the results.** Salesforce gives the contact, Google Calendar the meetings. Linking the consultant in those meetings to the one in the statement of work is left to the agent.
- **Joining it at question time is unreliable.** An agent can miss a source on one run and find it on the next, so the same question gets different answers.

## The context graph

Connectors send the engine records from each system: rows from Salesforce, SAP SuccessFactors and PostgreSQL, documents from Google Drive, events from Google Calendar. The engine turns them into **statements**. A statement is a subject, a relation and an object, such as `Xavier Vance` → `reviewed` → `Interim findings: Foxtail Metalworks`.

- Rows become statements through a mapping, so a contact's title or a payment's client comes straight from the record.
- Documents are read by a language model when they arrive. It writes down the statements it finds in the text.
- Every statement stands on **evidence**: the passages or rows it was taken from, each with its record and source.
- An entity is a name and a kind, so a company and a person with the same name stay two entities.

The connectors keep sending changes, and the engine updates the graph with each new version of a record.

## How a question is answered

```mermaid
flowchart LR
  Q(["Question"]) --> G["<b>Ground</b><br/>closest entities,<br/>passages, statements"]
  G --> T["<b>Traverse</b><br/>spread along<br/>the graph's links"]
  T --> R["<b>Rank</b><br/>score statements by<br/>weight at both ends"]
  R --> C["<b>Compile</b><br/>statements, evidence<br/>and an answer"]
```

A statement between two parts of the question outranks one that only sounds like it. For the Rosa Delgado question, a statement linking Rosa to a consultant gets weight from both "Rosa Delgado" and "consultant".

The answer is written only from the statements returned. If they hold part of the answer, it gives that part and says what they don't show. If they disagree, it says so and gives each side. Every answer comes back with its numbered statements and their evidence, so you can follow it to the records it rests on.

There are two searches. **Deterministic** runs the steps above with no model call. **Agentic**, where the engine offers it, lets a model follow links across records, up to three hops at a time, before it picks the statements.

## What the preview offers

| Feature | What you can do |
| --- | --- |
| **Connect** | Sources such as Salesforce, SAP SuccessFactors, Google Drive, Google Calendar, PostgreSQL, MySQL and Microsoft SQL Server |
| **Query** | Ask a question and get the statements that answer it, with evidence, and an answer written from them |
| **Check** | Open the evidence behind any statement, and see which part of the graph an answer used |
| **Explore** | Browse the graph, an entity's relationships, and each source's records |
| **Use it from** | MCP (one tool, `get_context`), a REST API, and the demo site's UI |

The [demo site](https://demo-context-engine.wdt.choreoapps.dev/) runs an engine loaded with the HHM Consulting data. Its **Ask**, **Graph** and **Sources** pages cover querying, checking and exploring. Its **MCP** and **API** pages show how to call it.
