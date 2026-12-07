// ─────────────────────────────────────────────────────────────
//  Everything you need to personalise lives in this file.
//  Search the repo for "YOUR_" to find every placeholder.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  url: 'https://sidechicks.dev',
  brand: 'side chicks',
  owner: 'Aniruddha', // YOUR_FULL_NAME if you want it on the site
  description:
    'Tiny, free, open-source fixes for the gaps big platforms ignore. Built by Aniruddha.',

  // GitHub: the site repo also hosts the Gap Board (issues labelled "gap")
  github: 'anipotdar',
  siteRepo: 'sidechicks-site',

  // Money and mail
  bmc: 'buymeacoffee.com/whiplash07', // buymeacoffee.com/<this>
  substack: 'https://substack.com/@almostani', // <this>.substack.com

  // Socials: leave '' to hide
  x: '',
  linkedin: 'https://www.linkedin.com/in/aniruddhapotdar-7/', // linkedin.com/in/<this>

  // Numbers you can't fetch live. Update by hand when they change.
  coffees: 0,
  readers: 0,
};

export const links = {
  bmc: `https://buymeacoffee.com/${SITE.bmc}`,
  substack: `https://${SITE.substack}.substack.com`,
  github: `https://github.com/${SITE.github}`,
  repo: `https://github.com/${SITE.github}/${SITE.siteRepo}`,
  pitch: `https://github.com/${SITE.github}/${SITE.siteRepo}/issues/new?template=gap.yml`,
  gaps: `https://github.com/${SITE.github}/${SITE.siteRepo}/issues?q=is%3Aissue+is%3Aopen+label%3Agap+sort%3Areactions-%2B1-desc`,
  x: SITE.x ? `https://x.com/${SITE.x}` : '',
  linkedin: SITE.linkedin ? `https://www.linkedin.com/in/${SITE.linkedin}` : '',
};
