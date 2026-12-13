# OmniChat

**All your favourite AI models. One prompt. Multiple perspectives.**

OmniChat is a multi-provider AI chat workspace. Add your own API keys, choose multiple models, send one prompt, and compare their answers side by side.

> **Temporary live preview:** [scintillating-rabanadas-022aab.netlify.app](https://scintillating-rabanadas-022aab.netlify.app/)  
> This is the temporary launch URL while a permanent branded domain is being arranged. The URL may change.

## Features
- Multi-model responses in parallel
- OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, DeepSeek and Mistral
- Per-provider API key settings (stored only in this browser)
- Model selection, response timing, copy answers, and error isolation
- Responsive dark interface

## Run locally
```bash
npm install
npm run dev
```

## API keys and privacy
OmniChat is a browser-only starter. API keys are stored in the browser's localStorage and requests go directly from your browser to each provider. Keys are not sent to an OmniChat server. Anyone with access to this browser profile can inspect stored keys, so use this on a trusted device. For a public deployment, move provider calls behind a server-side proxy and use proper authentication, rate limits, and encrypted secret storage.

Provider availability, CORS behavior, model names, and API pricing can change. You are responsible for your provider accounts and usage charges.

## Build
```bash
npm run build
npm run preview
```

## License
MIT
