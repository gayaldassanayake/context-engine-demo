import ballerina/ai;
import ballerina/mcp.v2 as mcp;
import ballerinax/ai.anthropic;
import ballerinax/ai.azure;
import ballerinax/ai.openai;

configurable string hhmContextEngineUrl = ?;
configurable string hhmContextEngineToken = ?;
configurable decimal hhmContextEngineTimeout = 120;

isolated class HhmContextEngineToolkit {
    *ai:McpBaseToolKit;
    private final mcp:StreamableHttpClient mcpClient;
    private final readonly & ai:ToolConfig[] tools;

    public isolated function init(string serverUrl, mcp:Implementation info = {name: "hhm-context-engine", version: "1.0.0"},
            *mcp:StreamableHttpClientConfig config) returns ai:Error? {
        do {
            self.mcpClient = check new mcp:StreamableHttpClient(serverUrl, config);
            self.tools = check ai:getPermittedMcpToolConfigs(self.mcpClient, info, self.callTool).cloneReadOnly();
        } on fail error e {
            return error ai:Error("Failed to initialize MCP toolkit", e);
        }
    }

    public isolated function getTools() returns ai:ToolConfig[] => self.tools;

    @ai:AgentTool
    public isolated function callTool(mcp:CallToolParams params) returns mcp:CallToolResult|error {
        return self.mcpClient->callTool(params);
    }
}

final ai:ModelProvider modelProvider_ = check createModelProvider();

isolated function createModelProvider() returns ai:ModelProvider|error {
    match modelProvider {
        "openai" => {
            if openAiApiKey == "" {
                string hint = azureOpenAiServiceUrl == "" ? "" : "; Azure OpenAI settings are present, set modelProvider to \"azure\"";
                return error(string `openAiApiKey is required when modelProvider is openai${hint}`);
            }
            string name = model == "" ? "gpt-5.4-mini" : model;
            if name !is openai:OPEN_AI_MODEL_NAMES {
                return error(string `Unsupported OpenAI model: ${name}`);
            }
            return new openai:ModelProvider(openAiApiKey, name);
        }
        "anthropic" => {
            if anthropicApiKey == "" {
                return error("anthropicApiKey is required when modelProvider is anthropic");
            }
            string name = model == "" ? "claude-opus-5-5" : model;
            if name !is anthropic:ANTHROPIC_MODEL_NAMES {
                return error(string `Unsupported Anthropic model: ${name}`);
            }
            return new anthropic:ModelProvider(anthropicApiKey, name);
        }
        _ => {
            foreach [string, string] [setting, value] in [
                ["azureOpenAiServiceUrl", azureOpenAiServiceUrl],
                ["azureOpenAiApiKey", azureOpenAiApiKey],
                ["azureOpenAiDeploymentId", azureOpenAiDeploymentId]
            ] {
                if value == "" {
                    return error(string `${setting} is required when modelProvider is azure`);
                }
            }
            return new azure:OpenAiModelProvider(azureOpenAiServiceUrl, azureOpenAiApiKey,
                    azureOpenAiDeploymentId, azureOpenAiApiVersion == "" ? () : azureOpenAiApiVersion,
                    apiType = azureOpenAiApiType);
        }
    }
}

final HhmContextEngineToolkit hhmContextEngineToolkit = check new (hhmContextEngineUrl,
        protocolMode = "legacy", httpConfig = {auth: {token: hhmContextEngineToken}, timeout: hhmContextEngineTimeout});
