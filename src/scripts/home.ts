// Homepage behaviour: headline replay, the pitch form, live GitHub numbers, the gap board and signup.

// ── Headline: click to replay the strike ─────────────────────
const headline = document.querySelector<HTMLElement>('[data-headline]');
headline?.addEventListener('click', () => {
  headline.classList.remove('play');
  void headline.offsetWidth; // restart the CSS animation
  headline.classList.add('play');
});

// ── "Your turn": fill-in-the-blanks pitch → prefilled GitHub issue ──
const madlib = document.querySelector<HTMLFormElement>('[data-madlib]');
const madlibNote = document.querySelector<HTMLElement>('[data-madlib-note]');
if (madlib) {
  const fields = [...madlib.querySelectorAll<HTMLInputElement>('input[type=text]')];
  const title = madlib.querySelector<HTMLInputElement>('[data-title]')!;
  const fit = (input: HTMLInputElement) => {
    const len = Math.max(input.value.length, input.placeholder.length);
    input.size = Math.min(Math.max(Math.ceil(len * 0.85), 5), 30);
  };
  fields.forEach((f) => {
    fit(f);
    f.addEventListener('input', () => { fit(f); f.removeAttribute('aria-invalid'); });
  });
  madlib.addEventListener('submit', (e) => {
    const [app, missing] = fields.map((f) => f.value.trim());
    const empty = fields.find((f) => !f.value.trim());
    if (empty) {
      e.preventDefault();
      empty.setAttribute('aria-invalid', 'true');
      empty.focus();
      if (madlibNote) madlibNote.textContent = 'Fill in both blanks, then pitch it.';
      return;
    }
    title.value = `[Gap] ${app} has no ${missing}`;
    if (madlibNote) madlibNote.textContent = 'Opened on GitHub in a new tab. Hit "Submit new issue" there to post it.';
  });
}

// ── Last shipped counter ─────────────────────────────────────
const streak = document.querySelector<HTMLElement>('.streak');
const last = streak?.dataset.last;
if (streak && last) {
  const days = Math.max(0, Math.floor((Date.now() - new Date(last).getTime()) / 864e5));
  const when = days === 0 ? 'today' : days === 1 ? 'yesterday' : `${days} days ago`;
  streak.textContent = `Last tool shipped ${when}. The next one is already in the oven.`;
}

// ── Live GitHub stars (public API, no token, cached for an hour) ──
async function cached<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  try {
    const hit = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (hit && Date.now() - hit.t < 36e5) return hit.v;
  } catch {}
  const v = await fetcher();
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v })); } catch {}
  return v;
}

const placeholder = (repo: string) => repo.includes('YOUR_');

async function stars(repo: string): Promise<number | null> {
  if (placeholder(repo)) return null;
  return cached(`stars:${repo}`, async () => {
    const res = await fetch(`https://api.github.com/repos/${repo}`);
    if (!res.ok) throw new Error(String(res.status));
    return (await res.json()).stargazers_count as number;
  }).catch(() => null);
}

(async () => {
  const badges = document.querySelectorAll<HTMLElement>('[data-stars]');
  const total = document.querySelector<HTMLElement>('[data-total-stars]');
  const repos = (total?.dataset.repos || '').split(',').filter(Boolean);
  const counts = new Map<string, number | null>();
  await Promise.all(repos.map(async (r) => counts.set(r, await stars(r))));
  badges.forEach((b) => {
    const n = counts.get(b.dataset.stars!);
    if (n != null) b.textContent = `★ ${n}`;
  });
  const sum = [...counts.values()].reduce<number>((a, n) => a + (n ?? 0), 0);
  if (total) total.textContent = String(sum);
})();

// ── Gap board: open GitHub issues labelled "gap", by 👍 ──────
(async () => {
  const board = document.querySelector<HTMLOListElement>('[data-board]');
  const note = document.querySelector<HTMLElement>('[data-board-note]');
  const repo = board?.dataset.repo || '';
  if (!board || placeholder(repo)) return;
  try {
    const items = await cached(`gaps:${repo}`, async () => {
      const q = encodeURIComponent(`repo:${repo} is:issue is:open label:gap`);
      const res = await fetch(`https://api.github.com/search/issues?q=${q}&sort=reactions-+1&order=desc&per_page=7`);
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      return data.items.map((i: any) => ({ title: i.title, url: i.html_url, votes: i.reactions?.['+1'] ?? 0 }));
    });
    if (!items.length) {
      if (note) note.textContent = 'No pitches yet, so these are starter ideas. Yours could be the first real one.';
      return;
    }
    board.replaceChildren(
      ...items.map((g: { title: string; url: string; votes: number }) => {
        const li = document.createElement('li');
        const v = document.createElement('span');
        v.className = 'votes num';
        v.textContent = String(g.votes);
        const a = document.createElement('a');
        a.className = 'title';
        a.href = g.url;
        a.textContent = g.title;
        li.append(v, a);
        return li;
      }),
    );
    if (note) note.textContent = 'Live from GitHub. Updated hourly.';
  } catch {
    if (note) note.textContent = "Couldn't reach GitHub just now, so these are starter ideas.";
  }
})();

// ── Signup: validate, then hand off to Substack in a new tab ──
const form = document.querySelector<HTMLFormElement>('[data-signup]');
const msg = document.querySelector<HTMLElement>('[data-signup-msg]');
form?.addEventListener('submit', (e) => {
  const input = form.querySelector<HTMLInputElement>('input[type=email]')!;
  const value = input.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    e.preventDefault();
    input.setAttribute('aria-invalid', 'true');
    if (msg) msg.textContent = 'That email looks off. Check it for typos.';
    input.focus();
    return;
  }
  input.removeAttribute('aria-invalid');
  if (msg) msg.textContent = 'Almost there. Confirm on Substack in the new tab and the first course is on its way.';
});
