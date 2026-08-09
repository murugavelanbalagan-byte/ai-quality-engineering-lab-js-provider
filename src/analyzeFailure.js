import { mkdir, readFile, writeFile } from "node:fs/promises";
import { structuredResponse } from "./providers/index.js";
import { failureSchema } from "./jsonSchemas.js";
import { FailureAnalysisSchema } from "./schemas.js";

const failurePath =
  process.argv[2] || "examples/failure-sample.txt";

const evidence =
  await readFile(failurePath, "utf8");

const systemPrompt = `
You are assisting a Quality Engineer with test-failure triage.

Rules:
- Use only supplied evidence.
- Do not present correlation as root cause.
- A retry pass alone is not proof of flakiness.
- Do not quarantine tests simply to hide potential product defects.
- If evidence is insufficient, use "unknown" or low confidence.
- Recommend evidence-based verification steps.
- Human judgement remains required for release and root-cause decisions.
`;

try {
  const rawResult = await structuredResponse(
    "failure_analysis",
    failureSchema,
    systemPrompt,
    evidence
  );

  const result =
    FailureAnalysisSchema.parse(rawResult);

  await mkdir("generated", { recursive: true });

  await writeFile(
    "generated/failure-analysis.json",
    JSON.stringify(result, null, 2)
  );

  console.log(JSON.stringify(result, null, 2));
  console.log(
    "\nSaved to generated/failure-analysis.json"
  );
} catch (error) {
  console.error("\nAI Failure Analysis Failed");
  console.error(error.message);
  process.exitCode = 1;
}
