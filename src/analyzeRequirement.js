import { mkdir, readFile, writeFile } from "node:fs/promises";
import { structuredResponse } from "./providers/index.js";
import { requirementSchema } from "./jsonSchemas.js";
import { RequirementAnalysisSchema } from "./schemas.js";

const requirementPath =
  process.argv[2] || "requirements/login-story.md";

const requirement =
  await readFile(requirementPath, "utf8");

const systemPrompt = `
You are a senior Quality Engineer performing risk-based test design.

Rules:
- Analyze only the supplied requirement.
- Generate specific, non-duplicative scenarios.
- Separate assumptions from stated facts.
- Identify ambiguities as coverage gaps.
- Prioritize by business and customer risk.
- AI output is a proposal; human review is required.
- Never request or include real customer data, credentials, secrets, or PII.
`;

try {
  const rawResult = await structuredResponse(
    "requirement_analysis",
    requirementSchema,
    systemPrompt,
    requirement
  );

  const result =
    RequirementAnalysisSchema.parse(rawResult);

  await mkdir("generated", { recursive: true });

  await writeFile(
    "generated/requirement-analysis.json",
    JSON.stringify(result, null, 2)
  );

  console.log(JSON.stringify(result, null, 2));
  console.log(
    "\nSaved to generated/requirement-analysis.json"
  );
} catch (error) {
  console.error("\nAI Requirement Analysis Failed");
  console.error(error.message);
  process.exitCode = 1;
}
