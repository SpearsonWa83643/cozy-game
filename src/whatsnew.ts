// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-11-29-polish-203-210';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'star', text: 'A fennec fox kit with giant ears! Tap it — wiggle wiggle, yip yip!' },
  { icon: 'wood', text: 'A baby owl on a stump! Tap it — it turns its head all the way round!' },
  { icon: 'berry', text: 'A tiny sea turtle on the beach! Tap it — flap flap, off to the water!' },
  { icon: 'heart', text: 'A shaggy musk ox calf in a red scarf! It comes out when it snows. Tap it — shake shake!' },
  { icon: 'wood', text: 'A baby badger! Tap it — dig dig dig, then peekaboo!' },
  { icon: 'star', text: 'A baby bat on a little branch! Tap it — flap flap, flip!' },
  { icon: 'fruit', text: 'A prairie dog in the meadow! Tap it — it stands up tall and jumps: yip!' },
  { icon: 'heart', text: 'A little snow bird in a red hat! It comes out when it snows. Tap it — it sings!' },
  { icon: 'berry', text: 'The kiwi moved out from behind the orchard trees.' },
];
