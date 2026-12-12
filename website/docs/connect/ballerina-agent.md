---
title: Ballerina agent
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import {Graph} from '@site/src/components/Diagram';

# Ballerina agent

`hhm_hr_agent` answers questions from HHM Consulting's Context Engine over MCP. It serves `POST /chat` on port 8000. The code is in `agents/ballerina/hhm_hr_agent`.

## Before you start

- [Ballerina](https://ballerina.io/downloads/) installed.
- The engine's MCP URL and an API token, from the Connect page of the [demo site](https://demo-context-engine.wdt.choreoapps.dev/).
- A key for OpenAI or Anthropic, or an Azure OpenAI chat deployment.

## Configure it

The agent reads `Config.toml` in `agents/ballerina/hhm_hr_agent`. Set the engine and pick a model provider.

| Configurable | Default | Purpose |
| --- | --- | --- |
| `hhmContextEngineUrl` | | The engine's MCP URL |
| `hhmContextEngineToken` | | The engine's API token, sent as `Authorization: Bearer` |
| `modelProvider` | `"openai"` | `"openai"`, `"anthropic"` or `"azure"` |
| `model` | | Optional model override. Defaults to `gpt-5.4-mini` (OpenAI) or `claude-opus-5-5` (Anthropic). |
| `chatPort` | `8000` | The port to serve on |
| `chatTimeout` | `300` | Chat request timeout, in seconds |
| `hhmContextEngineTimeout` | `120` | Engine call timeout, in seconds |

<Tabs>
<TabItem value="openai" label="OpenAI" default>

```toml
hhmContextEngineUrl = "<MCP URL from the demo site>"
hhmContextEngineToken = "<engine API token>"
modelProvider = "openai"
openAiApiKey = "<key>"
```

</TabItem>
<TabItem value="anthropic" label="Anthropic">

```toml
hhmContextEngineUrl = "<MCP URL from the demo site>"
hhmContextEngineToken = "<engine API token>"
modelProvider = "anthropic"
anthropicApiKey = "<key>"
```

</TabItem>
<TabItem value="azure" label="Azure OpenAI">

```toml
hhmContextEngineUrl = "<MCP URL from the demo site>"
hhmContextEngineToken = "<engine API token>"
modelProvider = "azure"
azureOpenAiServiceUrl = "https://<resource>.openai.azure.com/openai"
azureOpenAiApiKey = "<key>"
azureOpenAiDeploymentId = "<chat deployment name>"
azureOpenAiApiVersion = "2025-04-01-preview"
azureOpenAiApiType = "responses"   # for reasoning models; leave it out otherwise
```

</TabItem>
</Tabs>

## Run it locally

```bash
cd agents/ballerina/hhm_hr_agent
bal run
```

Ask a question:

```bash
curl -s localhost:8000/chat -H 'Content-Type: application/json' -d '{
  "session_id": "demo-1",
  "message": "Who are our contacts at Mosswood Hotels, and who attended their kick-off meeting?",
  "context": {}
}'
```

## Deploy to Agent Manager

The platform builds the agent from this repository, runs it in a Development environment, and adds an API endpoint, tracing and a chat window.

<Graph
  label="How Agent Manager builds and runs the Ballerina agent"
  width={740}
  height={320}
  nodes={[
    {id: 'gh', title: 'GitHub repo', sub: ['context-engine-demo', 'agents/ballerina/hhm_hr_agent'], x: 110, y: 45, w: 200},
    {id: 'build', title: 'Ballerina build', x: 390, y: 45},
    {id: 'env', title: 'Environment variables', sub: 'BAL_CONFIG_VAR_*', x: 110, y: 165, w: 200},
    {id: 'agent', title: 'Agent', sub: 'POST /chat on 8000', x: 390, y: 165},
    {id: 'callers', title: 'Callers', sub: 'Try it or API key', x: 650, y: 165},
    {id: 'engine', title: 'Context Engine', x: 390, y: 285, accent: true},
    {id: 'model', title: 'Model provider', x: 650, y: 285},
  ]}
  edges={[
    {from: 'gh', to: 'build', label: 'build'},
    {from: 'build', to: 'agent', label: 'deploy'},
    {from: 'env', to: 'agent', dashed: true},
    {from: 'callers', to: 'agent'},
    {from: 'agent', to: 'engine', label: 'get_context'},
    {from: 'agent', to: 'model', out: ['bottom', 45], in: ['left', 0]},
  ]}
/>

Before you start, have the engine URL and token and a model key (or Azure deployment) ready.

### 1. Create a project

Projects group agents. Create one for the HHM agents from **Projects → New project**.

![Create a project](/img/deploy/01-create-project.jpg)

### 2. Add a platform-hosted agent from source

Inside the project, add an agent. Choose **Platform-Hosted Agent**, so the platform builds and runs it, and **Source Code** as the source.

![Platform-hosted or externally-hosted](/img/deploy/02-add-agent.jpg)

![Source code or agent catalog](/img/deploy/03-source-type.jpg)

### 3. Point it at the code

Give the agent a name; the handle is derived from it. The source is this repository, which is public:

| Setting | Value |
| --- | --- |
| Repository | `https://github.com/gayaldassanayake/context-engine-demo` |
| Branch | `main` |
| Project path | `/agents/ballerina/hhm_hr_agent` |

The screenshots were taken on a working branch; pick `main`.

![Agent details](/img/deploy/04-agent-details.jpg)

![Repository details](/img/deploy/05-repository.jpg)

### 4. Build type and agent type

The package is a Ballerina program. Keep auto instrumentation on: the agent already imports `ballerinax/amp`, which is what the platform's tracing needs.

The agent serves the platform's standard chat contract (`POST /chat` on port 8000, `{message, session_id, context}` in, `{response}` out), so it is a **Chat agent**. The default TCP readiness check on 8000 fits.

You don't need to attach an LLM provider or an MCP server. The agent brings its own model and calls the engine itself.

![Build and agent type](/img/deploy/06-build-and-type.jpg)

### 5. Configuration

Locally the agent reads `Config.toml`. On the platform, each Ballerina configurable is set by an environment variable named `BAL_CONFIG_VAR_` followed by the configurable's name in upper case. Set these for every provider:

| Variable | What it holds | Secret |
| --- | --- | --- |
| `BAL_CONFIG_VAR_HHMCONTEXTENGINEURL` | The engine's MCP URL | yes |
| `BAL_CONFIG_VAR_HHMCONTEXTENGINETOKEN` | The engine's API token | yes |
| `BAL_CONFIG_VAR_BALLERINA_OBSERVE_TRACINGENABLED` | `true` | |
| `BAL_CONFIG_VAR_BALLERINA_OBSERVE_TRACINGPROVIDER` | `amp` | |

Then add the variables for your provider:

<Tabs>
<TabItem value="openai" label="OpenAI" default>

| Variable | What it holds | Secret |
| --- | --- | --- |
| `BAL_CONFIG_VAR_MODELPROVIDER` | `openai` | |
| `BAL_CONFIG_VAR_OPENAIAPIKEY` | OpenAI key | yes |

</TabItem>
<TabItem value="anthropic" label="Anthropic">

| Variable | What it holds | Secret |
| --- | --- | --- |
| `BAL_CONFIG_VAR_MODELPROVIDER` | `anthropic` | |
| `BAL_CONFIG_VAR_ANTHROPICAPIKEY` | Anthropic key | yes |

</TabItem>
<TabItem value="azure" label="Azure OpenAI">

| Variable | What it holds | Secret |
| --- | --- | --- |
| `BAL_CONFIG_VAR_MODELPROVIDER` | `azure` | |
| `BAL_CONFIG_VAR_AZUREOPENAISERVICEURL` | `https://<resource>.openai.azure.com/openai` | |
| `BAL_CONFIG_VAR_AZUREOPENAIAPIKEY` | Azure OpenAI key | yes |
| `BAL_CONFIG_VAR_AZUREOPENAIDEPLOYMENTID` | Chat deployment name | |
| `BAL_CONFIG_VAR_AZUREOPENAIAPIVERSION` | API version, for example `2025-04-01-preview` | |
| `BAL_CONFIG_VAR_AZUREOPENAIAPITYPE` | `responses` for reasoning models; leave it out otherwise | |

</TabItem>
</Tabs>

To override the model, also set `BAL_CONFIG_VAR_MODEL`.

Mark the URL, the token and the keys as secrets. The form only lets you add a new row once the previous one has a value.

![Environment variables](/img/deploy/07-environment-variables.jpg)

### 6. Build and deploy

**Create and deploy** starts the first build from the branch you set. It takes around five minutes, mostly spent resolving Ballerina dependencies. **Build** lists each build, and its details show the stages and the log. When it completes, the platform deploys it to the Development environment.

![Builds](/img/deploy/08-build.jpg)

![Build stages and log](/img/deploy/08b-build-details.jpg)

**Deploy** shows when the environment is live, along with the agent's URL and its runtime settings: CORS on, API key authentication and tracing. Change the environment variables later under **Configurations and Secrets**, then redeploy. After pushing new code, trigger a new build and deploy it.

![Deployment](/img/deploy/09-deploy.jpg)

### 7. Try it

Ask a question in **Try it**. Simple questions come back in seconds with their sources. Questions that span many records, like the ones in [Where the engine helps](../where-the-engine-helps.md), take longer. The first call after a deploy is slower while the agent warms up, and the console may show `504: upstream request timeout`. Send the question again. Each run appears under **Observability → Traces**, including the `get_context` call.

![Try it](/img/deploy/10-try-it.jpg)

To call the agent from outside the console, use the invoke URL on the agent's overview page with an API key from **Security → Credentials**.
