<div align="center">

# OmniChat

### One prompt. Many perspectives.

**A focused workspace for comparing responses from multiple AI models — side by side, in one place.**

[![Live preview](https://img.shields.io/badge/Live%20preview-Open%20OmniChat-9bad55?style=for-the-badge)](https://scintillating-rabanadas-022aab.netlify.app/)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)

[Features](#-what-is-omnichat) · [Providers](#-supported-providers) · [Quick start](#-get-started) · [Privacy](#-privacy--security) · [Roadmap](#-roadmap)

</div>

---

> **Live preview:** [scintillating-rabanadas-022aab.netlify.app](https://scintillating-rabanadas-022aab.netlify.app/)  
> This is a temporary preview address. The permanent branded domain will be added later.

## ✦ What is OmniChat?

OmniChat is a multi-model AI workspace built around a simple idea: instead of opening several AI websites and asking the same question repeatedly, send one prompt to multiple providers and compare their answers in a single interface.

Bring your own API keys, choose the models you want to use, and ask them together. Each model responds independently, so you can compare reasoning, writing styles, suggestions, and results without switching tabs.

**OmniChat does not require an account or login at this stage.** You connect providers with your own API keys.

## ◈ Why use it?

- **Compare, don't guess.** See different model responses together and decide which answer is most useful.
- **Your choice of models.** Connect only the providers you want and select which ones should receive a prompt.
- **One consistent prompt.** Give selected models the same question and system instructions.
- **Independent results.** A failure from one provider does not prevent the other selected providers from responding.
- **A focused workspace.** A minimal dark interface keeps the prompt and answers at the centre.
- **Bring your own keys.** You use your own provider accounts and remain responsible for their usage and billing.

## ✧ Features

| Feature | Details |
| --- | --- |
| Parallel prompting | Send one prompt to multiple selected providers |
| Provider connections | Add and manage API keys in the connections panel |
| Model IDs | Use the default model or enter a model ID supported by your provider |
| System instructions | Set shared instructions that accompany your prompt |
| Response comparison | View each model's answer in its own response card |
| Response timing | See how long each successful request took |
| Copy answers | Copy an individual model response |
| Responsive layout | Workspace adapts to desktop, tablet, and mobile screens |
| No account required | No OmniChat sign-up or login flow in the current version |

## ◎ Supported providers

The current React application includes connection support for:

| Provider | Default model in the app |
| --- | --- |
| OpenAI | `gpt-4o-mini` |
| Anthropic | `claude-3-5-haiku-latest` |
| Google Gemini | `gemini-2.0-flash` |
| Groq | `llama-3.3-70b-versatile` |
| OpenRouter | `openai/gpt-4o-mini` |
| DeepSeek | `deepseek-chat` |
| Mistral | `mistral-small-latest` |

Provider APIs, model availability, model names, access policies, and pricing can change. The default model IDs are starting values, not a promise that a model is available to every account. You can change the model ID in the connections panel.

### Provider accounts and API keys

Create API keys directly with the provider. OmniChat does not issue, sell, or bundle API access.

- [OpenAI API keys](https://platform.openai.com/api-keys)
- [Anthropic Console](https://console.anthropic.com/)
- [Google AI Studio](https://aistudio.google.com/apikey)
- [Groq Console](https://console.groq.com/keys)
- [OpenRouter](https://openrouter.ai/keys)
- [DeepSeek Platform](https://platform.deepseek.com/api_keys)
- [Mistral Console](https://console.mistral.ai/)

## ⌘ Get started

### Requirements

- Node.js 20 or newer recommended
- npm (included with Node.js)
- API key for at least one supported provider

### 1. Clone the repository

```bash
git clone https://github.com/va4bhav555/OmniChat.git
cd OmniChat
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal (usually `http://localhost:5173`).

### 4. Connect an AI provider

1. Open **Settings** or **Manage keys**.
2. Choose a provider and paste its API key.
3. Keep or edit the model ID.
4. Close the panel and select the connected provider chips you want to query.
5. Enter a prompt and choose **Ask models**.

You can connect more than one provider. Each provider may charge separately for API usage.

### Production build

```bash
npm run build
npm run preview
```

The production-ready static files are generated in `dist/`.

## ⌘ How the application works

1. You enter a prompt and choose one or more connected providers.
2. OmniChat creates a request for each selected provider.
3. Requests are sent concurrently from the browser.
4. Each response is displayed in its own card, with an elapsed time or an error message.
5. You can copy an individual response and compare the results.

The current React app is a browser-based frontend. It does not include an OmniChat backend, account system, cloud chat sync, or server-side key vault.

## ◈ Privacy & security

OmniChat is currently designed as a **no-login, bring-your-own-key prototype**.

- API keys are stored in your browser's `localStorage`.
- Requests are sent from your browser directly to the selected AI provider.
- OmniChat does not currently operate a server that receives or stores your API keys.
- Browser local storage is **not encrypted**. Other people or software with access to your browser profile may be able to read it.
- Clearing browser site data can remove locally stored settings and keys.
- Provider requests are subject to the provider's own privacy policy, retention rules, and terms.
- API usage is billed by the provider account associated with the key.

**Safety recommendations**

- Use OmniChat only on a trusted, personal device.
- Never paste API keys into public screenshots, issue reports, or shared computers.
- Revoke a key from the provider dashboard if you think it has been exposed.
- Set provider spending limits or usage alerts where available.
- Do not commit real API keys to this repository or put them in frontend environment variables. Anything bundled into a browser application can be inspected by users.

### Before a public production launch

A public multi-user service should not expose provider secrets in browser storage. A production architecture should introduce a backend/API proxy, authenticated sessions if accounts are added, server-side secret management, request validation, rate limiting, abuse protection, and clear data-retention controls.

See [SECURITY.md](SECURITY.md) for the current security model and deployment considerations.

## ◈ Repository structure

```text
OmniChat/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.tsx          # Main workspace and interface
│   ├── main.tsx         # React application entry point
│   ├── providers.ts     # Provider definitions and API request logic
│   └── style.css        # Application design system and responsive styles
├── docs/
│   └── ROADMAP.md       # Product direction and planned improvements
├── omnichat-nologin.html # Standalone no-login prototype
├── index.html           # Vite application HTML entry
├── package.json
├── SECURITY.md
├── CONTRIBUTING.md
└── README.md
```

The standalone `omnichat-nologin.html` file is an earlier single-file prototype. The main application served by Vite is the React app under `src/`.

## ◈ Tech stack

- **React 18** — component-based user interface
- **TypeScript** — typed application code
- **Vite 6** — local development and production bundling
- **Lucide React** — interface icons
- **CSS** — custom responsive visual system

The project intentionally keeps its current frontend stack lightweight.

## ◈ Configuration

The app stores provider keys and model IDs in browser local storage. No API key is required to install or run the interface; at least one valid provider key is required to receive a model response.

| Storage key | Purpose |
| --- | --- |
| `omnichat_api_keys_v1` | Provider API keys |
| `omnichat_models_v1` | Custom model IDs |

Do not use a shared browser profile for personal API keys. Removing a key in OmniChat clears the local copy; it does not revoke the key at the provider. Revoke exposed keys in the provider dashboard.

## ◈ Known limitations

- There is no user login, account, or cloud synchronization.
- API keys are stored locally and are not encrypted by the app.
- Provider browser access and CORS policies may prevent some direct requests.
- Provider APIs may change, and default model IDs may become unavailable.
- Usage costs and rate limits are controlled by each provider.
- Chat history is currently held in the active app session and is not a cloud-synced account feature.
- The current UI displays provider response text; advanced rich rendering and tool-use workflows are not implemented yet.

## ◈ Roadmap

OmniChat is evolving. The following are product ideas, not promises or completed features.

- [ ] Improve response formatting for code, markdown, and long answers
- [ ] Conversation history with reliable local persistence
- [ ] Save, rename, search, and export conversations
- [ ] Per-provider controls for temperature and token limits where supported
- [ ] Retry individual provider responses
- [ ] Backend proxy for safer public deployment
- [ ] Optional accounts and encrypted cloud sync
- [ ] More providers and model discovery
- [ ] Shareable comparison views with deliberate privacy controls
- [ ] Accessibility, keyboard navigation, and automated tests

See [docs/ROADMAP.md](docs/ROADMAP.md) for more detail.

## ◈ Contributing

Ideas, bug reports, and improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

For security concerns, do not open a public issue containing a secret or a live API key. Follow the private-reporting guidance in [SECURITY.md](SECURITY.md).

## ◈ License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">

**OmniChat** · Built for curious minds who like a second opinion.

<sub>Independent project. Not affiliated with or endorsed by OpenAI, Anthropic, Google, xAI, Meta, DeepSeek, Mistral, or any other AI provider.</sub>

</div>
