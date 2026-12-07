// The Shelf. Add a new object every time you ship.
// status: 'live' (anyone can use it) | 'beta' | 'building' | 'next'
// shipped: ISO date it went live. Drives the "last shipped" counter.
// gaps: each one becomes a line in the hero: "<platform> has no <missing>."

export type Tool = {
  name: string;
  gaps: { platform: string; missing: string }[];
  blurb: string;
  hood: string; // one line on how it works, for the curious
  status: 'live' | 'beta' | 'building' | 'next';
  shipped?: string;
  repo?: string; // "owner/name" or a full GitHub link; stars are fetched live
  install?: string;
};

export const tools: Tool[] = [
  {
    name: 'StickStack',
    gaps: [
      { platform: 'Substack', missing: 'stickers' },
      { platform: 'Substack DMs', missing: 'voice notes' },
    ],
    blurb:
      'Your WhatsApp stickers in Substack Notes, replies and comments, plus voice notes in Substack chats. One click, no uploads to anyone.',
    hood: 'Chrome extension. Converts animated stickers and records audio right in your browser. Nothing leaves your machine.',
    status: 'live',
    shipped: '2026-12-07', // date it went live on the Chrome Web Store
    repo: 'anipotdar/stickstack',
    install: 'https://chromewebstore.google.com/detail/bolpcclmlacngbodidphmlgadoojgifa',
  },
  {
    name: 'Your idea goes here',
    gaps: [{ platform: 'Your favourite app', missing: 'that one obvious button' }],
    blurb: 'The most-wanted gap on the board becomes the next build.',
    hood: 'Vote with a 👍 on GitHub. Highest count wins the month.',
    status: 'next',
  },
];
