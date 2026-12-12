# HHM HR agent

A Ballerina agent that answers HR questions from the Context Engine over MCP. It serves `POST /chat` on port 8000. The model provider is OpenAI, Anthropic or Azure OpenAI, set with `modelProvider`.

## Run it locally

Create a `Config.toml` in this folder with the engine URL and token and the model provider settings, then run:

```bash
bal run
```

The configuration keys, deployment to Agent Manager and example questions are in the [Ballerina agent guide](https://gayaldassanayake.github.io/context-engine-demo/connect/ballerina-agent).
