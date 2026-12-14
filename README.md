# OmniChat

**A unified workspace for comparing AI models.**

OmniChat lets you submit one prompt to multiple AI providers and review their responses side by side. Bring your own API keys, choose the models you want to query, and compare different outputs from a single interface.

<p align="center">
  <a href="https://omnichatonline.netlify.app/"><strong>Launch OmniChat</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/va4bhav555/OmniChat/issues">Report an issue</a>
</p>

---

## Overview

Switching between AI platforms makes it difficult to compare answers consistently. OmniChat brings supported providers into one workspace, making it easier to evaluate responses, explore alternative approaches, and choose the output that best fits your task.

## Key features

- **Multi-model prompting** — send a prompt to multiple connected providers in one request.
- **Side-by-side responses** — review outputs in a unified comparison view.
- **Provider selection** — choose which connected models to include.
- **Configurable model IDs** — edit model identifiers to use other supported model variants.
- **Custom instructions** — provide shared context and guidance to models.
- **Response actions** — copy individual model responses.
- **Bring your own API keys** — connect provider accounts using your own credentials.
- **Responsive interface** — access the workspace across desktop and mobile screens.

## Supported AI providers

OmniChat supports integrations across the following providers and model families:

| Provider | Model / service |
| --- | --- |
| OpenAI | ChatGPT |
| Anthropic | Claude |
| Google | Gemini |
| xAI | Grok |
| DeepSeek | DeepSeek |
| Perplexity | Perplexity |
| Mistral AI | Mistral |
| Groq | Llama |
| Alibaba Cloud | Qwen |
| Moonshot AI | Kimi |
| Cohere | Command |
| Together AI | Together AI |
| OpenRouter | Multiple model providers |

Model identifiers can be edited in the API key settings to use newer models or other variants supported by the selected provider. OpenRouter offers access to models from multiple providers through a single API key.

## Getting started

1. Open [OmniChat](https://omnichatonline.netlify.app/).
2. Go to **Settings** and add an API key for a supported provider.
3. Select the providers or models you want to use.
4. Enter your prompt and submit it to compare responses.

### API access and billing

OmniChat follows a **Bring Your Own Key (BYOK)** model. You provide your own API credentials and use them to access the selected providers. API usage is subject to each provider's pricing, account limits, and terms.

## Run locally

### Requirements

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Installation

```bash
git clone https://github.com/va4bhav555/OmniChat.git
cd OmniChat
npm install
npm run dev
```

Vite will print the local development URL in your terminal.

### Production build

```bash
npm run build
npm run preview
```

## Privacy and security

- API keys are stored in browser local storage.
- Prompts and API requests are sent from your browser to the provider endpoints you select.
- OmniChat does not include paid AI access; you authenticate with your own provider credentials.
- Browser local storage is not encrypted. Do not save API keys on shared or untrusted devices.
- Each provider's privacy policy, terms of service, rate limits, and billing rules apply to your use of its API.

**Security note:** Never publish API keys, commit credentials, or share private tokens in issues or pull requests.

## Project structure

```text
OmniChat/
├── public/
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── providers.ts
│   └── style.css
├── omnichat-nologin.html
├── index.html
├── package.json
└── vite.config.ts
```

## Limitations

- Some providers require paid API access or impose usage quotas.
- Provider availability and browser-based API access may vary.
- AI-generated responses may be inaccurate; independently verify important information.

## Contributing

Contributions, bug reports, and feature suggestions are welcome. For substantial changes, please open an issue first to discuss the proposed approach.

## License

Distributed under the [MIT License](LICENSE).
