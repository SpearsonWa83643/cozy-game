// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-05-polish-251-254';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'fruit', text: 'A baby echidna on the grass! Tap it — it curls into a spiky ball and rolls!' },
  { icon: 'heart', text: 'Two lovebirds on a perch! Tap them — they snuggle and a heart pops up!' },
  { icon: 'star', text: 'A baby loon on the lake! Tap it — it dives and pops up with a tiny fish!' },
  { icon: 'wood', text: 'A Saint Bernard puppy with a cocoa barrel! It comes out when it snows. Tap it — shake shake, woof!' },
];
