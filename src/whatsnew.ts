// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-02-polish-227-234';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'heart', text: 'A baby shark in the bay! Tap it — doo doo! Chomp chomp!' },
  { icon: 'star', text: 'A baby iguana on a sunny rock! Tap it — bob bob, puff goes its chin!' },
  { icon: 'wood', text: 'A stork nest on a tall post! Tap it — the chick stands up, flaps and clacks!' },
  { icon: 'berry', text: 'A baby mammoth in a red scarf! It comes out when it snows. Tap it — whoosh, a snow fountain!' },
  { icon: 'fruit', text: 'A rooster on a fence post! Tap it — cock-a-doodle-doo!' },
  { icon: 'star', text: 'A baby hyena on the grass! Tap it — hee hee hee! Roll roll!' },
  { icon: 'heart', text: 'A sleepy dormouse in a grass nest! Tap it — big stretch, big yawn!' },
  { icon: 'berry', text: 'A baby seal in a Santa hat! It comes out when it snows. Tap it — a little snow angel!' },
];
