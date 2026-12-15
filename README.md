# HHM agents

Demo agents for the Context Engine. HHM Consulting is a fictional consulting firm whose data lives in Salesforce, SAP SuccessFactors, PostgreSQL, Google Drive and Google Calendar. The Context Engine reads those systems, links them into a graph, and answers questions with the evidence behind each answer. These agents ask it questions over MCP.

The docs site explains the engine and the scenario, shows where it beats plain document search, and walks through connecting and deploying an agent: [docs site][site].

| Agent | Language | Guide |
| --- | --- | --- |
| [`hhm_hr_agent`](agents/ballerina/hhm_hr_agent) | Ballerina | [Connect the Choreo Agent][ballerina-guide] |
| [`hhm_management_agent`](agents/python/hhm_management_agent) | Python (LangGraph) | [Connect the Python Agent][python-guide] |

The docs source is in [`website/`](website). To move the repo or the site to another GitHub org, see [`website/MIGRATING.md`](website/MIGRATING.md).

[site]: https://gayaldassanayake.github.io/context-engine-demo/
[ballerina-guide]: https://gayaldassanayake.github.io/context-engine-demo/connect/ballerina-agent
[python-guide]: https://gayaldassanayake.github.io/context-engine-demo/connect/python-agent
