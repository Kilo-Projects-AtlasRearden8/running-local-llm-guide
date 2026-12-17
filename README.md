# Running Local LLMs on Older Hardware

A beginner-friendly manual for running Ollama — a free, private large language model — on older laptops and desktops (8–16 GB RAM, no dedicated graphics card). No subscriptions, no accounts, no credit cards. Your chats stay on your computer.

Written in plain English, step by step, by **Asdale Dynamics, LLC** — like a friend would explain it.

## Who this is for

You have an older computer. Maybe it's six to ten years old, with 8 or 16 gigabytes of RAM and no fancy graphics card. You're curious about AI but you don't want to pay $20 a month for a chatbot, and you don't want your conversations sent to a company's servers. You don't need to be technical. If you can open a web browser, you can follow this guide.

This manual is for beginners, healthcare workers, authors, small-business owners, and anyone who wants AI that's private, offline, and free.

## What this is

- **docs/** — four Markdown guides: install Ollama, choose models that fit older hardware, chat privately, and a printable setup checklist
- **site/** — a static HTML version of the same guides with working local links, ready to open in any browser
- **tests/** — automated offline tests that verify the guides, links, license, and README

## Usage

Open the guides in your browser (no web server needed):

```bash
# macOS
open site/index.html

# Linux
xdg-open site/index.html

# Windows
start site/index.html
```

Or read the Markdown guides directly:

```bash
cat docs/01-install.md
cat docs/02-choose-models.md
cat docs/03-chat-privately.md
cat docs/04-checklist.md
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

# Remove a model to free disk space
ollama rm llama3.2:3b

# Exit a chat session
/bye
```

Run the automated tests (they work fully offline):

```bash
npm install
npm test
```

## The four guides, in order

1. **Install Ollama** — download and verify Ollama on Windows, macOS, or Linux
2. **Choose Models** — the RAM math, recommended small models, and models to avoid on older hardware
3. **Chat Privately** — terminal and browser chat, working offline, saving your conversations
4. **Setup Checklist** — a printable step-by-step checklist to check off on paper

## Credits

Written and published by **Asdale Dynamics, LLC** (Indiana, formed October 2026) — beginner-friendly AI education, books, and guides. Plain English, step by step, never condescending.

Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would."

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
