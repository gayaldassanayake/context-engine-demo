---
title: Connect your agent
description: Run one of the two HHM Consulting agents against the Context Engine, then deploy it to Agent Manager.
---

# Connect your agent

[This repo]({{repo_url}}) has two agents that answer HHM Consulting questions through the Context Engine. Pick the one in your language, run it, and deploy it to Agent Manager.

| Agent | Language | Guide |
| --- | --- | --- |
| `hhm_hr_agent` | Ballerina | [Ballerina agent](ballerina-agent.md) |
| `hhm_management_agent` | Python | [Python agent](python-agent.md) |

Both agents call the engine over MCP, with one tool: `get_context`. The model decides when to call it and writes the answer from what comes back.

## What you need

- An API token for the engine.
- The engine's MCP URL.

Get both from the demo site's [**Connect → MCP**]({{demo_mcp_url}}) page.

The Ballerina agent sends the token as `Authorization: Bearer <token>`. The Python agent sends it as `X-API-Key`. You only supply the token.

You also need a key for a model provider. The Ballerina agent supports OpenAI. The Python agent supports OpenAI and Anthropic.

## The chat contract

Both agents serve the same endpoint on port 8000.

```bash
curl -s localhost:8000/chat -H 'Content-Type: application/json' -d '{
  "session_id": "demo-1",
  "message": "Who are our contacts at Mosswood Hotels?",
  "context": {}
}'
```

The reply carries the answer in `response`. Reuse a `session_id` to continue a conversation.

## Agent Manager

Agent Manager is [Choreo AI & Agent Management](https://console.cloud.choreolabs.com/agent-management). Sign-up is public. It builds an agent from this repository, runs it, and adds an API endpoint, tracing and a chat window. Each guide ends with the deployment steps.
