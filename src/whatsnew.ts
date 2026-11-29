// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-11-29-polish-203-206';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'star', text: 'A fennec fox kit with giant ears! Tap it — wiggle wiggle, yip yip!' },
  { icon: 'wood', text: 'A baby owl on a stump! Tap it — it turns its head all the way round!' },
  { icon: 'berry', text: 'A tiny sea turtle on the beach! Tap it — flap flap, off to the water!' },
  { icon: 'heart', text: 'A shaggy musk ox calf in a red scarf! It comes out when it snows. Tap it — shake shake!' },
];
