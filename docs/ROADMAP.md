# Product roadmap

This roadmap describes possible directions for OmniChat. Items are plans, not commitments or claims that the feature is already available.

## Current foundation

- [x] No-login, bring-your-own-key workflow
- [x] Parallel requests to selected providers
- [x] Per-provider API key and model configuration
- [x] Shared system instructions
- [x] Separate response cards with timing and copy controls
- [x] Responsive dark workspace

## Near-term experience

- [ ] Persist conversations locally with clear controls
- [ ] Search, rename, delete, and export conversations
- [ ] Save individual model answers to a library
- [ ] Render Markdown and fenced code safely
- [ ] Retry one failed provider without resending to every model
- [ ] Add request cancellation and clearer timeout states
- [ ] Improve keyboard navigation and screen-reader announcements

## Provider controls

- [ ] Provider-specific generation settings when supported
- [ ] Better model ID validation and provider error guidance
- [ ] More provider integrations
- [ ] Optional model presets for coding, writing, and research

## Production readiness

- [ ] Server-side API proxy
- [ ] Rate limiting and abuse prevention
- [ ] Secure secret handling and key rotation
- [ ] Privacy and data-retention controls
- [ ] Automated tests and CI build checks
- [ ] Optional accounts and encrypted cloud sync

## Product principles

1. **User control:** users choose which providers receive each prompt.
2. **Clarity:** show which models were queried and when a request fails.
3. **Privacy by design:** do not imply that browser storage is encrypted or that prompts never reach providers.
4. **Provider independence:** users bring their own accounts and pay providers directly.
5. **Useful simplicity:** keep the comparison workflow fast and uncluttered.
