# Claude Usage Tracker

A Chrome extension that shows your **Claude.ai Max/Pro usage limits** in real-time directly in your browser toolbar — no more switching tabs to check `/settings/usage`.

![Extension popup showing session and weekly usage bars](.github/screenshot.png)

## Features

- **Live badge** on toolbar icon showing current max utilization % (green → yellow → red)
- **Session usage** (5-hour window) with reset countdown
- **Weekly usage** — All models, Sonnet, Claude Design
- **Auto-refresh** every 2 minutes in the background
- **Manual refresh** button in the popup
- Works with **Claude Max 5x, Max 20x, Pro** plans

## Installation

### From Chrome Web Store
*(Coming soon)*

### Manual (Developer Mode)
1. Download the latest ZIP from [Releases](https://github.com/umidjon-2231/claude-usage-tracker/releases)
2. Extract the ZIP
3. Open `chrome://extensions/`
4. Enable **Developer mode** (top right toggle)
5. Click **Load unpacked** → select the extracted folder
6. Make sure you're logged in to [claude.ai](https://claude.ai)

## How It Works

The extension reads your `sessionKey` cookie from claude.ai using the Chrome `cookies` API (which can access HttpOnly cookies securely within the browser). It then calls the internal `claude.ai/api/organizations/{id}/usage` endpoint — the same one the Settings page uses — and displays the response.

**No data leaves your browser.** No external servers. No analytics.

## Permissions

| Permission | Reason |
|------------|--------|
| `cookies` | Read `sessionKey` cookie to authenticate API requests to claude.ai |
| `storage` | Cache usage data and org ID locally |
| `alarms` | Refresh usage data every 2 minutes in the background |

## Privacy

See [PRIVACY_POLICY.md](PRIVACY_POLICY.md)

## License

MIT — see [LICENSE](LICENSE)

## Disclaimer

This extension uses an unofficial internal API endpoint. It is not affiliated with or endorsed by Anthropic. Use at your own risk.
