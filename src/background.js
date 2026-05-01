// background.js — uses chrome.cookies to read sessionKey (HttpOnly safe)

async function getCookie(name) {
  return new Promise(resolve =>
    chrome.cookies.get({ url: 'https://claude.ai', name }, c => resolve(c?.value || null))
  );
}

async function claudeFetch(path) {
  const [sessionKey, deviceId, anonId, lastOrg] = await Promise.all([
    getCookie('sessionKey'),
    getCookie('anthropic-device-id'),
    getCookie('ajs_anonymous_id'),
    getCookie('lastActiveOrg'),
  ]);

  if (!sessionKey) throw new Error('Not logged in to claude.ai');

  const cookieParts = [`sessionKey=${sessionKey}`];
  if (deviceId) cookieParts.push(`anthropic-device-id=${deviceId}`);
  if (anonId)   cookieParts.push(`ajs_anonymous_id=${anonId}`);
  if (lastOrg)  cookieParts.push(`lastActiveOrg=${lastOrg}`);

  const res = await fetch(`https://claude.ai${path}`, {
    method: 'GET',
    headers: {
      'cookie': cookieParts.join('; '),
      'anthropic-client-platform': 'web_claude_ai',
      'anthropic-client-version': '1.0.0',
      'anthropic-device-id': deviceId || '',
      'anthropic-anonymous-id': anonId || '',
      'accept': 'application/json',
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36',
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.error?.message || `HTTP ${res.status}`);
  }
  return res.json();
}

async function fetchUsage() {
  try {
    // Step 1: get org ID (use cached if available)
    let { orgId } = await chrome.storage.local.get('orgId');
    if (!orgId) {
      const orgs = await claudeFetch('/api/organizations');
      // Pick the org with claude_max/chat capability, not just [0]
      orgId = (orgs.find(o => o.capabilities?.includes("chat") || o.capabilities?.includes("claude_max")) || orgs[0])?.uuid;
      if (!orgId) throw new Error('No organization found');
      await chrome.storage.local.set({ orgId });
    }

    // Step 2: fetch usage
    const data = await claudeFetch(`/api/organizations/${orgId}/usage`);
    await chrome.storage.local.set({ usage: data, lastFetch: Date.now(), lastError: null });
    await updateBadge(data);
    return data;
  } catch (e) {
    // Clear cached orgId on auth errors so we retry fresh
    if (e.message.includes('authorization') || e.message.includes('401') || e.message.includes('403')) {
      await chrome.storage.local.remove('orgId');
    }
    await chrome.storage.local.set({ lastError: e.message, lastFetch: Date.now() });
    await setBadge('!', '#ef4444');
    return null;
  }
}

async function setBadge(text, color) {
  chrome.action.setBadgeText({ text });
  chrome.action.setBadgeBackgroundColor({ color });
}

async function updateBadge(data) {
  const sessionPct = data?.five_hour?.utilization ?? 0;
  const weeklyPct  = data?.seven_day?.utilization ?? 0;
  const max = Math.max(sessionPct, weeklyPct);
  const color = max >= 80 ? '#ef4444' : max >= 50 ? '#f59e0b' : '#22c55e';
  await setBadge(`${Math.round(max)}%`, color);
}

chrome.runtime.onInstalled.addListener(async () => {
  await fetchUsage();
  chrome.alarms.create('refresh', { periodInMinutes: 2 });
});

chrome.alarms.onAlarm.addListener(async ({ name }) => {
  if (name === 'refresh') await fetchUsage();
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'REFRESH') {
    fetchUsage().then(data => sendResponse({ ok: true, data }));
    return true;
  }
});
