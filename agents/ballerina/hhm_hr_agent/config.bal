import ballerinax/ai.azure;

configurable "openai"|"anthropic"|"azure" modelProvider = "openai";
configurable string openAiApiKey = "";
configurable string anthropicApiKey = "";
configurable string model = "";
configurable string azureOpenAiServiceUrl = "";
configurable string azureOpenAiApiKey = "";
configurable string azureOpenAiDeploymentId = "";
configurable string azureOpenAiApiVersion = "";
configurable azure:ApiType azureOpenAiApiType = azure:CHAT_COMPLETIONS;
configurable int chatPort = 8000;
configurable decimal chatTimeout = 300;
