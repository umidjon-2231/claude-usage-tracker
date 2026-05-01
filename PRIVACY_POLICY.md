# Privacy Policy — Claude Usage Tracker

*Last updated: May 1, 2026*

## Summary

Claude Usage Tracker does **not** collect, store, or transmit any personal data to external servers.

## Data Access

The extension accesses the following data **locally within your browser only**:

- **`sessionKey` cookie** — read from claude.ai to authenticate API requests. Never transmitted outside your browser.
- **`anthropic-device-id` cookie** — used as a required header when calling the claude.ai usage API.
- **Usage data** — fetched from `claude.ai/api/organizations/{id}/usage` and stored temporarily in your browser's local storage for display purposes only.

## Data Storage

All data is stored locally using Chrome's `storage.local` API:
- Cached usage statistics (refreshed every 2 minutes)
- Your organization ID (to avoid re-fetching on every request)
- Last fetch timestamp and any error messages

This data never leaves your device.

## Data Sharing

We do not share, sell, rent, or trade any information with third parties.

## Third-Party Services

The extension communicates exclusively with `claude.ai` — the same service you are already logged into. No other external services are contacted.

## Changes

If this policy changes, the updated version will be posted in this repository.

## Contact

Open an issue at https://github.com/umidjon-2231/claude-usage-tracker/issues
