// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-11-28-polish-195-202';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'heart', text: 'A playful ferret! Tap it — it does a bouncy happy dance!' },
  { icon: 'berry', text: 'A baby whale in the bay! Tap it — whoosh, a water fountain!' },
  { icon: 'wood', text: 'A little pangolin! Tap it — it rolls up into a ball!' },
  { icon: 'star', text: 'A fluffy white snow bird! It comes out when it snows. Tap it — fluff!' },
  { icon: 'wood', text: 'A stripy baby okapi! Tap it — it licks its own ear!' },
  { icon: 'heart', text: 'A tiny sugar glider on a stump! Tap it — wheee, it glides!' },
  { icon: 'fruit', text: 'A fuzzy cheetah cub! Tap it — zoom zoom! Chirp chirp!' },
  { icon: 'star', text: 'A snowshoe hare in a striped hat! It comes out when it snows. Tap it — thump, thump, hop!' },
];
