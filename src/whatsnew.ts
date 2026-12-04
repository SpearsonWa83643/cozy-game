// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-04-polish-243-250';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'wood', text: 'A baby kookaburra on a stump! Tap it — kook-kook-ka-ka! It laughs!' },
  { icon: 'heart', text: 'A little clam in the lake! Tap it — it opens and shows a shiny pearl!' },
  { icon: 'fruit', text: 'A baby gazelle on the grass! Tap it — boing boing boing!' },
  { icon: 'star', text: 'A baby orca in a Santa hat! It comes out when it snows. Tap it — splash!' },
  { icon: 'fruit', text: 'A goldfinch on a sunflower! Tap it — it sings a sweet song!' },
  { icon: 'heart', text: 'A baby manta ray in Seashell Bay! Tap it — flap flap, flip!' },
  { icon: 'berry', text: 'A baby hornbill on a log! Tap it — it tosses a berry and catches it!' },
  { icon: 'wood', text: 'A baby marmot in a red hat! It comes out when it snows. Tap it — wheee, a snow slide!' },
];
