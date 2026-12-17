# Chatting Privately Without Subscriptions

**How to use Ollama for everyday conversations on older hardware, completely offline and private.**
Written for beginners by Asdale Dynamics, LLC. No monthly fees, no accounts, no cloud.

---

## Why local chat is private

When you use a cloud chatbot, your messages travel to a company's servers. They may be stored, reviewed by humans, or used to train future models. You usually need an account and a credit card.

When you use Ollama on your own computer, the model runs locally. Your messages never leave your machine. No account is required. No internet connection is needed after you download a model. Nothing is sold, scanned, or stored by anyone else.

This guide shows you how to chat privately, save conversations, and use Ollama without ever paying a subscription.

---

## Starting a chat

Open a terminal or command prompt and run:

```bash
ollama run llama3.2:1b
```

Wait for the `>>>` prompt. Type your message and press Enter:

```
>>> Help me write a thank-you note to my child's teacher.
```

Ollama replies word by word. When you are done, type:

```
/bye
```

This exits the chat. The model unloads from memory. Nothing you typed is saved anywhere unless you choose to save it yourself (see "Saving conversations" below).

### A simple first conversation

Here is what a real session might look like on an older laptop:

```
>>> Can you suggest three easy dinners for a busy weeknight?
1. Stir-fry with frozen vegetables and rice
2. Pasta with jarred sauce and canned beans
3. Quesadillas with cheese and whatever protein you have

>>> Make option 2 kid-friendly
Try pasta with marinara sauce, hidden blended carrots, and mild cheddar. Most kids eat it without complaint.
>>> /bye
```

The whole exchange stayed on your computer.

---

## Chatting without the terminal (web interface)

If you do not like the terminal, you can use a simple web interface that runs on your computer. Ollama itself does not include a fancy website, but you can run a free, open-source web UI locally.

**Option A: Ollama WebUI (community project)**

1. Make sure Ollama is running (`ollama serve` in one terminal).
2. In another terminal, run the web UI. One beginner-friendly way uses Docker, but if Docker is too much, try a simpler single-file option below.
3. Open `http://localhost:3000` in your browser.

**Option B: Simple local HTML chat (no install)**

This guide includes a minimal static HTML chat page in `site/chat.html` that connects to Ollama running on your computer. Open it in your browser while Ollama is running and type messages directly in the browser. Nothing is sent to the internet; the page talks only to Ollama on your machine.

If you are not comfortable installing extra software, stick with `ollama run` in the terminal. It works, it is private, and it requires nothing else.

---

## Working fully offline

Once a model is downloaded, Ollama does not need the internet.

1. Download your model while online:

   ```bash
   ollama run llama3.2:1b
   ```

2. Disconnect your computer from Wi-Fi or unplug the Ethernet cable.
3. Run the model again:

   ```bash
   ollama run llama3.2:1b
   ```

It works exactly the same. You can take an older laptop to a cabin, a library, or anywhere without internet and still use a local AI assistant.

---

## Saving conversations yourself

Because Ollama is private by design, it does not automatically save your chat history to a company cloud. That is a feature, not a bug. But it means you should save anything important yourself.

### Copy and paste

After a chat, scroll back in your terminal, select the text you want to keep, copy it, and paste it into a text file, email, or document.

### Save to a file from the terminal

On macOS or Linux, you can save a chat session to a file:

```bash
ollama run llama3.2:1b < my-question.txt > my-answer.txt
```

Or, after a session, manually copy the output into a file.

On Windows, open Notepad, paste your chat, and save it as `chat-notes.txt`.

### Print it

This entire manual series is designed to be printable. Print your checklist, your model notes, and any important conversations so you have them on paper if your computer is offline.

---

## Avoiding subscriptions forever

Cloud AI services charge monthly because they run models on expensive servers and pay for electricity and staff. When you run Ollama on your own computer, you use your own electricity and your own hardware. There is no company in the middle, so there is no bill.

Here is the cost comparison:

| | Cloud chatbot | Ollama on your computer |
|---|---|---|
| Monthly fee | Often $15–$30 | $0 |
| Account required | Yes | No |
| Credit card required | Usually | No |
| Internet required | Yes | Only to download the model |
| Private | No | Yes |
| Works offline | No | Yes |

If you already own the computer, local AI costs nothing extra.

---

## What not to share, even locally

Local AI is private, but it is not magic safety. Follow basic sense:

- Do not type passwords, Social Security numbers, or credit card numbers into any AI, local or cloud.
- Do not paste patients' real names or medical details if you work in healthcare. Use fictional examples instead.
- Remember that anything you type stays on your computer. If someone else uses your computer, they can read it unless you password-protect your user account.

Ollama is an educational and productivity tool, not a secure vault.

---

## Healthcare workers: education only

If you are a nurse, caregiver, or healthcare worker, local AI can help with drafting patient education materials, organizing shift notes, or preparing study guides. It must never be used to make medical decisions, diagnose conditions, or replace professional judgment. Always review anything an AI writes before sharing it with a patient or colleague.

---

## Common questions

**Do I need to create an account?** No. Ollama requires no registration.

**Does Ollama sell my data?** No. Your conversations stay on your computer. Ollama does not see them.

**Can I use it without internet after setup?** Yes. Download models once, then work offline forever.

**What if I uninstall Ollama?** Your downloaded models and chats are removed with the app unless you saved copies yourself. Back up any important chats first.

**Is it really free?** Yes. Ollama and the models recommended in this guide are free to download and use.

---

## What is next

You can install Ollama, choose a model, and chat privately. To make setup foolproof, the next guide is a **Printable Setup Checklist** you can follow step by step and check off on paper.

---

*Credit: Written for Asdale Dynamics, LLC beginner-friendly AI education. Plain English, step by step, never condescending.*
