import "dotenv/config";

export const config = {
  provider: (process.env.AI_PROVIDER || "ollama").toLowerCase(),

  ollama: {
    baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434/api",
    model: process.env.OLLAMA_MODEL || "gemma3"
  },

  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || "gpt-5.6"
  }
};
