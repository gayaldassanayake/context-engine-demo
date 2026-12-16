# Context Engine Demo

Demo agents for the Context Engine. HHM Consulting is a fictional consulting firm whose data lives in Salesforce, SAP SuccessFactors, PostgreSQL, Google Drive and Google Calendar. The Context Engine reads those systems, links them into a graph, and answers questions with the evidence behind each answer. These agents ask it questions over MCP.

The docs site explains the engine and the scenario, shows where it beats plain document search, and walks through connecting and deploying an agent: [docs site][site].

| Agent | Language | Guide |
| --- | --- | --- |
| [`hhm_hr_agent`](agents/choreo/hhm_hr_agent) | Ballerina | [Connect the Choreo Labs Agent][choreo-guide] |
| [`hhm_management_agent`](agents/python/hhm_management_agent) | Python (LangGraph) | [Connect the Python Agent][python-guide] |

The docs source is in [`website/`](website).

[site]: https://gayaldassanayake.github.io/context-engine-demo/
[choreo-guide]: https://gayaldassanayake.github.io/context-engine-demo/connect/choreo-labs-agent
[python-guide]: https://gayaldassanayake.github.io/context-engine-demo/connect/python-agent
