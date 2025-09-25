export type ReadonlyOpenAIEndpoints = {
    readonly OpenAIChat: string;
}

const controllerOpenAI = 'api/SoapNote/';

const OpenAIEndPoints: ReadonlyOpenAIEndpoints = {
    OpenAIChat: `${controllerOpenAI}generateSOAPNote`,
}

export { OpenAIEndPoints }

// "https://localhost:5006/OpenAIChat"
