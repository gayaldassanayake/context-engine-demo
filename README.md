# HHM agents

Demo agents for the Context Engine. HHM Consulting is a fictional consulting firm whose data lives in Salesforce, SAP SuccessFactors, PostgreSQL, Google Drive and Google Calendar. The Context Engine reads those systems, links them into a graph, and answers questions with the evidence behind each answer. These agents ask it questions over MCP.

The docs site explains the engine and the scenario, shows where it beats plain document search, and walks through connecting and deploying an agent: <https://gayaldassanayake.github.io/context-engine-demo/>

| Agent | Language | Guide |
| --- | --- | --- |
| [`hhm_hr_agent`](agents/ballerina/hhm_hr_agent) | Ballerina | [Connect a Ballerina agent](https://gayaldassanayake.github.io/context-engine-demo/connect/ballerina-agent) |
| [`hhm_management_agent`](agents/python/hhm_management_agent) | Python (LangGraph) | [Connect a Python agent](https://gayaldassanayake.github.io/context-engine-demo/connect/python-agent) |

The dataset comes from [Nuvindu/sample-ai-agents](https://github.com/Nuvindu/sample-ai-agents). The docs source is in [`website/`](website).
