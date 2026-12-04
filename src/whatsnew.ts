// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-04-polish-243-246';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'wood', text: 'A baby kookaburra on a stump! Tap it — kook-kook-ka-ka! It laughs!' },
  { icon: 'heart', text: 'A little clam in the lake! Tap it — it opens and shows a shiny pearl!' },
  { icon: 'fruit', text: 'A baby gazelle on the grass! Tap it — boing boing boing!' },
  { icon: 'star', text: 'A baby orca in a Santa hat! It comes out when it snows. Tap it — splash!' },
];
