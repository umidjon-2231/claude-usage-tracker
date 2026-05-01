// popup.js

// Lucide SVG icons (ISC license) — inlined as strings, rendered at 14px
const ICONS = {
  zap:        `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,
  barChart:   `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21v-6"/><path d="M12 21V3"/><path d="M19 21V9"/></svg>`,
  bot:        `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>`,
  brain:      `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/></svg>`,
  pencilRuler:`<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"/><path d="m8 6 2-2"/><path d="m18 16 2-2"/><path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"/><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>`,
  clock:      `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  refresh:    `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  externalLink:`<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
};

const LABELS = {
  five_hour:        { name: 'Current session',    icon: ICONS.zap,         resetLabel: 'Resets' },
  seven_day:        { name: 'Weekly (All models)', icon: ICONS.barChart,    resetLabel: 'Resets' },
  seven_day_sonnet: { name: 'Sonnet weekly',       icon: ICONS.bot,         resetLabel: 'Resets' },
  seven_day_opus:   { name: 'Opus weekly',         icon: ICONS.brain,       resetLabel: 'Resets' },
  seven_day_omelette:{ name: 'Claude Design',      icon: ICONS.pencilRuler, resetLabel: 'Resets' },
};

function formatResetTime(isoString) {
  if (!isoString) return null;
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = date - now;
  if (diffMs <= 0) return 'soon';
  const diffH = Math.floor(diffMs / 3600000);
  const diffM = Math.floor((diffMs % 3600000) / 60000);
  if (diffH > 48) return date.toLocaleDateString(undefined, { weekday: 'short', hour: '2-digit', minute: '2-digit' });
  if (diffH > 0) return `in ${diffH}h ${diffM}m`;
  return `in ${diffM}m`;
}

function getBarColor(pct) {
  if (pct >= 80) return '#ef4444';
  if (pct >= 50) return '#f59e0b';
  return '#5b8cf5';
}

function renderRow(key, info) {
  if (!info || info.utilization === null || info.utilization === undefined) return '';
  const pct = Math.round(info.utilization);
  const color = getBarColor(pct);
  const resetStr = info.resets_at ? formatResetTime(info.resets_at) : null;
  const label = LABELS[key] || { name: key, icon: ICONS.barChart, resetLabel: 'Resets' };

  return `
    <div class="row">
      <div class="row-header">
        <span class="row-name">
          <span class="row-icon" style="color:${color}">${label.icon}</span>
          ${label.name}
        </span>
        <span class="row-pct" style="color:${color}">${pct}%</span>
      </div>
      <div class="bar-bg">
        <div class="bar-fill" style="width:${pct}%;background:${color}"></div>
      </div>
      ${resetStr ? `<div class="reset-time">${ICONS.clock} ${label.resetLabel} ${resetStr}</div>` : ''}
    </div>
  `;
}

async function render() {
  const { usage, lastFetch, lastError } = await chrome.storage.local.get(['usage', 'lastFetch', 'lastError']);

  const statusEl   = document.getElementById('status');
  const contentEl  = document.getElementById('content');
  const lastFetchEl = document.getElementById('last-fetch');

  if (lastFetch) {
    const ago = Math.round((Date.now() - lastFetch) / 1000);
    lastFetchEl.textContent = ago < 10 ? 'Just updated' : `Updated ${ago}s ago`;
  }

  if (lastError && !usage) {
    statusEl.textContent = '⚠ ' + lastError;
    statusEl.style.display = 'block';
    return;
  }

  if (!usage) {
    statusEl.textContent = 'Loading…';
    statusEl.style.display = 'block';
    return;
  }

  statusEl.style.display = 'none';

  const ORDER = ['five_hour', 'seven_day', 'seven_day_sonnet', 'seven_day_opus', 'seven_day_omelette'];
  let html = '';
  for (const key of ORDER) {
    if (usage[key] && usage[key].utilization !== null) {
      html += renderRow(key, usage[key]);
    }
  }

  contentEl.innerHTML = html || '<p style="color:#9ca3af;text-align:center;padding:12px">No usage data</p>';
}

document.getElementById('refresh-btn').addEventListener('click', async () => {
  const btn = document.getElementById('refresh-btn');
  btn.innerHTML = ICONS.refresh;
  btn.disabled = true;
  await chrome.runtime.sendMessage({ type: 'REFRESH' });
  await render();
  btn.innerHTML = ICONS.refresh;
  btn.disabled = false;
});

document.getElementById('open-settings').addEventListener('click', () => {
  chrome.tabs.create({ url: 'https://claude.ai/settings/usage' });
});

render();
