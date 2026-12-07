// The Shelf. Add a new object every time you ship.
// status: 'live' (anyone can use it) | 'beta' | 'building' | 'next'
// shipped: ISO date it went live. Drives the "last shipped" counter.

export type Tool = {
  name: string;
  gap: { platform: string; missing: string }; // feeds the hero: "<platform> has no <missing>."
  blurb: string;
  hood: string; // one line on how it works, for the curious
  status: 'live' | 'beta' | 'building' | 'next';
  shipped?: string;
  repo?: string; // "owner/name" — stars are fetched live
  install?: string;
};

export const tools: Tool[] = [
  {
    name: 'StickStack',
    gap: { platform: 'Substack', missing: 'stickers' },
    blurb:
      'Bring your WhatsApp sticker collection into Substack Notes, replies and comments. One click, no uploads to anyone.',
    hood: 'Chrome extension. Converts animated WebP to GIF in your browser. Nothing leaves your machine.',
    status: 'beta',
    shipped: '2026-12-01', // YOUR_LAUNCH_DATE
    repo: 'https://github.com/anipotdar/stickstack',
    install: 'https://chromewebstore.google.com/detail/stickstack-%E2%80%94-stickers-voi/bolpcclmlacngbodidphmlgadoojgifa?authuser=0&hl=en-GB', // YOUR_CHROME_STORE_LINK
  },
  {
    name: 'Voice notes for Substack',
    gap: { platform: 'Substack DMs', missing: 'voice notes' },
    blurb: 'Record, send and play voice notes right inside Substack chats.',
    hood: 'Coming as part of StickStack. Audio is recorded and compressed on your device.',
    status: 'building',
  },
  {
    name: 'Your idea goes here',
    gap: { platform: 'Your favourite app', missing: 'that one obvious button' },
    blurb: 'The most-wanted gap on the board becomes the next build.',
    hood: 'Vote with a 👍 on GitHub. Highest count wins the month.',
    status: 'next',
  },
];
