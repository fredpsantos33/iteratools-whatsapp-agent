# 🤖 IteraTools WhatsApp Agent Template

A production-ready WhatsApp AI agent powered by [IteraTools](https://iteratools.com) — pay-per-use tools, no subscriptions.

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/iteratools-whatsapp?referralCode=iteratools)

## What it does

- 💬 **Answers questions** using web search
- 🖼️ **Generates images** from text prompts
- 🔊 **Sends voice messages** (TTS)
- 🔍 **Does research** — scrapes URLs, summarizes content
- 📊 **Analyzes sentiment** of any text
- All powered by IteraTools — you pay only for what you use (from $0.001/call)

## Cost

| Action | IteraTools Cost |
|--------|----------------|
| Web search | $0.002/call |
| Scrape URL | $0.001/call |
| Generate image | $0.01/call |
| TTS (voice) | $0.001/call |
| Sentiment | $0.0005/call |

A typical WhatsApp conversation costs **$0.003–0.02** — no $99/month subscription.

## Quick Start

### 1. Clone & install

```bash
git clone https://github.com/fredpsantos33/iteratools-whatsapp-agent
cd iteratools-whatsapp-agent
npm install
```

### 2. Configure

```bash
cp .env.example .env
```

Edit `.env`:
```
ITERATOOLS_API_KEY=your_key_from_iteratools.com
WHATSAPP_TOKEN=your_meta_cloud_api_token
WHATSAPP_PHONE_ID=your_phone_number_id
WHATSAPP_VERIFY_TOKEN=any_random_string
```

Get your IteraTools API key at [iteratools.com](https://iteratools.com) — $5 starter credit, no card required.

### 3. Run

```bash
npm start
```

Set your Meta Cloud API webhook to `https://your-domain.com/webhook`.

## Deploy to Railway (1-click)

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/template/iteratools-whatsapp?referralCode=iteratools)

Or deploy manually:
```bash
npm install -g @railway/cli
railway login
railway up
```

## How it works

```
WhatsApp Message → Webhook → Agent → IteraTools API → WhatsApp Reply
```

The agent uses a simple intent classifier to decide which IteraTools to use:
- "search X" / "find X" → web_search
- "image of X" / "generate X" → image_gen
- "say X" / "voice X" → tts
- "summarize X" → scrape + summarize
- Everything else → search + answer

## Example conversation

```
User: "search for news about AI agents"
Bot: 🔍 Here's what I found...

User: "generate an image of a robot reading a newspaper"
Bot: 🎨 [Image attached]

User: "say hello in Portuguese"
Bot: 🔊 [Voice message: "Olá!"]
```

## Customizing the agent

Edit `src/agent.js` to add your own tools or change behavior. The agent is intentionally simple — add LLM reasoning if you want smarter routing.

## Architecture

```
src/
  index.js        — Express server + webhook handler
  agent.js        — Intent classifier + tool router
  iteratools.js   — IteraTools API client
  whatsapp.js     — WhatsApp Cloud API client
  tools/
    search.js
    image.js
    tts.js
    scrape.js
.env.example
package.json
railway.json
```

## Links

- 🌐 [IteraTools](https://iteratools.com) — get your API key
- 📚 [IteraTools Docs](https://iteratools.com/llms.txt)
- 🤖 [IteraTools MCP](https://www.npmjs.com/package/@iteratools/mcp)
- 💬 Issues? Open a GitHub issue

## License

MIT — fork freely, build agents.
