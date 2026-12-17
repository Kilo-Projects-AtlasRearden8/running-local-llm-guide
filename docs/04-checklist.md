# Local LLM Setup Checklist

**Print this page and check off each step as you go.**
Written for beginners by Asdale Dynamics, LLC. Designed for older hardware (8–16 GB RAM, no dedicated GPU). No subscriptions.

---

## Before you start

You will need:
- An older laptop or desktop (Windows, macOS, or Linux)
- At least 8 GB of RAM recommended (4 GB works but is slow)
- An internet connection for the initial download only
- About 10–15 GB of free disk space
- About 30–60 minutes

□ I have checked how much RAM my computer has  
□ I have at least 8 GB of free disk space  
□ I am connected to the internet  

---

## Part 1: Install Ollama

□ Go to ollama.com in your web browser  
□ Click Download Ollama and choose your operating system  
□ Windows: Open OllamaSetup.exe and follow the prompts  
□ macOS: Drag Ollama into your Applications folder  
□ Linux: Run `curl -fsSL https://ollama.com/install.sh | sh` in a terminal  
□ Restart your computer  

---

## Part 2: Verify Ollama

□ Open a terminal or command prompt  
□ Type `ollama --version` and press Enter  
□ You see a version number (not an error)  
□ Type `ollama list` and press Enter  
□ You see a list or empty table (not an error)  

---

## Part 3: Download your first model

□ Type `ollama run llama3.2:1b` and press Enter  
□ Wait for the download to finish (may take several minutes)  
□ You see the `>>>` prompt  
□ Type a short message and press Enter  
□ Ollama replies  
□ Type `/bye` and press Enter to exit  

---

## Part 4: Try a second model (optional)

□ Type `ollama run llama3.2:3b`  
□ Wait for download and reply  
□ Compare speed and quality with the 1b model  
□ Type `/bye` to exit  
□ Remove models you do not need: `ollama run llama3.2:3b` → `/bye`, then `ollama rm llama3.2:3b`  

---

## Part 5: Make it a habit

□ Close browser tabs and heavy apps before chatting (frees RAM)  
□ Choose a regular time to use your local assistant  
□ Save important chats by copying them into a text file  
□ Disconnect from the internet and confirm Ollama still works (offline test)  
□ Keep this checklist printed near your computer  

---

## Troubleshooting quick reference

| Problem | Fix |
|---------|-----|
| `ollama` not found | Restart computer, open a new terminal |
| Download fails | Check internet, try again |
| Computer feels frozen | Model too big; switch to `llama3.2:1b`, close other apps |
| Chat is slow | Normal on older hardware; try smaller model or fewer open apps |

---

## Quick commands to keep handy

```bash
ollama --version          Check Ollama is installed
ollama list               See installed models
ollama run llama3.2:1b    Run the small, fast model
ollama run llama3.2:3b    Run the medium model
ollama rm llama3.2:3b     Remove a model to free space
/bye                      Exit a chat
```

---

## Notes

Write your model notes here:

__________________________________________________

__________________________________________________

__________________________________________________

---

*Credit: Written for Asdale Dynamics, LLC beginner-friendly AI education. Plain English, step by step, never condescending.*
