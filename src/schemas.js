import { z } from "zod";

export const RequirementAnalysisSchema = z.object({
  requirementSummary: z.string(),
  assumptions: z.array(z.string()),
  risks: z.array(z.string()),
  scenarios: z.array(z.object({
    id: z.string(),
    title: z.string(),
    category: z.enum([
      "positive","negative","boundary",
      "security","integration","accessibility"
    ]),
    priority: z.enum(["P0","P1","P2","P3"]),
    expectedResult: z.string(),
    automationCandidate: z.boolean(),
    rationale: z.string()
  })),
  coverageGaps: z.array(z.string()),
  humanReviewNotes: z.array(z.string())
});

export const FailureAnalysisSchema = z.object({
  classification: z.enum([
    "application_defect",
    "automation_defect",
    "environment_issue",
    "test_data_issue",
    "potential_flaky_test",
    "unknown"
  ]),
  confidence: z.enum(["low","medium","high"]),
  evidence: z.array(z.string()),
  recommendedChecks: z.array(z.string()),
  shouldQuarantine: z.boolean(),
  humanDecisionRequired: z.boolean()
});
