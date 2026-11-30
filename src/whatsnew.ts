// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-11-30-polish-211-218';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'wood', text: 'A baby orangutan on a little stump! Tap it — ooh ooh, clap clap!' },
  { icon: 'fruit', text: 'A baby opossum in the orchard! Tap it — it plays sleepy, then pops up!' },
  { icon: 'berry', text: 'A blue kingfisher on a post in the lake! Tap it — splash! It catches a tiny fish!' },
  { icon: 'heart', text: 'A baby narwhal in a Santa hat! It comes out when it snows. Tap it — spin spin!' },
  { icon: 'heart', text: 'A fluffy baby chinchilla in the woods! Tap it — roll roll in the dust, then puff!' },
  { icon: 'fruit', text: 'A little warthog in the meadow! Tap it — trot trot in a circle, tail up!' },
  { icon: 'star', text: 'A speedy roadrunner on the hills! Tap it — zoom! Meep meep!' },
  { icon: 'berry', text: 'A tiny lemming in a red hat! It comes out when it snows. Tap it — pop and spin!' },
];
