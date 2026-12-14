# OmniChat

Ask once, get answers from every AI. OmniChat sends your question to all the models you connect and shows the answers side by side.

**Live website:** [https://omnichatonline.netlify.app/](https://omnichatonline.netlify.app/)

## What it does

- Sends one prompt to every connected model at once and shows each answer in its own card
- Toggle chips above the message box choose which models answer
- Chat history with search, rename, delete and Markdown export
- Library for answers you save from any model
- Custom instructions sent to every model, plus light and dark themes
- Optional account login to sync chats and your library across devices

## Supported models (13)

ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google), Grok (xAI), DeepSeek, Perplexity, Mistral, Llama (via Groq), Qwen (Alibaba Cloud), Kimi (Moonshot AI), Command (Cohere), Together AI, and OpenRouter (one key for hundreds of models).

Model names are editable in the keys form, so you can switch to newer ones.

## Quick start

1. Open `omnichat.html` in a normal browser tab.
2. Click **Connect models** and paste an API key for any provider.
3. Ask a question. Every connected model answers.

OmniChat is bring-your-own-key. Providers give you an API key instead of a "Sign in with ChatGPT" button. Keys are stored in your browser and sent only to the provider you chose.

Free keys are available from Gemini (Google AI Studio), Groq, OpenRouter, Mistral and Cohere (trial key). Free limits change, so check each provider.

## Files

- `omnichat.html`: the app, with optional login and sync
- `omnichat-nologin.html`: the same app with no accounts at all
- `chorus-setup.sql`: creates the Supabase table for accounts (the table is called `chorus_data` for historical reasons)

## Optional: accounts with Supabase

1. Create a free project at supabase.com.
2. Run `chorus-setup.sql` in the SQL Editor. Run it again after updates.
3. Paste your Project URL and publishable key into `CLOUD` at the top of `omnichat.html`.

Only chats, the library and custom instructions sync. API keys never leave the device. Never put a Supabase secret key in this file.

## Privacy

Everything is stored in your browser unless you log in. Your prompts go directly from your browser to the model providers you connected.

## Known limits

Some providers block calls made straight from a browser. If a card shows a network error, that provider needs a small backend proxy.
