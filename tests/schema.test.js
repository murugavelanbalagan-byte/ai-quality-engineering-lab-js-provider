import { describe, expect, it } from "vitest";
import { FailureAnalysisSchema } from "../src/schemas.js";

describe("AI output validation", () => {
  it("rejects unsupported failure classifications", () => {
    const result = FailureAnalysisSchema.safeParse({
      classification: "definitely_the_app",
      confidence: "high",
      evidence: [],
      recommendedChecks: [],
      shouldQuarantine: false,
      humanDecisionRequired: true
    });

    expect(result.success).toBe(false);
  });
});
