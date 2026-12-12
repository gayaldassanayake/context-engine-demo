---
slug: /
title: Overview
---

import {Flow} from '@site/src/components/Diagram';

# Context Engine Demo

This site explains the Context Engine and the demo scenario it runs on, and shows how to connect an agent to it. The engine reads records and documents from a fictional consulting firm's systems, links them into a graph, and answers questions with the evidence behind each answer.

<Flow
  label="How to use this site"
  numbered
  steps={[
    {title: 'Read this site', text: 'The engine and the scenario'},
    {title: 'Try the demo site', text: 'Ask, explore, get a token'},
    {title: 'Connect an agent', text: 'Over MCP, locally or in Agent Manager'},
  ]}
/>

<a className="button button--primary button--lg" href="https://demo-context-engine.wdt.choreoapps.dev/">Open the demo site</a>

## Start here

1. **Read about the engine and the scenario.** [What is Context Engine?](./context-engine.md) covers the idea in one page. [The scenario](./scenario.md) describes HHM Consulting, its five data sources and some questions to ask. [Where the engine helps](./where-the-engine-helps.md) shows two questions plain document search gets wrong.
2. **Try the [demo site](https://demo-context-engine.wdt.choreoapps.dev/).** Ask questions on its **Ask** page, browse the **Graph**, and look at each source's records. Under **Connect**, its **MCP** page lets you make a token and shows the MCP address.
3. **Connect an agent (optional).** [Connect your agent](./connect/index.md) shows how to point one of the two demo agents, in Ballerina or Python, at the engine over MCP with that token. Run it locally or deploy it to Agent Manager.
