// Site-wide behaviour: night shift toggle, page telemetry, a note for source-readers.

// ── Night shift ──────────────────────────────────────────────
const root = document.documentElement;
const shift = document.querySelector<HTMLButtonElement>('.shift');
const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

function paintShift() {
  const night = root.dataset.theme === 'night';
  if (shift) {
    shift.textContent = night ? 'Day shift' : 'Night shift';
    shift.setAttribute('aria-pressed', String(night));
  }
  themeMeta?.setAttribute('content', night ? '#0d0d0d' : '#ffffff');
}
paintShift();
shift?.addEventListener('click', () => {
  const night = root.dataset.theme !== 'night';
  if (night) root.dataset.theme = 'night';
  else delete root.dataset.theme;
  try { localStorage.setItem('shift', night ? 'night' : 'day'); } catch {}
  paintShift();
});

// ── Telemetry: how this exact page load reached this visitor ──
// Real numbers from the browser's Performance API. No analytics, no cookies.
function kb(bytes: number) {
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} kB`;
}

function report() {
  const out = document.getElementById('telemetry');
  if (!out) return;
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (!nav) { out.textContent = 'Zero trackers, zero cookies. Just the page.'; return; }

  const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
  const bytes = resources.reduce((sum, r) => sum + (r.transferSize || 0), nav.transferSize || 0);
  const ttfb = Math.max(0, Math.round(nav.responseStart - nav.startTime));
  const ready = Math.round(nav.domContentLoadedEventEnd - nav.startTime);
  const paintEntry = performance.getEntriesByName('first-contentful-paint')[0];
  const fcp = paintEntry ? Math.round(paintEntry.startTime) : ready;

  const weight = bytes > 0
    ? `This page weighed <b>${kb(bytes)}</b> over the wire`
    : `This page came straight from your cache`;

  out.innerHTML =
    `${weight}, sent its first byte in <b>${ttfb} ms</b> and painted in <b>${fcp} ms</b> on your device. ` +
    `Measured live, right now, in your browser. Zero trackers, zero cookies.`;
}

if (document.readyState === 'complete') setTimeout(report, 0);
else addEventListener('load', () => setTimeout(report, 0));

// ── For the people who open DevTools ─────────────────────────
console.log(
  '%cReading the source? You are my people.%c\nIt is all open: pitch a gap or send a PR.',
  'font: 700 14px system-ui; color: #ff3d7f',
  'font: 12px system-ui',
);
