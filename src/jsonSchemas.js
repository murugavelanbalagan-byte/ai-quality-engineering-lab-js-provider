export const requirementSchema = {
  type: "object",
  properties: {
    requirementSummary: { type: "string" },
    assumptions: { type: "array", items: { type: "string" } },
    risks: { type: "array", items: { type: "string" } },
    scenarios: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          category: {
            type: "string",
            enum: ["positive","negative","boundary","security","integration","accessibility"]
          },
          priority: {
            type: "string",
            enum: ["P0","P1","P2","P3"]
          },
          expectedResult: { type: "string" },
          automationCandidate: { type: "boolean" },
          rationale: { type: "string" }
        },
        required: [
          "id","title","category","priority",
          "expectedResult","automationCandidate","rationale"
        ],
        additionalProperties: false
      }
    },
    coverageGaps: {
      type: "array",
      items: { type: "string" }
    },
    humanReviewNotes: {
      type: "array",
      items: { type: "string" }
    }
  },
  required: [
    "requirementSummary","assumptions","risks",
    "scenarios","coverageGaps","humanReviewNotes"
  ],
  additionalProperties: false
};

export const failureSchema = {
  type: "object",
  properties: {
    classification: {
      type: "string",
      enum: [
        "application_defect","automation_defect",
        "environment_issue","test_data_issue",
        "potential_flaky_test","unknown"
      ]
    },
    confidence: {
      type: "string",
      enum: ["low","medium","high"]
    },
    evidence: {
      type: "array",
      items: { type: "string" }
    },
    recommendedChecks: {
      type: "array",
      items: { type: "string" }
    },
    shouldQuarantine: { type: "boolean" },
    humanDecisionRequired: { type: "boolean" }
  },
  required: [
    "classification","confidence","evidence",
    "recommendedChecks","shouldQuarantine",
    "humanDecisionRequired"
  ],
  additionalProperties: false
};
