// "What's new" note shown once on load after each release.
// To ship a new note: bump VERSION and replace the bullets. Leave ITEMS empty for no note.
// Keep each bullet short and simple: kids read these.
// icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart' (a little picture beside the line).

export const VERSION = '2026-12-03-polish-235-242';

export type WhatsNewItem = { icon: 'wood' | 'fruit' | 'berry' | 'star' | 'heart'; text: string };
export const ITEMS: WhatsNewItem[] = [
  { icon: 'fruit', text: 'A grasshopper on a tall grass stalk! Tap it — boing! Chirp chirp!' },
  { icon: 'star', text: 'A baby tarsier on a stump! Look at its giant eyes! Tap it — blink blink!' },
  { icon: 'berry', text: 'A baby crayfish in the lake! Tap it — it waves its little claws!' },
  { icon: 'heart', text: 'A baby wolverine in a red hat! It comes out when it snows. Tap it — dig dig dig!' },
  { icon: 'star', text: 'A baby aardvark on the grass! Tap it — sniff sniff goes its long nose!' },
  { icon: 'wood', text: 'A raven on a fence post! Tap it — caw caw! Look at its shiny button!' },
  { icon: 'heart', text: 'A baby beluga in Seashell Bay! Tap it — it blows a bubble ring!' },
  { icon: 'berry', text: 'A baby elk in a red scarf! It comes out when it snows. Tap it — prance prance!' },
];
