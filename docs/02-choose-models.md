# Choosing Models for Older Hardware

**A beginner's guide to picking Ollama models that actually run well on older computers.**
Written for beginners by Asdale Dynamics, LLC. No subscriptions, no API keys, no GPU required.

---

## The most important rule

On older hardware with 8 or 16 gigabytes of RAM and no dedicated graphics card, **smaller is better.** A small model that runs smoothly is infinitely more useful than a big model that freezes your computer.

This guide teaches you how to choose models, how to understand model names, and how to do the RAM math so you never buy a subscription you do not need.

---

## What a model actually is

When you use Ollama, you download a model file. That file contains the "knowledge" of the AI: billions of numbers learned during training. When you chat, Ollama loads those numbers into your computer's memory and uses them to predict the next word.

Model size is measured in **parameters** — essentially the count of numbers inside the file. You will see names like:

- `llama3.2:1b` — 1 billion parameters
- `llama3.2:3b` — 3 billion parameters
- `qwen2.5:7b` — 7 billion parameters

The `b` stands for billion. The number before the colon is the model family; the part after is the size.

---

## The RAM math

Here is the simple rule used throughout this guide:

**A model needs about 4 to 5 gigabytes of RAM per billion parameters when run on a CPU, plus room for your operating system and open programs.**

| RAM | Practical limit | Good starting model |
|-----|-----------------|---------------------|
| 4 GB | ~1 billion parameters | llama3.2:1b (very tight, close all other apps) |
| 8 GB | ~1 to 3 billion parameters | llama3.2:1b or llama3.2:3b |
| 16 GB | ~3 to 7 billion parameters | llama3.2:3b or qwen2.5:7b |
| 32 GB+ | ~7 to 14 billion parameters | llama3.2:3b, qwen2.5:7b, or larger |

These are rough estimates. Your operating system (Windows, macOS, or Linux) uses 2 to 4 gigabytes just to run. Your web browser can use another gigabyte or two. So on an 8 GB machine, you realistically have 3 to 5 gigabytes available for a model.

**Quantized models.** Ollama models are usually "quantized," meaning the numbers inside have been compressed to take up less space with very little loss in quality. You may see names like `llama3.2:1b-q4_K_M`. The `q4` refers to 4-bit quantization. You do not need to memorize this. The models you download from Ollama are already quantized for you.

---

## Recommended models for older hardware

These models are small, capable, and free. All of them run entirely on your computer.

### llama3.2:1b

- **Size:** About 1.3 gigabytes to download
- **Best for:** 8 GB RAM machines, everyday chat, writing emails, summarizing text, simple questions
- **Speed on older hardware:** Usually the fastest option
- **Run it:** `ollama run llama3.2:1b`

This is the model we recommend as your first model. It is small enough to run comfortably on almost any computer from the last decade.

### llama3.2:3b

- **Size:** About 2 gigabytes to download
- **Best for:** 8 GB to 16 GB RAM machines, slightly smarter writing and reasoning
- **Speed on older hardware:** Slower than 1b but still usable
- **Run it:** `ollama run llama3.2:3b`

If llama3.2:1b feels too simple, move up to this one. On a 16 GB machine it usually runs well.

### qwen2.5:1.5b or qwen2.5:3b

- **Best for:** Non-English languages, coding help, structured formats
- **Run it:** `ollama run qwen2.5:1.5b` or `ollama run qwen2.5:3b`

Qwen models are strong for languages other than English and for technical tasks. Try them if your main language is not English or if you want help with computer code.

---

## Models to avoid on older hardware

Do not start with these on an 8 GB or 16 GB machine without a dedicated graphics card:

- `llama3.1:8b` or larger — needs roughly 5 to 8 gigabytes just for the model, leaving little room for anything else
- `mistral:7b`, `gemma2:9b`, `phi4:14b` — too big for comfortable CPU-only use on older hardware
- Any model with `:70b` or `:405b` — these are data-center models and will not run well on a laptop

You can always try a bigger model and switch back if it is too slow. Nothing breaks.

---

## How to list, run, and remove models

### See what is installed

```bash
ollama list
```

This shows every model on your computer and how much disk space each uses.

### Run a model

```bash
ollama run llama3.2:1b
```

If the model is not downloaded yet, Ollama downloads it automatically.

### Try a model without installing it permanently

```bash
ollama run llama3.2:3b
```

If you do not like it, exit with `/bye` and remove it (see below).

### Remove a model you no longer need

```bash
ollama rm llama3.2:3b
```

This frees disk space. Older laptops often have limited disk space, so remove models you are not using.

### Run a model and keep it in memory

Normally Ollama unloads a model when you exit. If you plan to chat continuously, you can leave a model loaded:

```bash
ollama serve
```

Then connect to it in another terminal or through a chat app. For beginners, `ollama run` is simpler and uses less memory overall.

---

## Matching models to tasks

You do not need the biggest model for every job. Here is a practical breakdown:

| Task | Recommended model | Why |
|------|-------------------|-----|
| Casual chat, friendly tone | llama3.2:1b | Fast, small, good enough |
| Writing emails and letters | llama3.2:1b or 3b | Clear, polite output |
| Summarizing long documents | llama3.2:3b | Slightly better at remembering details |
| Coding help or scripts | qwen2.5:1.5b or 3b | Stronger technical training |
| Non-English languages | qwen2.5:1.5b or 3b | Better multilingual support |
| Creative stories | llama3.2:3b | More imaginative than 1b |

Start with llama3.2:1b. If a specific task feels weak, try the next size up.

---

## Managing context size

Models remember a limited amount of recent conversation, called the **context window.** On older hardware, a very large context window uses more RAM and slows replies.

You can lower the context size when running a model:

```bash
ollama run llama3.2:1b --num-ctx 1024
```

This tells Ollama to remember only the last 1024 "tokens" (roughly words or pieces of words). Lower numbers use less memory. Default is usually 2048 or 4096. On an 8 GB machine, 1024 to 2048 is a safe range.

---

## Disk space, not just RAM

Models also take disk space. llama3.2:1b uses about 1.3 gigabytes; llama3.2:3b uses about 2 gigabytes. Before downloading several models, check that you have at least 10 to 20 gigabytes of free space.

On Windows: open File Explorer, click **This PC**, and look at free space under your main drive.  
On macOS: Apple menu → About This Mac → Storage.  
On Linux: `df -h` in a terminal.

---

## You do not need a subscription

Every model mentioned here is free. Ollama is free. There is no account, no credit card, and no usage limit. Once a model is downloaded, you can disconnect from the internet and it still works. Your conversations stay on your computer.

If you have been paying $20 per month for a cloud chatbot, switching to a local model on older hardware can save that money immediately. The trade-off is speed and model size, not privacy or cost.

---

## Quick decision flowchart

1. Do you have 8 GB of RAM? Start with `llama3.2:1b`.
2. Do you have 16 GB of RAM? Start with `llama3.2:3b`, fall back to `1b` if it feels slow.
3. Is English not your primary language? Try `qwen2.5:3b`.
4. Do you need coding help? Try `qwen2.5:1.5b` or `qwen2.5:3b`.
5. Does the computer freeze or feel sluggish? Close other apps, or switch to a smaller model.

---

## What is next

You have Ollama installed and you know which model to pick. The next step is using it for real conversations privately, with or without a web browser. Read the next guide: **Chatting Privately Without Subscriptions**.

---

*Credit: Written for Asdale Dynamics, LLC beginner-friendly AI education. Plain English, step by step, never condescending.*
