# AI-Driven Software Reliability Engineering

**An open knowledge initiative by Sidharth Shukla**  
A practical learning path for QA engineers, SDETs and software engineers building reliable AI-assisted systems.

[![GitHub stars](https://img.shields.io/github/stars/sidharth8891/ai-driven-software-reliability?style=flat-square)](https://github.com/sidharth8891/ai-driven-software-reliability/stargazers) [![GitHub forks](https://img.shields.io/github/forks/sidharth8891/ai-driven-software-reliability?style=flat-square)](https://github.com/sidharth8891/ai-driven-software-reliability/forks)

> Don't just automate testing with AI. Learn to engineer the reliability of AI-powered systems.

## Hands-on lab · 47 Playwright failures

[**Try the agent skills and workflows example**](examples/playwright-triage/README.md) from the [LinkedIn post](https://lnkd.in/p/g2pNy8Jg). Investigate 47 synthetic failures, keep the checkout defect visible and check whether an agent proposed the right action for every test.

From the repository root with Node.js 24 or newer, run

```sh
node examples/playwright-triage/demo.ts
```

The demo runs offline without an API key or package installation. Explore the [five reusable skills](.github/skills/) or try the optional [VS Code agent exercise](.github/prompts/triage-regression.prompt.md).

## Start here

- [The AI Roadmap for QA Engineers & SDETs](roadmaps/AI_Roadmap_for_QA_and_SDETs.md) — ten learning modules, hands-on projects and measurable success criteria.
- [Personal learning tracker](LEARNING_TRACKER.md) — fork this repository and track your own progress.
- [Planned publications and projects](ROADMAP.md) — proposed topics and experiments, not completed research.
- [Contribution guidelines](CONTRIBUTING.md) — share reproducible experiments, corrections and implementation experiences.
- [Citation metadata](CITATION.cff) — reference this knowledge collection with appropriate attribution.

The designed PDF edition is planned for this repository; the Markdown roadmap is available to read directly.

## Five engineering pillars

| Pillar | Focus |
| --- | --- |
| Agentic test automation | Requirement-driven generation, deterministic execution and orchestration |
| AI evaluation and reliability | Correctness, coverage, assertion integrity and repeatability |
| Computational efficiency | Context selection, token budgets, latency and cost per validated outcome |
| Automated root cause analysis | Evidence-grounded diagnosis, MCP and controlled remediation |
| Trustworthy AI engineering | Least privilege, observability, human oversight and auditability |

## Make this your own learning journey

1. [Fork this repository](https://github.com/sidharth8891/ai-driven-software-reliability/fork) to maintain your own learning tracker and experiments.
2. Complete the hands-on projects and record measured results, limitations and reproducibility details.
3. [Share feedback or implementation experiences](https://github.com/sidharth8891/ai-driven-software-reliability/issues) through an issue, or propose improvements through a pull request.

⭐ If you find the resources useful, star the repository to bookmark it. Watch the repository for updates. Stars and forks are entirely optional; learning resources are available without them.

## Engineering principles

- Treat AI-generated artifacts as untrusted until validated against requirements.
- Never weaken assertions simply to make a failing test pass.
- Keep test execution deterministic and agent permissions limited.
- Compare approaches against reproducible baselines and report negative results.
- Optimize cost per correct, validated outcome rather than token count alone.
- Protect confidential information and use synthetic data in public examples.

## Scope

This is a personal educational and technical knowledge initiative, independent of any employer. It includes a learning roadmap and reproducible exercises. The project roadmap tracks planned work. No adoption or performance claims are made without supporting evidence.

Please respect the rights of authors and third parties. A repository-wide reuse license has not yet been selected.
