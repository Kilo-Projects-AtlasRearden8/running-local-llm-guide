# Running Local LLMs on Older Hardware

A beginner manual for installing Ollama, choosing small models, and chatting privately on older laptops and desktops (8–16 GB RAM, no dedicated graphics card). Private, offline, no subscriptions.

Written in plain English, step by step, by **Asdale Dynamics, LLC**.

## What this is

- **docs/** — four Markdown guides: install Ollama, choose models, chat privately, and a printable setup checklist
- **site/** — a static HTML version of the same guides with working local links, ready to open in any browser
- **tests/** — automated offline tests that verify the guides, links, license, and README

No account, no credit card, no API key, and no monthly fee required.

## Usage

Open the guides in your browser:

```bash
# Open the static HTML site (works in any browser, no server required)
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Or read the Markdown guides directly:

```bash
# Read the install guide
cat docs/01-install.md

# Read the model selection guide
cat docs/02-choose-models.md

# Read the private chat guide
cat docs/03-chat-privately.md

# Print the setup checklist
cat docs/04-checklist.md
```

Install Ollama and run your first model:

```bash
# macOS / Linux
curl -fsSL https://ollama.com/install.sh | sh

# Then run a small model that fits older hardware
ollama run llama3.2:1b

# List installed models
ollama list

# Remove a model to free disk space
ollama rm llama3.2:3b

# Exit a chat session
/bye
```

Run the automated tests:

```bash
npm install
npm test
```

## Contents

| Folder | What it contains |
|--------|------------------|
| `docs/` | 4 Markdown guides (~3,000+ words total) |
| `site/` | Static HTML site: index, install, models, chat, checklist pages + CSS |
| `tests/` | Node.js tests that run fully offline |
| `LICENSE` | MIT license |
| `README.md` | This file |
| `idea.md` | Idea record with verdict |
| `STATUS.md` | Build status and verification results |

## Guides

1. **Install Ollama** — Windows, macOS, Linux install steps and verification
2. **Choose Models** — RAM math, recommended small models, models to avoid
3. **Chat Privately** — terminal and browser chat, offline use, saving conversations
4. **Setup Checklist** — printable step-by-step checklist to check off on paper

## Credits

Written and published by **Asdale Dynamics, LLC** (Indiana, formed October 2026) — beginner-friendly AI education, books, and guides. Plain English, step by step, never condescending.

Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would."

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
