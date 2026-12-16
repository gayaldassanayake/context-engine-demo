---
slug: /
title: Choreo Context Engine
sidebar_label: Overview
---

import StartHere from '@site/src/components/StartHere';
import OverviewHero from '@site/src/components/OverviewHero';

# Choreo Context Engine

<OverviewHero />

The Choreo Context Engine is the context layer for your AI agents. An agent can find the right document and call the right tools and still answer wrong, because the facts it needs sit in several systems with nothing linking them.

The engine reads records and documents from your systems and connects them into one context graph that the whole organisation shares. Each statement in the graph keeps the passage or row, source and record it came from, so you can trace every part of an answer. Agents ask the engine questions over MCP, applications use the REST API, and each query only sees what the caller is allowed to read.

<StartHere
  items={[
    {
      title: 'The context problem',
      text: 'Why an agent with the right documents and tools can still answer wrong.',
      to: '/context-problem',
    },
    {
      title: 'How the engine works',
      text: 'The context graph, the evidence behind each statement, and how a question gets answered.',
      to: '/context-engine',
    },
    {
      title: 'See it on sample data',
      text: 'The engine running on data from HHM Consulting, a fictional firm.',
      to: '/scenario',
    },
  ]}
/>
