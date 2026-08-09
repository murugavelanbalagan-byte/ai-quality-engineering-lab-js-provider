# AI Quality Engineering Lab

Provider-agnostic JavaScript project demonstrating AI-assisted test design
and failure analysis with either:

- **Ollama** — local, free model execution
- **OpenAI** — optional hosted API integration

## Architecture

```text
                   AI Provider
                       |
             +---------+---------+
             |                   |
          Ollama               OpenAI
          local                 API
             |                   |
             +---------+---------+
                       |
               Structured JSON
                       |
               Local validation
                       |
                Human review
```

## Default Provider

The project defaults to Ollama:

```text
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434/api
OLLAMA_MODEL=gemma3
```

## Install Ollama

Install Ollama from its official distribution.

Then verify:

```bash
ollama --version
```

Pull the local model:

```bash
ollama pull gemma3
```

Test it:

```bash
ollama run gemma3
```

Exit the interactive session when ready.

## Project Setup

```bash
npm install
cp .env.example .env
```

Your `.env` can remain:

```text
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434/api
OLLAMA_MODEL=gemma3
```

No OpenAI key is required when Ollama is selected.

## Run Requirement Analysis

```bash
npm run analyze
```

Expected:

```text
Using Ollama model: gemma3
...
Saved to generated/requirement-analysis.json
```

## Run Failure Analysis

```bash
npm run failure
```

## Switch to OpenAI Later

Change `.env`:

```text
AI_PROVIDER=openai
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-5.6
```

No application-code changes are required.

## Why Provider Abstraction?

The QE workflows depend on a generic structured-response contract rather than
one vendor SDK. This separates test-engineering logic from the LLM provider
and makes it easier to compare cost, latency, quality, privacy, and deployment
options.

## Responsible AI Controls

- JSON schema constrained output
- Local Zod validation
- Human review
- Synthetic/public test inputs
- No automatic release decisions
- No automatic test quarantine
- Provider selection through environment configuration
- Deterministic CI independent of model availability

## Portfolio Story

> I designed the AI layer behind a provider interface instead of coupling the
> quality-engineering workflow to one LLM vendor. The same structured test-design
> and failure-triage capabilities can run locally using Ollama or through a
> hosted OpenAI model. That lets teams evaluate privacy, cost, latency and model
> quality independently from the QE workflow itself.
