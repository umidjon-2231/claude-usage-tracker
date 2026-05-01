// content.js — runs inside claude.ai page context, bypasses Cloudflare

async function fetchOrgs() {
  const res = await fetch('/api/organizations', { credentials: 'include' });
  if (!res.ok) throw new Error(`orgs ${res.status}`);
  const orgs = await res.json();
  const orgId = orgs?.[0]?.uuid;
  if (!orgId) throw new Error('no org found');
  return orgId;
}

async function fetchUsageForOrg(orgId) {
  const res = await fetch(`/api/organizations/${orgId}/usage`, {
    credentials: 'include',
    headers: { 'anthropic-client-platform': 'web_claude_ai' },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.error?.message || `usage ${res.status}`);
  }
  return res.json();
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'PING') { sendResponse({ ok: true }); return; }
  if (msg.type !== 'FETCH_USAGE') return;

  (async () => {
    try {
      // Always re-fetch orgId fresh (ignore cached — avoids stale org errors)
      const orgId = await fetchOrgs();
      const data = await fetchUsageForOrg(orgId);
      sendResponse({ orgId, data });
    } catch (e) {
      sendResponse({ error: e.message });
    }
  })();

  return true;
});
