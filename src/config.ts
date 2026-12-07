// ─────────────────────────────────────────────────────────────
//  Everything you need to personalise lives in this file.
//  Search the repo for "YOUR_" to find every placeholder.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  url: 'https://sidechicks-site.aniruddha-f1a.workers.dev', // switch to https://sidechicks.dev once you own it (and in astro.config.mjs)
  brand: 'side chicks',
  owner: 'Aniruddha', // YOUR_FULL_NAME if you want it on the site
  description:
    'Tiny, free, open-source fixes for the gaps big platforms ignore. Built by Aniruddha.',

  // GitHub: the site repo also hosts the Gap Board (issues labelled "gap")
  github: 'anipotdar',
  siteRepo: 'sidechicks-site',

  // Money and mail
  bmc: 'whiplash07', // username or full link
  substack: 'almostani', // publication name (almostani.substack.com) or full link

  // Socials: leave '' to hide
  x: '', // handle or full link; '' hides it
  linkedin: 'aniruddhapotdar-7', // profile slug or full link

  // Numbers you can't fetch live. Update by hand when they change.
  coffees: 0,
  readers: 0,
};

// Accepts a bare username or a full link, so either works above.
function toUrl(value: string, base: string, suffix = ''): string {
  if (!value) return '';
  const v = value.trim().replace(/\/+$/, '');
  if (/^https?:\/\//i.test(v)) return v;
  if (/^[\w-]+\.[\w.-]+\//.test(v)) return `https://${v}`; // e.g. buymeacoffee.com/name
  return `${base}${v.replace(/^@/, '')}${suffix}`;
}

const repoUrl = `https://github.com/${SITE.github}/${SITE.siteRepo}`;

export const links = {
  bmc: toUrl(SITE.bmc, 'https://buymeacoffee.com/'),
  substack: toUrl(SITE.substack, 'https://', '.substack.com'),
  github: toUrl(SITE.github, 'https://github.com/'),
  repo: repoUrl,
  pitch: `${repoUrl}/issues/new?template=gap.yml`,
  gaps: `${repoUrl}/issues?q=is%3Aissue+is%3Aopen+label%3Agap+sort%3Areactions-%2B1-desc`,
  x: toUrl(SITE.x, 'https://x.com/'),
  linkedin: toUrl(SITE.linkedin, 'https://www.linkedin.com/in/'),
};

// "owner/name" from either "owner/name" or a full GitHub link.
export const repoSlug = (r = '') => r.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\/+$/, '');
