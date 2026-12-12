import ballerina/ai;
import ballerina/http;
import ballerinax/ai.anthropic;
import ballerinax/ai.azure;
import ballerinax/ai.openai;
import ballerinax/ai.pgvector;
import ballerinax/postgresql;
import ballerinax/postgresql.driver as _;
import ballerinax/salesforce;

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
        "azure" => {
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
    return error(string `Unsupported modelProvider: ${modelProvider}`);
}

final salesforce:Client salesforceClient = check new ({
    baseUrl: salesforceBaseUrl,
    auth: {
        clientId: salesforceClientId,
        clientSecret: salesforceClientSecret,
        tokenUrl: salesforceBaseUrl + "/services/oauth2/token"
    }
});

final postgresql:Client postgresClient = check new (postgresHost, postgresUser, postgresPassword,
        postgresDatabase, postgresPort);

final http:Client successFactorsClient = check new ("https://" + sfApiHost, auth = {
    username: sfUsername + "@" + sfCompanyId,
    password: sfPassword
});

final http:Client calendarClient = check new ("https://www.googleapis.com/calendar/v3", auth = {
    clientId: googleCalendarClientId,
    clientSecret: googleCalendarClientSecret,
    refreshUrl: "https://oauth2.googleapis.com/token",
    refreshToken: googleCalendarRefreshToken
});

final ai:EmbeddingProvider embeddingProvider = check createEmbeddingProvider();

isolated function createEmbeddingProvider() returns ai:EmbeddingProvider|error {
    if modelProvider == "azure" {
        foreach [string, string] [setting, value] in [
            ["azureOpenAiServiceUrl", azureOpenAiServiceUrl],
            ["azureOpenAiApiKey", azureOpenAiApiKey],
            ["azureEmbeddingDeploymentId", azureEmbeddingDeploymentId]
        ] {
            if value == "" {
                return error(string `${setting} is required when modelProvider is azure`);
            }
        }
        return new azure:EmbeddingProvider(azureOpenAiServiceUrl, azureOpenAiApiKey,
                azureEmbeddingApiVersion == "" ? () : azureEmbeddingApiVersion, azureEmbeddingDeploymentId,
                retryConfig = {count: 3, interval: 2, backOffFactor: 2, statusCodes: [429, 500, 502, 503, 504]});
    }
    if openAiApiKey == "" {
        return modelProvider == "anthropic"
            ? error("openAiApiKey is required for document embeddings; Anthropic has no embeddings API")
            : error("openAiApiKey is required when modelProvider is openai");
    }
    return new openai:EmbeddingProvider(openAiApiKey, "text-embedding-3-small");
}

final pgvector:VectorStore vectorStore = check new (postgresHost, vectorStoreUser, vectorStorePassword,
        postgresDatabase, "vector_store", postgresPort);

final postgresql:Client vectorDb = check new (postgresHost, vectorStoreUser, vectorStorePassword,
        postgresDatabase, postgresPort, connectionPool = {maxOpenConnections: 5});
