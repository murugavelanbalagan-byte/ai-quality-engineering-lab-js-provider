import { config } from "../config.js";
import { ollamaStructuredResponse } from "./ollamaProvider.js";
import { openaiStructuredResponse } from "./openaiProvider.js";

export async function structuredResponse(
  name,
  schema,
  systemPrompt,
  userPrompt
) {
  if (config.provider === "ollama") {
    console.log(
      `Using Ollama model: ${config.ollama.model}`
    );

    return ollamaStructuredResponse(
      name,
      schema,
      systemPrompt,
      userPrompt
    );
  }

  if (config.provider === "openai") {
    console.log(
      `Using OpenAI model: ${config.openai.model}`
    );

    return openaiStructuredResponse(
      name,
      schema,
      systemPrompt,
      userPrompt
    );
  }

  throw new Error(
    `Unsupported AI_PROVIDER="${config.provider}". Use "ollama" or "openai".`
  );
}
