---
title: Python agent
---

# Python agent

`hhm_management_agent` answers questions from HHM Consulting's Context Engine over MCP. It serves `POST /chat` and `GET /health` on port 8000. The code is in `agents/python/hhm_management_agent`.

## Before you start

- Python 3.11 or later.
- The engine's MCP URL and an API token, from the Connect page of the [demo site](https://demo-context-engine.wdt.choreoapps.dev/).
- An OpenAI or Anthropic API key.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `CONTEXT_ENGINE_MCP_URL` | Yes | The engine's MCP URL |
| `CONTEXT_ENGINE_API_KEY` | Yes | The engine's API token, sent as `X-API-Key` |
| `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` | Yes, one of them | The model key. If both are set, Anthropic is used. |
| `LLM_MODEL` | No | Overrides the model. Defaults to `claude-opus-5-5` (Anthropic) or `gpt-5-mini` (OpenAI). |
| `AGENT_PORT` | No | The port to serve on. Defaults to `8000`. |

:::caution
`gpt-5-mini` is deprecated for current OpenAI keys. If you use OpenAI, set `LLM_MODEL=gpt-5.4-mini`.
:::

## Run it locally

```bash
cd agents/python/hhm_management_agent
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

export CONTEXT_ENGINE_MCP_URL="<MCP URL from the demo site>"
export CONTEXT_ENGINE_API_KEY="<engine API token>"

export OPENAI_API_KEY="<key>"
export LLM_MODEL=gpt-5.4-mini

python main.py
```

To use Anthropic instead, set its key and leave `LLM_MODEL` unset:

```bash
export CONTEXT_ENGINE_MCP_URL="<MCP URL from the demo site>"
export CONTEXT_ENGINE_API_KEY="<engine API token>"
export ANTHROPIC_API_KEY="<key>"

python main.py
```

Ask a question:

```bash
curl -s localhost:8000/health

curl -s localhost:8000/chat -H 'Content-Type: application/json' -d '{
  "session_id": "demo-1",
  "message": "Who are our contacts at Mosswood Hotels, and who attended their kick-off meeting?"
}'
```

Reuse the same `session_id` to continue a conversation. To ask from the terminal instead, run `python cli.py "<question>"`. Run `python cli.py` with no question to start a chat.

## Deploy to Agent Manager

The platform builds the agent from this repository, runs it in a Development environment, and adds an API endpoint, tracing and a chat window.

Before you start, have the engine URL and token and a model key ready.

### 1. Create a project

Projects group agents. Open [Agent Manager](https://console.cloud.choreolabs.com/agent-management) and create a project from **Projects → New project**, or use the one you made for the [Ballerina agent](./ballerina-agent.md#deploy-to-agent-manager).

### 2. Add a platform-hosted agent from source

In the project, add an agent. Choose **Platform-Hosted Agent**, so the platform builds and runs it, and **Source Code** as the source.

### 3. Point it at the code

Give the agent a name. The source is this repository, which is public:

| Setting | Value |
| --- | --- |
| Repository | `https://github.com/gayaldassanayake/context-engine-demo` |
| Branch | `main` |
| Project path | `/agents/python/hhm_management_agent` |

The screenshots were taken on a working branch; pick `main`.

![Agent details](/img/deploy/python-01-agent-details.jpg)

![Repository details](/img/deploy/python-02-repository.jpg)

### 4. Build type and agent type

Set the build details:

- **Build type:** Python, version 3.11 or later
- **Start command:** `python main.py`
- **Auto instrumentation:** on, so the platform adds tracing
- **Agent type:** Chat agent (`POST /chat` on port 8000)

You don't need to attach an LLM provider or an MCP server. The agent brings its own model key and calls the engine itself.

![Build and agent type](/img/deploy/python-03-build-and-type.jpg)

### 5. Configuration

Add these environment variables. Mark the keys as secrets. The form only lets you add a new row once the previous one has a value.

| Variable | What it holds | Secret |
| --- | --- | --- |
| `CONTEXT_ENGINE_MCP_URL` | The engine's MCP URL | yes |
| `CONTEXT_ENGINE_API_KEY` | The engine's API token | yes |
| `OPENAI_API_KEY` or `ANTHROPIC_API_KEY` | Your model key | yes |
| `LLM_MODEL` | `gpt-5.4-mini` if you use OpenAI | |

![Environment variables](/img/deploy/python-04-environment-variables.jpg)

To use an Agent Manager LLM provider instead of your own key, set `USE_LLM_PROVIDER=true` and attach the provider to the agent.

### 6. Build and deploy

**Create and deploy** starts the first build, which takes around five minutes. **Build** lists each build, and its details show the stages and the log. When it completes, the platform deploys it to the Development environment. **Deploy** shows when it is live.

![Builds](/img/deploy/python-05-build.jpg)

![Deployment](/img/deploy/python-06-deploy.jpg)

Change the variables later under **Configurations and Secrets**, then redeploy.

### 7. Try it

Ask a question in **Try it**, such as *Who are our contacts at Mosswood Hotels, and who attended their kick-off meeting?* Each run appears under **Observability → Traces**. To call the agent from outside the console, use the invoke URL on the agent's overview page with an API key from **Security → Credentials**.

![Try it](/img/deploy/python-07-try-it.jpg)
