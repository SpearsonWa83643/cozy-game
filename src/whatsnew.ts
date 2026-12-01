// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-01-polish-219-222';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'heart', text: 'A pink flamingo in the bay! Tap it — flap flap, twirl on one leg!' },
  { icon: 'star', text: 'A baby jellyfish in the bay! Tap it — bloop! It glows rainbow colors!' },
  { icon: 'fruit', text: 'A white cockatoo on a stump in the orchard! Tap it — hello! Dance dance!' },
  { icon: 'berry', text: 'A baby goose in a red scarf! It comes out when it snows. Tap it — honk honk!' },
];
