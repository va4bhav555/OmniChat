<!-- Project header -->
<div align="center">

# OmniChat

### One prompt. Multiple models. Better perspective.

A unified workspace to query multiple AI providers in parallel and compare their responses side by side.

[![Live app](https://img.shields.io/badge/Launch-OmniChat-d8f36a?style=for-the-badge&logo=googlechrome&logoColor=111111)](https://omnichatonline.netlify.app/)
[![Support](https://img.shields.io/badge/Support-the%20project-8b5cf6?style=for-the-badge&logo=githubsponsors&logoColor=white)](https://va4bhav555.github.io/vaibhav-support/)

[Features](#features) · [Providers](#supported-providers) · [Getting started](#getting-started) · [Contributing](#contributing) · [Support](#support-omnichat)

</div>

---

## What is OmniChat?

OmniChat brings multiple AI services into one interface. Submit a prompt once, choose the providers you want to query, and compare their responses without switching between separate platforms.

It follows a **Bring Your Own Key (BYOK)** model: connect your own provider API keys and use them directly from your browser.

## Features

| Feature | Description |
| --- | --- |
| Parallel prompting | Send one prompt to multiple connected providers. |
| Response comparison | Review model outputs side by side. |
| Provider selection | Choose which connected models answer each prompt. |
| Custom model IDs | Edit model identifiers to use other supported model variants. |
| Custom instructions | Give models shared context and response guidance. |
| Quick actions | Copy individual responses with one click. |
| Local key storage | Keep API credentials in your browser's local storage. |
| Responsive UI | Use the workspace on desktop and mobile. |

## Supported providers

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

Model identifiers can be edited in the API key settings. This lets you switch to newer models or other variants supported by a provider. OpenRouter offers access to models from multiple providers through one API key.

## Getting started

1. Open the **[OmniChat web app](https://omnichatonline.netlify.app/)**.
2. Open **Settings** and add an API key for a supported provider.
3. Select the providers you want to compare.
4. Enter a prompt and choose **Ask models**.

### Run locally

**Requirements:** [Node.js](https://nodejs.org/) (LTS recommended) and npm.

```bash
git clone https://github.com/va4bhav555/OmniChat.git
cd OmniChat
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Privacy, keys and billing

- API keys are stored in browser local storage.
- Prompts are sent from your browser to the provider endpoints you select.
- OmniChat does not bundle paid AI access; you provide your own API credentials.
- Browser local storage is not encrypted. Avoid saving keys on shared or untrusted devices.
- Each provider's pricing, privacy policy, terms, and rate limits apply to your API usage.

> **Security:** Never publish API keys, commit credentials, or share private tokens in issues or pull requests.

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

## Contributing

Ideas, bug reports, documentation improvements, and code contributions are welcome.

- [Report a bug](https://github.com/va4bhav555/OmniChat/issues/new?template=bug_report.yml)
- [Suggest a feature](https://github.com/va4bhav555/OmniChat/issues/new?template=feature_request.yml)
- [Browse open issues](https://github.com/va4bhav555/OmniChat/issues)

For substantial changes, open an issue first so the proposed approach can be discussed. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

## Support OmniChat

OmniChat is an independent project. If you find it useful and would like to help support its development, you can contribute through the dedicated support page.

<div align="center">

[![Support development](https://img.shields.io/badge/♥%20Support%20development-Visit%20support%20page-8b5cf6?style=for-the-badge)](https://va4bhav555.github.io/vaibhav-support/)

*Your support helps with hosting, development tools, and future experiments. Thank you.*

</div>

## License

Released under the [MIT License](LICENSE).

---

<div align="center">
  <sub>Built with curiosity by <a href="https://github.com/va4bhav555">Vaibhav</a>.</sub>
  <br />
  <a href="https://omnichatonline.netlify.app/">Open OmniChat</a> · <a href="https://va4bhav555.github.io/vaibhav-support/">Support the project</a>
</div>
