# Install Ollama on Older Hardware

**A plain-English, step-by-step installation guide for Ollama on older laptops and desktops.**
Written for beginners by Asdale Dynamics, LLC. No subscriptions, no API keys, no dedicated graphics card required.

---

## Who this guide is for

You have an older computer maybe 6 to 10 years old. It has 8 or 16 gigabytes of RAM and no dedicated graphics card (no NVIDIA or AMD GPU). You want to run a large language model (LLM) locally, on your own machine, so your chats stay private and you never pay a monthly fee. You do not consider yourself technical. That is fine. This guide assumes nothing.

If your computer can open a web browser and play a video, it can probably run a small local LLM. You just need the right expectations, the right model, and the right order of steps.

---

## What Ollama is

Ollama is free, open-source software that downloads and runs large language models on your own computer. When you use Ollama, the model lives on your machine. Your chats do not leave your computer. No account is required. No credit card is required. Nothing is sent to a cloud company.

Ollama works on Windows, macOS, and Linux. It can use a graphics card if you have one, but it also works using just your processor (CPU). Older hardware runs smaller models more slowly, but it absolutely works.

---

## Step 0: Check your computer before you install

Before you install anything, find out how much memory your computer has. Ollama needs RAM to hold a model while it runs.

### On Windows

1. Press `Ctrl + Shift + Esc` to open Task Manager.
2. Click **Performance**, then **Memory**.
3. Look for the number labeled **Installed RAM** or **Available**.

Write this number down. If it says 8 GB or 16 GB, you are in the right place for this guide. If it says 4 GB, local LLMs will be very slow and you should close every other program before running one.

### On macOS

1. Click the Apple menu and choose **About This Mac**.
2. Look for **Memory**.

### On Linux

1. Open a terminal.
2. Type `free -h` and press Enter.
3. Look at the **Mem** row.

### Why RAM matters

A language model is a big file of numbers. When you run it, Ollama loads those numbers into RAM. A small model might need 2 to 4 gigabytes. A bigger one might need 8 gigabytes or more. If you try to load a model larger than your available RAM, your computer will slow to a crawl or Ollama will fail to start.

This guide focuses on models that fit comfortably inside 8 gigabytes of RAM, because that is what most older hardware has.

---

## Step 1: Download Ollama

### Windows

1. Open your web browser and go to **ollama.com**.
2. Click **Download Ollama**.
3. Choose **Windows**.
4. Open the downloaded file (usually called `OllamaSetup.exe`).
5. Follow the installer prompts. Accept the default options.
6. When it finishes, Ollama runs in the background. You will see a small Ollama icon near your system clock.

### macOS

1. Go to **ollama.com** and click **Download Ollama**.
2. Choose **macOS**.
3. Open the downloaded `.dmg` file.
4. Drag Ollama into your **Applications** folder.
5. Open Ollama from Launchpad or Spotlight.

### Linux

1. Open a terminal.
2. Run this command:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

3. When it finishes, Ollama is installed as a background service.

### What if curl is not installed?

Some older Linux systems do not have `curl`. You can install it first:

- Ubuntu or Debian: `sudo apt update && sudo apt install curl`
- Fedora: `sudo dnf install curl`
- Then run the Ollama install command above.

---

## Step 2: Verify Ollama is running

Open a terminal or command prompt and type:

```bash
ollama --version
```

You should see something like `ollama version is 0.5.x` (the exact number may be newer). If you see `command not found` or `'ollama' is not recognized`, restart your computer and try again. On Windows, you may need to close and reopen your terminal after installing.

Next, confirm Ollama is running in the background:

```bash
ollama list
```

You should see an empty list or a short table. No error means Ollama is working.

---

## Step 3: Run your first model

Now download and run a small model. For older hardware, we recommend starting with **llama3.2:1b**. It is tiny (about 1.3 gigabytes), fast on older processors, and good enough for everyday chatting, summarizing, and writing help.

In your terminal, run:

```bash
ollama run llama3.2:1b
```

The first time you run this, Ollama downloads the model. This may take several minutes depending on your internet speed. Once the download finishes, you will see a prompt like `>>>`. Type something and press Enter:

```
>>> Write a friendly email to my neighbor about borrowing their ladder.
```

Ollama will reply. Type `/bye` and press Enter to exit.

That is it. You are running a large language model on your own computer.

---

## Step 4: Adjust expectations for older hardware

Older hardware is slower than a modern gaming PC. Here is what to expect:

- **First token:** The first word of a reply may take 10 to 30 seconds on an older laptop. Later words come faster.
- **Speed:** You might see 1 to 3 words per second. That is slow compared to cloud chatbots, but it is usable for writing and thinking.
- **Model size:** Stick to small models (1 to 3 billion parameters) on 8 GB RAM machines. Larger models will swap to disk and feel painfully slow.
- **Multitasking:** Close your web browser tabs and other heavy apps while chatting. Every megabyte of RAM helps.

If a model feels too slow, try a smaller one. If you have 16 GB of RAM, you can try slightly bigger models.

---

## Troubleshooting

**`ollama` command not found after install:** Restart your computer. On Windows, open a new Command Prompt or PowerShell window.

**Download fails or times out:** Check your internet connection. Try again later. Ollama can resume downloads.

**Model fails to load or computer freezes:** Your model is too big for your available RAM. Close other programs and try `llama3.2:1b`, the smallest model Ollama offers.

**Ollama icon missing on Windows:** Ollama still runs in the background. Open Command Prompt and type `ollama list` to confirm.

---

## What is next

Once Ollama is installed and you have run one model successfully, you are ready to choose models that fit your hardware, chat privately, and use Ollama every day without subscriptions. Read the next guide in this series: **Choosing Models for Older Hardware**.

---

*Credit: Written for Asdale Dynamics, LLC beginner-friendly AI education. Plain English, step by step, never condescending.*
