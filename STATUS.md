# STATUS

## What was built

A beginner-friendly manual for running Ollama (a local large language model) on older hardware, credited to Asdale Dynamics, LLC. Plain English, step by step, offline-first, no subscriptions.

Files:
- `idea.md` — idea record, VERDICT: BUILD (concrete problem: beginners with older hardware can't run local LLMs; existing guides assume GPUs/subscriptions)
- `README.md` — project overview with Usage section and copy-paste commands; credits Asdale Dynamics, LLC
- `LICENSE` — MIT License, exact line: Copyright (c) 2026 Asdale Dynamics, LLC
- `docs/01-install.md` — Install Ollama on older hardware (Windows/macOS/Linux)
- `docs/02-choose-models.md` — Choosing models for older hardware (RAM math, model table, models to avoid)
- `docs/03-chat-privately.md` — Chatting privately, offline use, saving conversations, healthcare worker guidance
- `docs/04-checklist.md` — Printable step-by-step setup checklist
- `site/` — static HTML site (index, install, models, chat, checklist pages + CSS) with working local links; includes a local-browser chat page
- `tests/manual.test.js` — automated offline tests run with `node --test`
- `package.json` — `"test": "node --test"`, `"type": "module"`
- `STATUS.md` — this file

## How to run it

Read the guides:

```bash
cat docs/01-install.md
cat docs/02-choose-models.md
cat docs/03-chat-privately.md
cat docs/04-checklist.md
```

Or open the static HTML site in any browser (no web server needed):

```bash
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Install Ollama and run your first model:

```bash
# macOS or Linux
curl -fsSL https://ollama.com/install.sh | sh

# Windows: download OllamaSetup.exe from ollama.com and run it

# Then run a small model that fits older hardware
ollama run llama3.2:1b

# List installed models
ollama list

# Exit a chat session
/bye
```

Run the automated tests (fully offline):

```bash
npm install
npm test
```

## Verification results

- `npm test`: 10/10 tests pass
- Docs word count: 4,184 words across 4 Markdown guides (requirement: 3,000+)
- All internal HTML links resolve to existing files
- LICENSE contains exact line: Copyright (c) 2026 Asdale Dynamics, LLC
- README has Usage section with copy-paste commands and credits Asdale Dynamics, LLC
- No stubs, TODOs, or placeholder content in docs, site, README, or LICENSE
- No `.github/workflows` directory
- No secrets, API keys, or personal data in files
- Git initialized and committed on branch `main` as existing identity, plain commit messages, no co-author trailers
- Not pushed, no remote repository created

## Known gaps

- Ollama itself is external software and must be downloaded separately (the repo contains guides, not Ollama).
- `site/chat.html` talks to Ollama at `http://localhost:11434`; it only works when Ollama is running locally.
- No CI/CD workflows (`.github/workflows` was intentionally not created per instructions).
- Test suite validates repository content; it does not validate that Ollama runs on specific hardware.