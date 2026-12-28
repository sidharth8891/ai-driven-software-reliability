# The AI Roadmap for QA Engineers & SDETs

**Sidharth Shukla — 2026 and beyond**

From traditional automation to AI-driven software reliability engineering. Build, verify and optimize.

## 01 — Software engineering fundamentals

**What to learn:** Python or TypeScript; async execution, APIs, Git, CI/CD, assertions, isolation and test data.

**Hands-on project:** Build a small Playwright or API suite with reproducible CI.

**Measure success:** Baseline pass rate, runtime and flaky-test rate.

## 02 — LLM fundamentals

**What to learn:** Tokens, embeddings, context windows, inference, hallucinations, variability and model selection.

**Hands-on project:** Give two models the same requirement and compare generated test cases.

**Measure success:** Correctness, missed scenarios, latency and cost.

## 03 — Prompt engineering & validation

**What to learn:** Reusable prompts, few-shot examples, JSON schemas, business rules and coverage validation.

**Hands-on project:** Generate order API test cases and reject invalid outputs with a deterministic validator.

**Measure success:** Schema-valid rate and required scenario coverage.

## 04 — RAG & context engineering

**What to learn:** Requirements, logs, defect history; keyword, vector or hybrid retrieval; evidence and relevance.

**Hands-on project:** Build a failure-analysis assistant retrieving relevant logs and historical defects.

**Measure success:** Retrieval relevance and evidence-supported diagnosis rate.

## 05 — AI agents & MCP

**What to learn:** Tools, state, bounded loops, orchestration, approved resources, argument validation and permissions.

**Hands-on project:** Build an agent that invokes approved Playwright tools and captures execution evidence.

**Measure success:** Tool success rate and invalid or unauthorized calls blocked.

## 06 — Agentic test automation

**What to learn:** Requirement-driven tests, deterministic execution, evidence capture and controlled healing.

**Hands-on project:** Trigger an RCA agent on test failure, propose a patch for review and rerun tests.

**Measure success:** Verified fix rate, false-heal rate and assertion integrity.

Try the [47-failure Playwright lab](../examples/playwright-triage/README.md) with reusable agent skills, then evaluate the proposed actions against a deterministic reference.

## 07 — AI evaluation & reliability

**What to learn:** Evaluation sets, correctness, coverage, assertion strength, repeatability and adverse inputs.

**Hands-on project:** Seed known bugs and verify AI-generated tests detect them.

**Measure success:** Seeded-defect detection, false positives and repeatability.

## 08 — Token & cost optimization

**What to learn:** Selective context, caching, bounded retries and evidence-based model routing.

**Hands-on project:** Compare full-log prompting against selective retrieval on identical debugging tasks.

**Measure success:** Cost per validated diagnosis, quality and p95 latency.

## 09 — Production-ready AI engineering

**What to learn:** Tracing, least privilege, secret protection, prompt-injection defenses, approval, audit trails and rollback.

**Hands-on project:** Run the workflow in CI with review before agent-proposed changes are merged.

**Measure success:** Audit completeness, recovery rate and policy violations.

## 10 — Build real engineering solutions

**What to learn:** Requirement-to-test agents, evidence-grounded RCA, controlled self-healing and multi-agent regression.

**Hands-on project:** Publish a reproducible demo with seeded failures, evaluation data and limitations.

**Measure success:** Quality, effort, latency and cost versus a baseline.

## Capstone: A reliable agentic testing workflow

1. Retrieve relevant requirements and context.
2. Generate tests; validate schema and coverage.
3. Execute tests and capture logs and traces.
4. Ground root cause analysis in evidence.
5. Review proposed fixes, protect assertions and require approval.
6. Rerun and evaluate against the baseline.

Report correctness, coverage, assertion integrity, cost per validated outcome, latency and recovery. These are proposed learning exercises and metrics, not claims of measured results.

Use the [learning tracker](../LEARNING_TRACKER.md) to record your progress.
