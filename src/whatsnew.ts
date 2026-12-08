// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-08-polish-275-286';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'fruit', text: 'A tiny baby dik-dik on the grass! Tap it — boing, boing, boing!' },
  { icon: 'star', text: 'A baby sunfish in Seashell Bay! Tap it — it waves hello with its fin!' },
  { icon: 'berry', text: 'A baby bushbaby on a stump! Tap it — its big eyes go wide and it jumps!' },
  { icon: 'heart', text: 'A little squirrel in earmuffs! It comes out when it snows. Tap it — it tosses a snowball!' },
  { icon: 'fruit', text: 'A baby tenrec on the grass! Tap it — it shakes its spikes like a maraca!' },
  { icon: 'star', text: 'A baby dumbo octopus in Seashell Bay! Tap it — it flaps its ears and floats up!' },
  { icon: 'berry', text: 'A rainbow lorikeet on a perch! Tap it — it fluffs up all its colors!' },
  { icon: 'wood', text: 'A corgi puppy in a green scarf! It comes out when it snows. Tap it — it flops flat in the snow!' },
];
