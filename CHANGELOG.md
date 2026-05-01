# Changelog

## [1.3.0] - 2026-05-01
### Fixed
- Correctly selects the Claude Max/Pro org when account has multiple organizations (API org was being picked instead of subscription org)
- Uses `chrome.cookies` API to read HttpOnly `sessionKey` — eliminates all Cloudflare 403 and permission errors

### Changed
- Removed content script dependency — extension now works fully in background without needing an open claude.ai tab

## [1.2.0] - 2026-05-01
### Changed
- Switched to content script approach to bypass Cloudflare restrictions

## [1.1.0] - 2026-05-01
### Added
- Content script reads cookies from within claude.ai page context

## [1.0.0] - 2026-05-01
### Added
- Initial release
- Real-time usage badge on toolbar icon
- Popup showing session, weekly, Sonnet, Design usage
- Auto-refresh every 2 minutes
