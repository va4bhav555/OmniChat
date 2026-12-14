# OmniChat

**One prompt. Multiple AI models. Side-by-side answers.**

OmniChat is a multi-model AI workspace that lets you send a single prompt to several AI providers at once and compare their responses in one place. Bring your own API keys, choose the models you want to use, and see different perspectives without switching between tabs.

**Live website:** [omnichatonline.netlify.app](https://omnichatonline.netlify.app/)

## Overview

OmniChat is built for people who want to compare AI responses, explore different approaches, and choose the answer that works best for them.

### Features

- **Parallel responses** — send one prompt to multiple connected models simultaneously.
- **Side-by-side comparison** — view each model's response in its own panel.
- **Flexible model selection** — choose which connected providers answer each prompt.
- **Custom model IDs** — change the model identifier used for a provider.
- **Custom instructions** — give models shared context or response preferences.
- **Response utilities** — copy individual answers with one click.
- **Local-first API keys** — add your own provider keys; they are stored in your browser.
- **Responsive interface** — use the workspace on desktop or mobile.

## Supported models (13)

OmniChat supports the following AI models and providers:

| AI model / service | Provider |
| --- | --- |
| ChatGPT | OpenAI |
| Claude | Anthropic |
| Gemini | Google |
| Grok | xAI |
| DeepSeek | DeepSeek |
| Perplexity | Perplexity |
| Mistral | Mistral AI |
| Llama | Groq |
| Qwen | Alibaba Cloud |
| Kimi | Moonshot AI |
| Command | Cohere |
| Together AI | Together AI |
| OpenRouter | OpenRouter |

Model names are editable in the API keys form, so you can switch to newer models or other model variants supported by each provider. OpenRouter provides access to models from multiple providers through a single API key.


## Getting started

1. Open the [live website](https://omnichatonline.netlify.app/).
2. Open **Settings** and add an API key for at least one provider.
3. Select the models you want to compare.
4. Enter a prompt and select **Ask models**.

OmniChat uses a **bring-your-own-key (BYOK)** model. You connect directly with the AI providers using your own API keys. API usage is billed by each provider according to your account and plan.

### Run locally

You will need [Node.js](https://nodejs.org/) and npm.

```bash
git clone https://github.com/va4bhav555/OmniChat.git
cd OmniChat
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Privacy and security

- API keys are stored in your browser's local storage.
- Prompts are sent directly from your browser to the provider endpoints you select.
- OmniChat does not provide or bundle AI model access; you supply your own provider credentials.
- Browser local storage is not encrypted. Avoid saving API keys on shared or untrusted devices.
- Your use of each provider is subject to that provider's own terms, privacy policy, rate limits, and billing.

**Never share your API keys or commit them to the repository.**

## Repository structure

```text
OmniChat/
├── index.html              # Main application entry
├── src/
│   ├── App.tsx             # Main workspace interface
│   ├── main.tsx            # React entry point
│   ├── providers.ts        # Provider integrations
│   └── style.css           # Application styles
├── public/
│   └── favicon.svg
├── omnichat-nologin.html   # Standalone no-login edition
├── package.json
└── vite.config.ts
```

## Known limitations

- Provider API access may require a paid account or have usage limits.
- Some providers may restrict direct browser requests or require additional configuration.
- Responses can be inaccurate or incomplete. Verify important information independently.

## Contributing

Suggestions, bug reports, and improvements are welcome. Please open an issue before making major changes.

## License

This project is licensed under the [MIT License](LICENSE).
