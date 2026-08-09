import { config } from "../config.js";

export async function ollamaStructuredResponse(
  name,
  schema,
  systemPrompt,
  userPrompt
) {
  const endpoint = `${config.ollama.baseUrl}/chat`;

  let response;

  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: config.ollama.model,
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content:
              `${userPrompt}\n\nReturn JSON matching this schema:\n` +
              JSON.stringify(schema)
          }
        ],
        stream: false,
        format: schema,
        options: {
          temperature: 0
        }
      })
    });
  } catch (error) {
    throw new Error(
      `Unable to connect to Ollama at ${endpoint}. ` +
      `Make sure Ollama is installed and running. Original error: ${error.message}`
    );
  }

  if (!response.ok) {
    const details = await response.text();

    throw new Error(
      `Ollama request failed (${response.status}). ${details}`
    );
  }

  const body = await response.json();

  if (!body.message?.content) {
    throw new Error("Ollama returned no message content.");
  }

  return JSON.parse(body.message.content);
}
