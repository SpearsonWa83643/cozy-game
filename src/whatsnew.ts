// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-08-polish-275-278';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'fruit', text: 'A baby quoll on the grass! Tap it — it chases its own tail!' },
  { icon: 'star', text: 'A fluffy sea bunny in Seashell Bay! Tap it — it wiggles its ears and glows!' },
  { icon: 'berry', text: 'A little budgie on a perch! Tap it — it does a happy dance!' },
  { icon: 'wood', text: 'A Shiba puppy in a cozy sweater! It comes out when it snows. Tap it — zoomies!' },
];
