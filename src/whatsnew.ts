// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-07-polish-267-274';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'fruit', text: 'A baby mongoose on the grass! Tap it — it pops up tall to look around!' },
  { icon: 'star', text: 'A baby cuttlefish in Seashell Bay! Tap it — it flashes all the rainbow colors!' },
  { icon: 'berry', text: 'A baby coati on a stump! Tap it — it waves its tall stripy tail!' },
  { icon: 'heart', text: 'A baby reindeer in a red scarf! It comes out when it snows. Tap it — its nose glows and its bell jingles!' },
  { icon: 'fruit', text: 'A baby bilby on the grass! Tap it — it wiggles its big ears and spins!' },
  { icon: 'star', text: 'A baby angelfish in Seashell Bay! Tap it — it blows a heart bubble!' },
  { icon: 'berry', text: 'A little canary on a perch! Tap it — it sings a happy song!' },
  { icon: 'wood', text: 'A fluffy Samoyed puppy in a red hat! It comes out when it snows. Tap it — it rolls in the snow!' },
];
