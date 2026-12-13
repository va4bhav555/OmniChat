# Contributing

Thanks for taking an interest in OmniChat.

## Before you start

- Check existing issues and pull requests to avoid duplicate work.
- For a significant change, open an issue first to discuss the intended behaviour.
- Keep changes focused and avoid adding dependencies without a clear reason.
- Never commit real API keys, tokens, personal data, or provider credentials.

## Local development

```bash
git clone https://github.com/va4bhav555/OmniChat.git
cd OmniChat
npm install
npm run dev
```

Before submitting a change, run:

```bash
npm run build
```

## Pull request guidelines

A good pull request should:

1. Explain the problem and the proposed solution.
2. Include clear steps to test the change.
3. Mention any provider-specific behaviour or limitations.
4. Update the README or documentation when user-facing behaviour changes.
5. Keep the interface responsive and usable with keyboard navigation.
6. Avoid claiming that a provider or model works unless it has been tested with a valid account.

## Code and design conventions

- Use TypeScript types for application data and provider identifiers.
- Keep provider request logic in `src/providers.ts`.
- Keep application composition and interaction in `src/App.tsx`.
- Keep shared visual styling in `src/style.css`.
- Prefer accessible labels, visible focus states, and reduced-motion support.
- Treat provider responses as untrusted text; do not inject raw model output as HTML.

## Security issues

Do not open a public issue containing credentials or a working exploit. Follow the private reporting guidance in [SECURITY.md](SECURITY.md).
