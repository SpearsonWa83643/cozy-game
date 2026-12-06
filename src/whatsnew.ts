// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-06-polish-259-266';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'fruit', text: 'A baby numbat on the grass! Tap it — it stands up tall and fluffs its bushy tail!' },
  { icon: 'star', text: 'A leafy sea dragon in Seashell Bay! Tap it — it twirls round and round!' },
  { icon: 'berry', text: 'A baby gibbon on a branch! Tap it — it swings by one long arm, whoop whoop!' },
  { icon: 'heart', text: 'A baby crane in a red scarf! It comes out when it snows. Tap it — a happy snow dance!' },
  { icon: 'fruit', text: 'A baby jerboa on the grass! Tap it — boing, boing, big hops!' },
  { icon: 'star', text: 'A baby nautilus in Seashell Bay! Tap it — whoosh, it zooms backward!' },
  { icon: 'berry', text: 'A baby tamarin on a stump! Tap it — it does a backflip!' },
  { icon: 'wood', text: 'A baby ibex in a red scarf! It comes out when it snows. Tap it — it hops up on its rock!' },
];
