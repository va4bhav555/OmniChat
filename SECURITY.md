# Security

## Current security model

OmniChat is currently a no-login, browser-only prototype. Provider API keys are stored in the browser's `localStorage` under `omnichat_api_keys_v1`. Provider requests are made directly from the browser to provider APIs.

**Local storage is not encrypted.** A person or malicious script with access to the browser profile or page context may be able to read stored keys. Do not use this prototype on a shared or untrusted device.

OmniChat does not currently provide a server-side key vault, account authentication, encrypted cloud sync, or a backend proxy.

## User guidance

- Use a trusted, updated browser and personal device.
- Do not share screenshots, recordings, or support logs that expose API keys.
- Configure usage limits and alerts in each provider dashboard.
- If a key may have been exposed, revoke it at the provider and create a replacement.
- Removing a key from the app clears the browser copy; it does not revoke the provider credential.
- Review the provider's own privacy, retention, and billing terms.

## Production deployment requirements

Before operating OmniChat as a public multi-user service, implement and review:

1. A server-side provider proxy so provider secrets are never shipped to the browser.
2. Authentication and authorization if user accounts are introduced.
3. Secure secret storage, encryption at rest, and key rotation.
4. Request validation, output-size limits, rate limiting, and abuse prevention.
5. CORS and origin controls appropriate to the deployment.
6. Privacy disclosures, retention rules, deletion workflows, and incident response.
7. Dependency scanning, security headers, logging that excludes secrets, and automated tests.

Do not put provider API keys in Vite environment variables intended for client-side use. Variables prefixed for client exposure are bundled into the frontend and are not secret.

## Reporting a vulnerability

Please do not publish live API keys, personal data, or exploit details in a public issue. Contact the repository maintainer through GitHub's private vulnerability reporting feature if it is enabled for this repository. If it is not enabled, contact the maintainer privately before disclosing details publicly.

This document describes the current prototype and is not a security certification.
