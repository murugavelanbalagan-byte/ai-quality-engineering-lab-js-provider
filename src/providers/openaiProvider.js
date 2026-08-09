import OpenAI from "openai";
import { config } from "../config.js";

export async function openaiStructuredResponse(
  name,
  schema,
  systemPrompt,
  userPrompt
) {
  if (!config.openai.apiKey) {
    throw new Error(
      "OPENAI_API_KEY is missing. Set it in .env or switch AI_PROVIDER=ollama."
    );
  }

  const client = new OpenAI({
    apiKey: config.openai.apiKey
  });

  const response = await client.responses.create({
    model: config.openai.model,
    input: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ],
    text: {
      format: {
        type: "json_schema",
        name,
        schema,
        strict: true
      }
    }
  });

  if (!response.output_text) {
    throw new Error("OpenAI returned no output text.");
  }

  return JSON.parse(response.output_text);
}
