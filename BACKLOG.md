# Willowmere Glade backlog (single source of truth)

Updated: 2026-12-08 1:10 PM (CT). Live: https://willowmere-glade.pages.dev (see the latest Done row for merge and bundle).
Rules: each open task has Status, ETA live and Estimate (dev days). Walker's real-device iPad tests never block work (he gives play feedback voluntarily).

## Open tasks

Task 34 is Walker's request (Oct 29, 7:46 PM CT). Self-added polish tasks (26-29 on 2026-10-28, 30-33 on 2026-10-29; backlog was empty; no Walker decision or spending needed).

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 26 | Tap your hero: a happy hop / twirl / hearts with sparkles and a giggle | Done/Live 80fd110 | 2026-10-28 | 0.25 |
| 27 | Idle hum: stand still a while and little music notes float up from your hero | Done/Live be806f0 | 2026-10-28 | 0.25 |
| 28 | Dandelion puffs in the meadows: tap to blow seeds away on the breeze (they grow back; not in Winter) | Done/Live af05273 | 2026-10-28 | 0.5 |
| 29 | Winter snow footprints: your hero leaves little prints in the snow that slowly fade | Done/Live 17ba132 | 2026-10-28 | 0.25 |
| 30 | Snow angels: in Winter/Christmas, tapping your hero adds a snow angel to the joy moves (lie back, flap, a fading angel shape) | Done/Live cff0a3a | 2026-10-29 | 0.25 |
| 31 | Rain puddles: on rainy days (Spring rain, Summer sun shower) little puddles appear in the glade; walk through for a splash; they dry up after | Done/Live ff6632a | 2026-10-29 | 0.5 |
| 32 | Windy-day kite: on Fall windy days your hero flies a little kite; tap it for a loop-de-loop | Done/Live 186e93d | 2026-10-29 | 0.5 |
| 34 | Walker: three new flying figurine mounts (Tamale, H-E-Buddy, Chef Concha) with stable stalls, picker tiles, lunchbox treasures and ride effects | Done/Live ae971fc | 2026-10-29 | 0.5 |
| 33 | Garden pinwheels: colorful pinwheels in the glade spin in the breeze, faster when you walk past or tap them (not in snowy themes) | Done/Live 080ebfa | 2026-10-29 | 0.25 |

## Walker's Oct 29 mount requests (t75u, 8:35 PM CT)

Walker: flying mounts, and finding them, score high on engagement; wardrobe-style treasures score low. Lean on the flying mounts for now.

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 35 | Mount Style Lab (temporary): Cowboy Cookie + Eagle side by side in 6 art styles (Storybook Watercolor, Bold Cel-Shaded, Painterly Gouache, Soft 3D Clay, Ink and Wash, Hi-Res Pixel Art), big prev/next buttons, swipe, ?stylelab=1&s=<style>. Rapid feedback loop with Walker; never merged to main | Resolved by the in-game picker, 47 (Done/Live Nov 2, 9222d84): the styles are now picked in the game. Was paused (live session ended Oct 30, 12:14 AM CT, by Walker's call). Latest is stylelab dc1a656: cel eagle back to a smooth outline, cookie clean, ink with a subtle pen layer. Open: Walker's style pick, and whether to keep the WG seal on Ink and Wash. Preview https://stylelab.willowmere-glade.pages.dev/?stylelab=1 | 2026-10-29 (preview) | 0.5 + iterations |
| 36 | Wings to capes: remove wings from creatures that aren't naturally winged and give them a flowing cape for the flying effect. Capes: Cowboy Cookie, Chili in a Poncho, Tamale, H-E-Buddy, Chef Concha, Strawberry, Pumpkin, Cloud Puppy, Reindeer, Lantern Snail, Flying Teacup. Keep wings: Bald Eagle, Pterodactyl, Bumblebee, Canada Goose, Snowy Owl, Flamingo, Unicorn (pegasus), Rubber Duck (a bird). No wings and no cape: Magic Carpet (rippling carpet flight), Sky Jellyfish (floating tentacles), Toy Airplane (propeller). Ref: Walker's stable screenshot (Oct 29) | Done/Live 7503511 (2026-10-31). Capes use a gentle built-in ripple + speed lift (reduced motion: still cape); they adopt the 39 motion pick later (reversible, cape.ts) | 2026-10-31 | 1.5 |
| 37 | Mounts page: all mounts on a single page (no paging or scrolling); seasonal mounts are shown like the others (no "???" hiding); riding a seasonal mount forces its theme to load (UX rule) | Done/Live 40a522d (2026-11-01): all 22 stalls on one screen, seasonal friends shown with names + theme badges, riding one switches the glade to its season | 2026-11-01 | 1 |
| 38 | Per-mount view: each flying mount gets its own view with final, very stylized, high-res, high-detail art in the style Walker picks in the Style Lab (35) | Done/Live 2026-11-04 (merge dbfdefb, live index-Vzl54n7p.js). Sky View: wing button while riding opens each mount's own top-down flying view (74 art, Looks & Moves style, own sky, trail, rhythm; tap = whoosh + barrel roll; Land returns to ride) | Live | 6 |
| 39 | Mount Motion Lab (temporary): Cowboy Cookie + Eagle side by side, 7 whole-body animation styles (Gentle Float, Springy Squash & Stretch, Floaty Dreamy Drift, Snappy Cartoon, Natural Physics, Playful Bounce, Storm Jitters), each with its own procedural soundscape (Meadow Lullaby, Boing Pulse, Starlit Pond, Toybox Tick-Tock, Open Sky, Hop Parade, Thunderstorm) that crossfades on flips, with bounces synced to the beat and the storm flinch synced to thunder, plus a Tap for sound/mute chip (Walker, 9:22 PM CT); exaggerated, distinct amplitudes and rhythms; with breathing, blinks/glances, head tilts, hat lag, cape follow-through, tail/talon sway, banking, personality beats, rider-weight dip; any Style Lab skin; Calm (prefers-reduced-motion) fallback; ?motionlab=1&m=<id>. Walker (Oct 29, 9:00 PM CT): keep the Style Lab around. The chosen motion applies to all mounts in 36 and 38. Never merged to main | Resolved by the in-game pickers, 48-49 (Done/Live Nov 2, 9222d84): motions + soundscapes are now picked in the game (or by the weather). Was paused (live session ended Oct 30, 12:14 AM CT). Open: Walker's motion and soundscape pick, and re-recording motionlab video and contact sheet with the smooth cel outline. Preview https://stylelab.willowmere-glade.pages.dev/?motionlab=1 | 2026-10-29 (preview) | 0.5 + iterations |
| 40 | Walker (Oct 29, 9:18 PM CT): Mount Thief event (replayability, re-hides mounts). A button triggers it: a thief animal (random species each time) in a cartoony thief mask enters the screen, big and easy to see. The player can arrest it just in time with a simple, kid-friendly tap/chase mechanic (no combat). If it escapes, it takes one owned mount and runs off to hide it as the prize behind one randomly chosen existing puzzle; even a completed puzzle is reset so the player can rescue the mount | Done/Live ef26685 (2026-11-01): mask button by the camera; 6 masked thieves (Raccoon, Fox, Bunny, Mouse, Kitty, Piglet), never the same twice in a row; 3 taps in ~12 s to catch it (cage drops, it says sorry); if it escapes it takes one owned friend (never the theme's own ride) and hides it behind a random puzzle (solved ones first), which resets; star-sack marker by that chest; open the chest to rescue; stable stall says where it's hidden; survives reload | 2026-11-01 | 2 |

## Walker's Nov 2 request: thief carries mounts, cells, multi-steal (7:49 PM CT)

Walker: "For immediate implementation: When the thief steals a mount you should see the thief 'carrying' away the mount, similarly whe re rescuing the mount, the mount should be visible in a cell instead of the chest, also randomly the thief can take more than one mount"

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 51 | Thief visibly carries the stolen friend(s) on its back as it runs off (bobbing, wobbling, cute) | Done/Live (merge 987f14e, bundle index-87rzwmXe.js) | 2026-11-02 | 0.25 |
| 52 | Stolen friend waits in a friendly cell (red roof, wooden bars, gold heart padlock) beside its hiding puzzle instead of the star sack; locked until the puzzle is solved, then tap the cell (or open the chest, reward kept) for a happy burst and the friend hops home | Done/Live (merge 987f14e, bundle index-87rzwmXe.js) | 2026-11-02 | 0.25 |
| 53 | Multi-steal: 20% two friends, 5% three (when that many are stealable), each behind a different puzzle with its own cell; dialog, toasts, stable hint, Call Mount and the "Rescue ... first!" hint list them all; save.stolen becomes a list (old single saves migrate) | Done/Live (merge 987f14e, bundle index-87rzwmXe.js) | 2026-11-02 | 0.25 |

## Walker's Nov 2 backlog request: thief jail + more thieves (8:09 PM CT)

Walker: "For the backlog: make a jail for the thieves like the stable where the player can see and interact with them, thieves can from time to time escape the jail, also add several more thief characters"

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 54 | Thief Jail page, like the stable: every caught thief gets its own cozy cell on one screen (name, species, times caught); tap a thief to interact (cheeky line, sulk/wave, says sorry, you can hand it a berry); kid-friendly, no scary bits; caught thieves move here instead of vanishing | Done/Live (merge ede56f9, bundle index-CDMrnc7u.js) | 2026-11-04 | 1 |
| 55 | Jailbreaks: from time to time a jailed thief sneaks out (dug tunnel / unlocked padlock, with a cheeky toast); it comes back later as a thief event you can catch again; never more than one escape per play session, and never while another thief is active | Done/Live (merge 21e2523, bundle index-CwO0Aj7D.js) | 2026-11-05 | 0.5 |
| 56 | Several more thief characters (e.g. Squirrel, Hedgehog, Otter, Skunk, Possum, Badger, Duckling) with their own masks, colors, voices and giggle lines; added to the random pick and the jail | Done/Live (merge 4ffc719, bundle index-7KkAxWI3.js) | 2026-11-04 | 0.5 |
| 57 | Big rescue clue card (Walker, 8:18 PM CT: "When tapping the kidnapped mount, the clue has the highest motivation to read it, simplify the clue wording so it is more basic and put the clue big and center in the screen and no timeout for the clue text this helps with reading"): stolen stable stall, locked cell, Call Mount and the mask button's "Help ... first!" all open one big centered card in early-reader words ("Your Unicorn is in a cell. Go to the flower pots. Solve it. Tap the cell."), one line per friend with its picture and a puzzle icon; no timeout, closes with a tap or OK | Done/Live (merge 4ffc719, bundle index-7KkAxWI3.js) | 2026-11-02 | 0.25 |
| 58 | Remove the "ding" bell when village workers deliver resources (Walker, 10:20 PM CT); keep the floating +N pop, no replacement sound | Done/Live (merge cffe2a5, bundle index-BsgJQG_X.js) | 2026-11-03 | 0.1 |
| 59 | Looks & Moves Apply button (Walker, 10:20 PM CT): arrows only preview; a big Apply commits art style + motion/soundscape (or Auto weather) for the whole game (riding, called mount, stable stalls, thief's sack, jail cells, clue card), saved; "Applied!" feedback and an "Applied ✓" state; leaving without Apply keeps the old choice | Done/Live (merge cffe2a5, bundle index-BsgJQG_X.js) | 2026-11-03 | 0.5 |
| 60 | Bunny thief ears cut off (Walker, 10:20 PM CT): give thief art headroom so long ears / tufts are fully drawn in the event, lineup, jail and clue card | Done/Live (merge cffe2a5, bundle index-BsgJQG_X.js) | 2026-11-03 | 0.2 |
| 61 | Thief art + motion polish for all 13 thieves (Walker, 10:22 PM CT): richer detail (fur shading, highlights, mask texture, swag sack, striped shirt, expressive eyes/brows) and livelier motion (tiptoe run cycle, squash/stretch, tail/ear follow-through, over-the-shoulder looks, startled hop on tap, happier sorry pose when caught); cute, iPad-friendly | Done/Live 1cfd985 | 2026-11-03 | 1 |
| 62 | Thief approach anticipation (Walker, 10:22 PM CT): ~4-8 s before a thief appears, nearby bushes rustle with flying leaves, glowing eyes blink in a bush/shadow, a shadow darts; soft leaf rustles, twig snap, tiptoes/giggle; for every thief event (mask button, jailbreak returns); the thief comes out where the hints were; the 12 s catch window starts only once it appears | Done/Live 1cfd985 | 2026-11-03 | 0.5 |
| 63 | Whole-game art style, quick version (Walker, 10:26 PM CT): the applied Looks & Moves style restyles the whole screen (trees, characters, environment) with a per-style full-screen post-process (Cel: bold outlines + flat bands; Watercolor: paper grain + soft bleed; Ink and Wash: pen hatching; Pixel: posterize/pixelate; Gouache, Clay equivalents); iPad-performant. Walker approved the merge Nov 3, 8:57 AM CT; default stays Classic. Merged in 37a9c27 (bundle index-BBBk82BQ.js) | Done/Live | 2026-11-03 | 1-2 days |
| 64 | World expansion (Walker, 10:36 PM CT): at least 4x the play area, with new regions/biomes to explore, linked to the glade and village | Done/Live aaf75af (2026-11-03, bundle index-C4OojZhA.js): world 4x (glade+village plus Sunflower Meadow, Pinecone Hills, Glowcap Grove, Seashell Bay, trails linking them, clearings kept for 66-67) | 2026-11-09 | 4 |
| 65 | Waypoint fast-travel refinement (Walker, 10:36 PM CT): fly your mount back and forth between key sites (village, stable, jail, each puzzle area) from a map | Done/Live aaf75af (2026-11-03, bundle index-C4OojZhA.js): Fly! button while riding opens a paper world map, 19 big pins (landmarks, Stable, Jail, regions, 7 puzzles), smooth zoom-out flight | 2026-11-10 | 1 |
| 66 | New puzzle sites with simple spelling puzzles (Walker, 10:36 PM CT): same easy feel as today's puzzles (e.g. drag letters to spell CAT, pick the missing letter) | Done/Live 4c4d96f (2026-11-03, bundle index-CXXN330Z.js): two Letter Easels (Sunflower Meadow, Seashell Bay) as Fly map pins and thief hiding spots; tap or drag big letter tiles to spell CAT/SUN/DOG and HAT/BEE/CUP from a picture, gentle hint after a wrong try, no fail state, 3 stars then a chest (ABC Block + ABC scarf / Story Book), free play after | 2026-11-12 | 1.5 |
| 67 | Simple number puzzles (Walker, 10:36 PM CT): single-digit addition and subtraction (count the fruit, pick the answer) at new puzzle sites | Done/Live ee789dc (2026-11-03, bundle index-DhBxEWvW.js): two Counting Boards (Glowcap Grove apples 1+2, 2+3, 4-1 -> Little Abacus; Pinecone Hills stones 3+1, 5-2, 2+4 -> Counting Star) as Fly pins Grove 123 / Hills 123; 4 huge number buttons, tap-to-count, wrong = wiggle + count-along + glowing answer, no fail; thief HIDES num1/num2 | 2026-11-13 | 1 |
| 68 | World feels alive (Walker, 10:36 PM CT): roaming critters, moving villagers, birds, butterflies, swaying foliage and ambient life per region; dynamic and fluid | Done/Live 2fe27f7 (2026-11-03, bundle index-h7ePYiJ1.js; stage 1 7712a84) | 2026-11-14 | 1.5 |
| 69 | Thief Chase mini-game (Walker, 10:36 PM CT): when a thief takes off with a mount you can choose "Chase after", then fly a chosen mount in a top-down vertical scroller and throw nets to catch the thief; very simple controls for a young child. Built on branch wip/thief-chase: Chase it!/Not now offer, mount picker, top-down sky scroller, slide/tap steering, auto bubble nets, stars/berries, soft clouds, Catch meter (4 hits) frees the friends and jails the thief, 50 s timeout falls back to cells + 2 berries; `__cozy.startChase(kind?, mountId?)` | Done/Live | 2026-11-05 | 2 |
| 70 | Thief Chase polish and tuning (Walker, 10:36 PM CT): difficulty, feel, rewards and art pass after 69 lands | Done/Live 281b258 (2026-11-03, bundle index-BDf_P09W.js) | 2026-11-06 | 1 |
| 71 | HUD cleanup + village notice board (Walker, Nov 3 12:17 AM CT): top-left first-puzzle icons only when relevant; resources, 'needs a home' list and golden leaf move off the HUD onto a painted notice board in the village that opens a big kid-friendly panel. Lantern sigils now show only near the lanterns/sign/shrine while the puzzle is unsolved (or once a lantern is lit), flash on the win, then hide; resource bar, snack counter, HUD 'needs a home'/wood alerts and the leaf season picker moved to a painted Village Board east of the village path (red ! when someone needs something; tap opens big panel: Our stuff, Friends need + one-tap fix, Season). Urgent hungry/sleepy/bored alerts stay on the HUD. Merge eab9a8d | Done/Live | 2026-11-03 | 1 |
| 72 | HUD shortcuts (Walker, Nov 3 8:57 AM CT): big HUD buttons that take you straight to the Stable and the Thief Jail | Done/Live 7c57761 (bundle index-BJflq6OX.js) | 2026-11-03 | 0.25 |
| 73 | Looks & Moves behind a settings gear (Walker, Nov 3 8:57 AM CT): a gear in the bottom-left of the Menu's Map tab opens a small panel with the Looks & Moves button (the Fly map is unchanged); shipped together with the 63 merge | Done/Live 37a9c27 (bundle index-BBBk82BQ.js) | 2026-11-03 | 0.25 |
| 74 | Thief Chase top-down art + high-speed flight (Walker, Nov 3 8:57 AM CT): each of the 23 mounts drawn from above with you riding it (wings flap, capes flutter, propeller spins, carpet ripples, jelly pulses), speed lines, cloud parallax, wind particles, motion-blur trail, wing-tip and thief contrails, banking, boosts with camera shake and a zoom pulse (HUD stays still); controls unchanged; the chosen whole-game style also paints the chase world. Merge c9c1542 (bundle index-B7TFVzgY.js) | Done/Live | 2026-11-03 | 1 |

## Walker's Nov 2 request: Sushi figurine mount (6:15 PM CT)

Walker: "For immediate implementation : Add this sushi figurine to the mounts" (photo saved as docs/refs/figurine-sushi.jpg).

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 50 | Sushi Roll Buddy mount from Walker's figurine photo: teal nori roll, bumpy rice rim, orange roe ball + cucumber discs, happy face with blush, orange stubby arms/feet; own treasure (Tiny Chopsticks, Wild Woods lunchbox), stable stall, orange cape, rice/roe ride sprinkles, wobble; works with every Looks & Moves art style and motion | Done/Live (merge ecca2fa, bundle index-Bx7AMpvE.js) | 2026-11-02 | 0.5 |

## Walker's Nov 2 request: Looks & Moves in the game (2:45 PM CT)

Walker: "lets bring in the style picker to the game, give me a clean interface where we can use arrow buttons to 'scroll' through the different styles so that we dont have to put all on the screen, similar with the motion/soundscape, also let the weather patterns in the top game loop to also select the motion/soundscape so that weather and motion matches by default". This resolves 35 and 39 (Walker picks in the game instead of in the labs; the lab previews stay up) and unblocks 38.

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 47 | In-game Art Style picker: Stable > "Looks & Moves", big ◀ ▶ arrows cycle one style at a time (Classic Glade + the Style Lab's six), shows the name, a preview, and dots; the pick restyles the flying friend you ride and is saved. WG seal on Ink and Wash unchanged (Walker undecided) | Done/Live (merge 9222d84, bundle index-BWb9fll5.js) | 2026-11-02 | 1 |
| 48 | In-game Motion & Sound picker: same arrow control over the Motion Lab's 7 motions, each with its soundscape (plays while flying or while the picker is open; theme music ducks); the flying friend bobs, sways, squashes and glides in that motion | Done/Live (merge 9222d84, bundle index-BWb9fll5.js) | 2026-11-02 | 1 |
| 49 | Weather picks the motion by default: "Auto (weather)" is the first entry and the default; the village weather picks the matching motion + soundscape (mapping documented in src/looks/looks.ts); a hand pick overrides and is saved; "Match weather" goes back to Auto | Done/Live (merge 9222d84, bundle index-BWb9fll5.js) | 2026-11-02 | 0.5 |

## Self-added polish (2026-11-01; backlog had only Walker-blocked items left; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 41 | Thief thank-you: a caught thief leaves a little thank-you snack (berries) before it goes | Done/Live 35ec13e (2026-11-01; verified in live bundle 2026-11-02) | 2026-11-01 | 0.25 |
| 42 | Thieves caught tally: the stable header shows how many sneaky thieves you've caught | Done/Live 3985950 (2026-11-01; verified in live bundle 2026-11-02) | 2026-11-01 | 0.25 |
| 43 | Paw-print trail: a thief that escapes leaves fading paw prints as it runs off | Done/Live 275245d (2026-11-02, bundle index-DMUwkfFH.js) | 2026-11-02 | 0.25 |

## Self-added polish (2026-11-02; only Walker-blocked items left; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 44 | Whoosh loop-de-loop: tapping your flying friend for a whoosh starts with a happy full loop (rider spins too; skipped under reduced motion) | Done/Live 5175ad6 | 2026-11-02 | 0.25 |
| 45 | Goodbye hearts: when you hop off, your flying friend says "Bye bye!" with a puff of hearts | Done/Live 5175ad6 | 2026-11-02 | 0.25 |
| 46 | Thief giggles: a not-yet-caught thief giggles a cheeky line ("Hee hee!", "Nope!", "Too slow!") as it scampers off | Done/Live 5175ad6 | 2026-11-02 | 0.25 |

## Self-added polish (2026-11-03; only 38 left, which awaits Walker's style pick; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 75 | More words to spell: six new big picture words (fox, egg, bug, car, owl, pie) join the Letter Easels' free play | Done, live 2026-11-03 12:43 PM CT (merge fe51e97, bundle index-DEYm3tZB.js, 200) | 2026-11-03 | 0.25 |
| 76 | Surprise things to count: Counting Board free play counts a different friendly thing each round (shells, stars, strawberries, little fish, apples, stones) | Done, live by 2026-11-03 1:03 PM CT (merge 5f6dc0b, bundle index-CHBtqbxn.js, 200) | 2026-11-03 | 0.25 |
| 77 | "Over here!": a stolen friend waiting in a cell calls out when you come close (hops, a big "Help! Over here!" bubble, a soft call), so little ones can find it | Done/Live (merge 153c59d, 2026-11-03) | 2026-11-03 | 0.25 |
| 78 | Seashell Bay hermit crabs: little crabs scuttle sideways along the beach, duck into their shells when you walk up, and wave their claws when tapped | Done/Live 2026-11-04 12:40 PM CT (merge 559531f, bundle index-D1fM8Srv.js, 200) | 2026-11-04 | 0.5 |
| 79 | Stuck hidden friend fix + "Free my friends" + last-letter glide + harder chase (Walker, Nov 3 ~7:30-8:13 PM CT): clues name the puzzle and area ("the stepping stones in Mistbirch Wood"), a pink heart on the Map/Fly map marks the cell, broken saved hiding places heal on load, a kid-safe "Free my friends" (Yes/No) in the Map tab's settings gear brings every friend home; the Letter Easel's last letter now glides into its slot before the cheer; Thief Chase ramps up (Walker 8:13 PM CT): each net that lands makes the thief +14% faster and a bit dodgier (capped at 1.8x), with a tiny "Faster!" puff. Live: merge e1c7d01, index-c6VLnB4M.js | Done (live) | 2026-11-03 | 0.5 |

## Self-added polish (2026-11-04; only 38 left, which awaits Walker's style pick; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 80 | Sky rings for flying friends: while you ride, a loop of five glowing star rings floats over the glade; fly through one for a chime and sparkles ("2 of 5!"); all five gives a happy cheer and confetti, then they come back | Done/Live 23b114f (2026-11-04, bundle index-BKM2xl4v.js) | 2026-11-04 | 0.5 |
| 81 | Tide-pool starfish in Seashell Bay: tap the starfish one by one and each shows a big number (1, 2, 3 ...) and says it, so little ones count to five; then they all twirl | Done/Live 9c45b4a (2026-11-04, bundle index-DQQNEbsQ.js) | 2026-11-04 | 0.25 |
| 82 | Fall leaf piles you can walk through: the existing Fall leaf piles now crunch when you walk (or ride) through them, not only on a tap; a bigger leaf burst, the pile lies flat, then gently heaps back up | Done/Live 7d8f40c (2026-11-04, bundle index-BpA5S73F.js) | 2026-11-04 | 0.25 |


## Self-added polish (2026-11-05; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 83 | Pond frogs on lily pads: 3–4 cute frogs on the glade pond; idle bob/blink; tap = hop + croak + splash; hop to a nearby pad occasionally; hidden in snowy themes | Done/Live d8c2441 (final bundle index-DcF6pYyJ.js) | 2026-11-05 | 0.25–0.5 |
| 84 | Village bubble wand: a soap-bubble wand by the village path; tap to blow iridescent bubbles; tap/walk into a bubble to pop with chime + sparkles | Done/Live f13c82f (final bundle index-DcF6pYyJ.js) | 2026-11-05 | 0.5 |
| 85 | Meadow petal swirl: walking or riding through Spring (and Summer) wildflower patches kicks up a short swirl of colored petals that drift and fade | Done/Live 8b1644c (final bundle index-DcF6pYyJ.js) | 2026-11-05 | 0.25 |
| 86 | Beach sandcastle: one Seashell Bay sandcastle; tap to build stages 1→2→3 with a waving flag; tide washes it back down; rebuildable | Done/Live 326cfb3 (bundle index-DcF6pYyJ.js) | 2026-11-05 | 0.25–0.5 |



## Self-added polish (2026-11-06; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 87 | Glowcap fireflies: 5–8 soft glowing fireflies drift and blink in Glowcap Grove; tap one for a bright flash + soft chime + sparkles, then it wanders off; culled off-screen; all themes | Done/Live a29dab9 (bundle index-mKutOg-b.js) | 2026-11-06 | 0.25–0.5 |
| 88 | Village birdbath: small stone birdbath by the village path (near bubble wand); 2–3 little birds splash and chirp on approach/tap, hop away and return; hidden in snowy themes | Done/Live a29dab9 (bundle index-mKutOg-b.js) | 2026-11-06 | 0.25–0.5 |
| 89 | Pinecone tumble: 4–6 tappable pinecones on Pinecone Hills slopes; tap = tumble downhill + soft knocks, respawn after a few seconds; culled off-screen; all themes | Done/Live a29dab9 (bundle index-mKutOg-b.js) | 2026-11-06 | 0.25–0.5 |
| 90 | Meadow dragonflies: 3–4 colorful dragonflies zip along Sunflower Meadow paths; idle hover + dart; tap = loop-de-loop + soft wing chime; culled off-screen; hidden in snowy themes | Done/Live a29dab9 (bundle index-mKutOg-b.js) | 2026-11-06 | 0.25–0.5 |

## Self-added polish (2026-11-07; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 91 | Village wind chimes: hanging chimes by the village path (clear of birdbath/bubble wand); gentle idle sway; tap = cascade of soft notes + sparkles; culled off-screen; hidden in snowy themes | Done/Live c32f5cd (bundle index-BGUurnUu.js) | 2026-11-07 | 0.25–0.5 |
| 92 | Glowcap puff mushrooms: 5 bouncy mushrooms around the Glowcap Grove ring (not the fairy-ring centre); tap = squash/bounce + spore puff + soft pop, then settle; all themes | Done/Live c32f5cd (bundle index-BGUurnUu.js) | 2026-11-07 | 0.25–0.5 |
| 93 | Beach seagulls: 3–4 seagulls on the Seashell Bay shore (clear of crabs/starfish/sandcastle); idle peck/bob; approach or tap = flap away then glide back; hidden in snowy themes | Done/Live c32f5cd (bundle index-BGUurnUu.js) | 2026-11-07 | 0.25–0.5 |
| 94 | Meadow bunnies: 3–4 soft bunnies along Sunflower Meadow paths (clear of dragonflies); idle nibble/hop; approach = hop away, return when far; hidden in snowy themes | Done/Live c32f5cd (bundle index-BGUurnUu.js) | 2026-11-07 | 0.25–0.5 |


## Self-added polish (2026-11-08; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 95 | Village clothesline: colorful laundry on a line near the village (clear of chimes/birdbath/bubble wand); gentle idle sway; tap = flutter + rustle + sparkles; culled; hidden in snowy themes | Done/Live 35a6ff3 (bundle index-CSo7H7aW.js) | 2026-11-08 | 0.25–0.5 |
| 96 | Pond ducks: 3–4 ducks paddling on the glade pond (clear of frogs); idle bob/paddle; tap = quack + splash and paddle away, then return; hidden in snowy themes | Done/Live 35a6ff3 (bundle index-CSo7H7aW.js) | 2026-11-08 | 0.25–0.5 |
| 97 | Hills squirrels: 3–4 squirrels along Pinecone Hills (clear of tumbling pinecones); idle nibble; tap = chatter + tail flick; approach = scamper away and return; hidden in snowy themes | Done/Live 35a6ff3 (bundle index-CSo7H7aW.js) | 2026-11-08 | 0.25–0.5 |
| 98 | Bay minnows: a school of colorful little fish in Seashell Bay shallows (clear of crabs/starfish/sandcastle/gulls); idle swim; tap = scatter then regroup; hidden in snowy themes | Done/Live 35a6ff3 (bundle index-CSo7H7aW.js) | 2026-11-08 | 0.25–0.5 |


## Self-added polish (2026-11-09; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 99 | Meadow ladybugs: 4 ladybugs north of the Sunflower Meadow path (clear of bunnies/dragonflies); idle wiggle; tap = wings open, looping flight, land again + ting; hidden in snowy themes | Done/Live d250a3b (bundle index-CbrzXu3L.js) | 2026-11-09 | 0.25 |
| 100 | Glowcap snails: 3 glowing-shell snails outside the Glowcap fairy ring (clear of puff mushrooms); slow idle creep; tap = tuck into shell, then peek out; all themes | Done/Live d250a3b (bundle index-CbrzXu3L.js) | 2026-11-09 | 0.25 |
| 101 | Village hens: 3 hens peck on the village entry lawn (clear of the sign/board); tap = cluck, flap and hop + feathers; hidden in snowy themes | Done/Live d250a3b (bundle index-CbrzXu3L.js) | 2026-11-09 | 0.25 |
| 102 | Bay turtles: 2 little sea turtles in Seashell Bay's eastern shallows (clear of minnows/gulls/crabs/starfish/sandcastle); idle paddle; tap = swim a lap + splash; hidden in snowy themes | Done/Live d250a3b (bundle index-CbrzXu3L.js) | 2026-11-09 | 0.25 |

## Self-added polish (2026-11-10; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 103 | Village goats: 2 little goats on the grass along the village's south edge (west of the entry path, clear of hens/board; the existing step cat is untouched); idle head-bob; tap = bleat + hop-and-kick; all themes | Done/Live 6f02995 (bundle index-DrObJTv2.js) | 2026-11-10 | 0.25 |
| 104 | Hills sheep: 3 fluffy sheep graze south of the Pinecone Hills path (squirrels are north); tap = soft baa + bounce with wool puffs; all themes | Done/Live 6f02995 (bundle index-DrObJTv2.js) | 2026-11-10 | 0.25 |
| 105 | Lake otters: 2 otters float on their backs on Shellwater Lake's west side (clear of pier and rowboat); tap = playful roll + splash + giggle; hidden in snowy themes (lake freezes) | Done/Live 6f02995 (bundle index-DrObJTv2.js) | 2026-11-10 | 0.25 |
| 106 | Garden mole: a molehill on the lawn south of the cottage garden with the mole's nose peeking out; tap = mole pops up, looks around, ducks back; hidden in snowy themes | Done/Live 6f02995 (bundle index-DrObJTv2.js) | 2026-11-10 | 0.25 |

## Self-added polish (2026-11-11; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 107 | Orchard hedgehogs: 2 hedgehogs snuffle beside the southern orchard path; tap = curl into a spiky ball, roll, uncurl; hidden in snowy themes (hibernating) | Done/Live e4e5943 (bundle index-Eq3gNdXF.js) | 2026-11-11 | 0.25 |
| 108 | Windmill mice: 2 field mice on the grass by the windmill; tap = squeak + happy hop with a crumb; all themes | Done/Live e4e5943 (bundle index-Eq3gNdXF.js) | 2026-11-11 | 0.25 |
| 109 | Riverside beaver: a beaver on the riverbank by the riverside path; tap = tail slap + splash; hidden in snowy themes | Done/Live e4e5943 (bundle index-Eq3gNdXF.js) | 2026-11-11 | 0.25 |
| 110 | Forest fawns: 2 spotted fawns south of the forest path; tap = ears flick + springy leap with hearts; all themes | Done/Live e4e5943 (bundle index-Eq3gNdXF.js) | 2026-11-11 | 0.25 |

## Self-added polish (2026-11-12; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 111 | Lake swans: 2 white swans glide on Shellwater Lake's south side (clear of the otters, pier and rowboat); tap = wings up + soft honk + ripple; hidden in snowy themes (lake freezes) | Done/Live 12c640b (bundle index-BIgLI6cW.js) | 2026-11-12 | 0.25 |
| 112 | Village piglets: 2 pink piglets on the grass along the village's south-west edge, west of the goats (clear of hens and the board); tap = oink + happy mud wiggle with mud splats; all themes | Done/Live 12c640b (bundle index-BIgLI6cW.js) | 2026-11-12 | 0.25 |
| 113 | Meadow bumblebees: 3 fuzzy bumblebees hover over flowers south of the Sunflower Meadow path (ladybugs are north); tap = buzzy loop-the-loop + pollen sparkles; hidden in snowy themes | Done/Live 12c640b (bundle index-BIgLI6cW.js) | 2026-11-12 | 0.25 |
| 114 | River heron: a tall grey heron stands on the river's east bank (well away from the beaver); tap = beak dip, catches a little fish, gulp + sparkle; hidden in snowy themes (flies south) | Done/Live 12c640b (bundle index-BIgLI6cW.js) | 2026-11-12 | 0.25 |
| 115 | Grove fox kits: 2 orange fox kits on the grass beside the Fairy Grove path; tap = a playful pounce + tail swish + a little yip; all themes (they look cozy in snow) | Done/Live 2465a1d (bundle index-aDjTJDq9.js) | 2026-11-13 | 0.25 |
| 116 | Hillside ponies: 2 small ponies grazing beside the Meadow-to-Hills path; tap = a happy neigh + a little prance with hearts; all themes | Done/Live 2465a1d (bundle index-aDjTJDq9.js) | 2026-11-13 | 0.25 |
| 117 | Shore kittens: 2 kittens beside the south shore path, each with a yarn ball; tap = meow + pounce on the yarn ball; all themes | Done/Live 2465a1d (bundle index-aDjTJDq9.js) | 2026-11-13 | 0.25 |
| 118 | Bay path robins: 3 robins hop on the grass north of the Seashell Bay path; tap = a hop-hop + chirp song with music notes; hidden in snowy themes (they fly south) | Done/Live 2465a1d (bundle index-aDjTJDq9.js) | 2026-11-13 | 0.25 |

## Self-added polish (2026-11-14; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 119 | Lighthouse puffins: 2 puffins on the grass by the lighthouse; tap = wing flap + happy waddle + chirp; all themes | Done/Live 15dba11 (bundle index-Drl8-Ky5.js) | 2026-11-14 | 0.25 |
| 120 | Orchard puppies: 2 puppies beside the orchard path; tap = woof + a happy spin with hearts; all themes | Done/Live 15dba11 (bundle index-Drl8-Ky5.js) | 2026-11-14 | 0.25 |
| 121 | Lake path chipmunks: 2 chipmunks beside the Shellwater Lake path; tap = cheeks puff up with an acorn + squeak; hidden in snowy themes | Done/Live 15dba11 (bundle index-Drl8-Ky5.js) | 2026-11-14 | 0.25 |
| 122 | Hills bear cub: a bear cub beside the Hills-to-Bay path (Mistbirch Wood is too thick to fit one clear of its puzzles); tap = rolls onto its back, feet up, giggly rawr; hidden in snowy themes (hibernates) | Done/Live 15dba11 (bundle index-Drl8-Ky5.js) | 2026-11-14 | 0.25 |

## Self-added polish (2026-11-15; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 123 | River raccoon kits: 2 raccoon kits beside the west river path; tap = peekaboo (paws over the mask) + a little chitter; hidden in snowy themes | Done/Live 200e661 (bundle index-CglWECD9.js) | 2026-11-15 | 0.25 |
| 124 | Bay seal pups: 2 seal pups bobbing in the Seashell Bay shallows; tap = flipper clap + happy arf + splash; all themes | Done/Live 200e661 (bundle index-CglWECD9.js) | 2026-11-15 | 0.25 |
| 125 | Hills calves: 2 spotted calves beside the Pinecone Hills path; tap = a soft moo + a happy hop with hearts; all themes | Done/Live 200e661 (bundle index-CglWECD9.js) | 2026-11-15 | 0.25 |
| 126 | Garden hummingbirds: 2 hummingbirds hovering by the cottage garden; tap = zip loop + a tiny hum; hidden in snowy themes (they fly south) | Done/Live 200e661 (bundle index-CglWECD9.js) | 2026-11-15 | 0.25 |

## Self-added polish (2026-11-16; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 127 | Bay dolphins: 2 dolphins swimming out in Seashell Bay (north side, clear of the turtles and seal pups); tap = a big leap + splash + happy whistle; all themes | Done/Live fc9604b (bundle index-QHyR99vH.js) | 2026-11-16 | 0.25 |
| 128 | Grove path donkey: a donkey beside the Fairy Grove path (north side; fox kits are south); tap = hee-haw + ear wiggle + a little kick-hop; all themes | Done/Live fc9604b (bundle index-QHyR99vH.js) | 2026-11-16 | 0.25 |
| 129 | Bay path tortoises: 2 tortoises south of the Seashell Bay path (robins are north); tap = tucks into the shell, then peeks out with a smile + boop; hidden in snowy themes (they hibernate) | Done/Live fc9604b (bundle index-QHyR99vH.js) | 2026-11-16 | 0.25 |
| 130 | Hills-to-Bay caterpillars: 2 fuzzy caterpillars on leaves beside the lower Hills-to-Bay path (the forest path is packed with tappables); tap = a happy inch-wiggle + giggle + rainbow sparkles; hidden in snowy themes | Done/Live fc9604b (bundle index-QHyR99vH.js) | 2026-11-16 | 0.25 |

## Self-added polish, batch 2 (2026-11-16; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 131 | Hillside lambs: 2 lambs beside the lower Meadow-to-Hills path (between the ponies and the sheep); tap = a tiny baa + springy pronk bounce with hearts; all themes | Done/Live 162e5d9 (bundle index-CwkqjyRp.js) | 2026-11-16 | 0.25 |
| 132 | Shore geckos: 2 little geckos sunning on rocks beside the south shore path (west side; kittens are east); tap = tongue blep + color shimmer + tiny chirp; hidden in snowy themes | Done/Live 162e5d9 (bundle index-CwkqjyRp.js) | 2026-11-16 | 0.25 |
| 133 | Hills-to-Bay llama: a fluffy llama beside the Hills-to-Bay path (west side; the bear cub and caterpillars are east); tap = a happy hum + fluffy head bob; all themes | Done/Live 162e5d9 (bundle index-CwkqjyRp.js) | 2026-11-16 | 0.25 |
| 134 | Shore path turkey: a turkey beside the south shore path near the Fairy Grove end (the forest entry by the bridge is too cramped); tap = gobble-gobble + tail fans open; all themes | Done/Live 162e5d9 (bundle index-CwkqjyRp.js) | 2026-11-16 | 0.25 |

## Self-added polish (2026-11-17; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 135 | Orchard peacock: a peacock on the grass at the orchard path's south end; tap = its big tail fans open with shimmering eye spots + a happy call; all themes | Done/Live fbed10d (bundle index-LWcQQndW.js) | 2026-11-17 | 0.25 |
| 136 | Meadow quail: 2 plump quail with bobbing topknots beside the Sunflower Meadow path; tap = a chi-ca-go call + topknot bob + a tiny scurry; hidden in snowy themes | Done/Live fbed10d (bundle index-LWcQQndW.js) | 2026-11-17 | 0.25 |
| 137 | Hills path chicks: 3 fluffy yellow chicks on the south side of the Hills path (the calves are north); tap = peep-peep + a tiny hop + a feather puff; hidden in snowy themes | Done/Live fbed10d (bundle index-LWcQQndW.js) | 2026-11-17 | 0.25 |
| 138 | Riverside porcupine: a round porcupine on the dry west side of the riverside path (away from the beaver and raccoons); tap = soft quills puff out + a sniffly snuffle + sparkles; all themes | Done/Live fbed10d (bundle index-LWcQQndW.js) | 2026-11-17 | 0.25 |

## Self-added polish (2026-11-18; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 139 | Snowy penguins: 2 penguins by the Shellwater Lake path that only come out in the snowy themes (winter, Christmas); tap = a belly slide + happy squawk + snow sparkles | Done/Live 5fa7dcb (bundle index-CYXTKYP0.js) | 2026-11-18 | 0.25 |
| 140 | Fairy Grove armadillo: a little armadillo beside the Fairy Grove path; tap = curls into a ball, rolls a bit, pops back out + boop; all themes | Done/Live 5fa7dcb (bundle index-CYXTKYP0.js) | 2026-11-18 | 0.25 |
| 141 | Hills kangaroo: a kangaroo by the start of the Pinecone Hills path (near Windmill Orchard); tap = a big boing hop and a joey peeks out of the pouch to wave; all themes | Done/Live 5fa7dcb (bundle index-CYXTKYP0.js) | 2026-11-18 | 0.25 |
| 142 | Bamboo panda: a panda munching bamboo beside the orchard path; tap = a roly-poly tumble + giggle + hearts; all themes | Done/Live 5fa7dcb (bundle index-CYXTKYP0.js) | 2026-11-18 | 0.25 |

## Self-added polish (2026-11-19; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 143 | Cuddly koala: a koala hugging a little gum tree beside the Seashell Bay path (its Glowcap Grove end); tap = a big sleepy hug-squeeze + a soft koala snore-grunt + hearts; all themes | Done/Live 8d36ce1 (bundle index-CC56twCH.js) | 2026-11-19 | 0.25 |
| 144 | Swinging sloth: a sloth hanging from a little branch beside the Fairy Grove path; tap = a slow-motion swing and a big friendly wave + a sleepy yawn sound; hidden in snowy themes | Done/Live 8d36ce1 (bundle index-CC56twCH.js) | 2026-11-19 | 0.25 |
| 145 | Lakeside capybara: a calm capybara with an orange on its head by the Shellwater Lake shore; tap = the orange bounces up and lands back + a happy bubbly hum + sparkles; all themes | Done/Live 8d36ce1 (bundle index-CC56twCH.js) | 2026-11-19 | 0.25 |
| 146 | Snowy walrus: a walrus with a wooly hat by Seashell Bay that only comes out in the snowy themes (winter, Christmas); tap = a belly wiggle + a deep honk-honk + snow sparkles | Done/Live 8d36ce1 (bundle index-CC56twCH.js) | 2026-11-19 | 0.25 |

## Self-added polish (2026-11-20; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 147 | Baby elephant: a little elephant beside the Sunflower Meadow path; tap = trunk up for a happy toot + a sprinkle of water drops; all themes | Done/Live 0f9c7b6 (bundle index-BZSWz8zA.js) | 2026-11-20 | 0.25 |
| 148 | Gentle giraffe: a giraffe by the Pinecone Hills path; tap = its long neck bends down to say hi + a soft hum + hearts; hidden in snowy themes | Done/Live 0f9c7b6 (bundle index-BZSWz8zA.js) | 2026-11-20 | 0.25 |
| 149 | Lookout meerkats: 2 meerkats near the Seashell Bay path; tap = they pop up tall on lookout + a chirpy chatter; hidden in snowy themes | Done/Live 0f9c7b6 (bundle index-BZSWz8zA.js) | 2026-11-20 | 0.25 |
| 150 | Snowy moose: a moose in a cozy scarf by the glade pond that only comes out in the snowy themes (winter, Christmas); tap = an antler shake + a deep friendly bellow + snow sparkles | Done/Live 0f9c7b6 (bundle index-BZSWz8zA.js) | 2026-11-20 | 0.25 |

## Self-added polish (2026-11-21; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 151 | Happy hippo: a little hippo on the lawn by the glade pond; tap = a giant yawn-smile + a bubbly rumble + water sparkles; hidden in snowy themes | Done/Live c55de8f (bundle index-CaVylwd1.js) | 2026-11-21 | 0.25 |
| 152 | Prancing zebra: a striped zebra by the path to Seashell Bay; tap = a happy kick-up and a whinny + sparkles; all themes | Done/Live c55de8f (bundle index-CaVylwd1.js) | 2026-11-21 | 0.25 |
| 153 | Ring-tailed lemur: a lemur near the orchard; tap = it hops and twirls its striped tail + a chirpy hoot + leaf sparkles; all themes | Done/Live c55de8f (bundle index-CaVylwd1.js) | 2026-11-21 | 0.25 |
| 154 | Snowy polar bear cub: a polar bear cub in a Christmas hat by Willow Village that only comes out in the snowy themes (winter, Christmas); tap = it rolls onto its back and waves its paws + a soft giggle-growl + snow sparkles | Done/Live c55de8f (bundle index-CaVylwd1.js) | 2026-11-21 | 0.25 |

## Self-added polish (2026-11-22; backlog empty; no Walker decision or spending needed)

A little variety from the animal batches: two small alive-world touches plus two critters.

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 155 | Glade music stones: 5 rainbow stones on the grass near the start of the glade; tap one = it bounces and plays its own happy note (pentatonic, so any order sounds nice) + a music note floats up; tap all 5 colors in a row = the stones light up in turn and play a little tune with rainbow sparkles; snow caps in snowy themes | Done/Live 4af1934 (bundle index-_keTFRla.js) | 2026-11-22 | 0.5 |
| 156 | Drifting hot-air balloon: now and then a striped hot-air balloon with a little bunny pilot drifts slowly across the sky over you; tap = a burner whoosh, it puffs up and bobs higher, the bunny waves + hearts; red-and-green stripes in snowy themes | Done/Live 4af1934 (bundle index-_keTFRla.js) | 2026-11-22 | 0.5 |
| 157 | Flower skunk: a friendly skunk with a flower behind its ear beside a glade-side path; tap = tail fluffs up and puffs out a cloud of flower petals (no stink!) + a giggly sniff; hidden in snowy themes | Done/Live 4af1934 (bundle index-_keTFRla.js) | 2026-11-22 | 0.25 |
| 158 | Snowy arctic fox: a white fox that only comes out in the snowy themes (winter, Christmas); tap = a pounce nose-first into the snow, tail wiggling + a happy yip + snow puff | Done/Live 4af1934 (bundle index-_keTFRla.js) | 2026-11-22 | 0.25 |

## Self-added polish (2026-11-23; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 159 | Baby rhino: a little rhino on the grass beside a Pinecone Hills or meadow path; tap = a happy stomp-trot and a snorty toot + a dust puff; hidden in snowy themes | Done/Live 60bf2bf (bundle index-BDXsSPDz.js) | 2026-11-23 | 0.25 |
| 160 | Toucan: a toucan with a big rainbow beak on a little perch near Fairy Grove or the orchard; tap = it flaps, tosses its beak up and calls "tok-tok" + colorful feathers; all themes | Done/Live 60bf2bf (bundle index-BDXsSPDz.js) | 2026-11-23 | 0.25 |
| 161 | Playful platypus: a platypus on the riverbank; tap = a tail-slap splash and a happy chitter + water sparkles; hidden in snowy themes | Done/Live 60bf2bf (bundle index-BDXsSPDz.js) | 2026-11-23 | 0.25 |
| 162 | Snowy cardinals: 2 red cardinals on a little snowy holly bush that only come out in the snowy themes (winter, Christmas); tap = they hop up and sing a sweet whistle + red and white sparkles | Done/Live 60bf2bf (bundle index-BDXsSPDz.js) | 2026-11-23 | 0.25 |

## Self-added polish (2026-11-24; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 163 | Red panda: a fluffy red panda by a Mistbirch Wood or Fairy Grove path; tap = it stands up tall on its back legs with its arms up (a big "surprise!") + a squeaky chirp + leaf sparkles; all themes | Done/Live 06ebf88 (bundle index-BWC1dCQd.js) | 2026-11-24 | 0.25 |
| 164 | Pelican: a pelican on the Seashell Bay shore; tap = it dips its big beak, scoops up a fish, gulps + a happy honk + water sparkles; hidden in snowy themes | Done/Live 06ebf88 (bundle index-BWC1dCQd.js) | 2026-11-24 | 0.25 |
| 165 | Wombat: a round wombat on the Pinecone Hills grass; tap = a happy little dig with dirt flying + a snuffly grunt; all themes | Done/Live 06ebf88 (bundle index-BWC1dCQd.js) | 2026-11-24 | 0.25 |
| 166 | Snowy ermine: a tiny white ermine that only comes out in the snowy themes (winter, Christmas); tap = it pops up tall out of a snow mound, looks around, dives back in + a squeaky peep + snow puff | Done/Live 06ebf88 (bundle index-BWC1dCQd.js) | 2026-11-24 | 0.25 |
| 167 | Woodpecker: a red-capped woodpecker on a tree trunk in Mistbirch Wood or by the orchard; tap = rat-a-tat-tat pecking + little wood chips + a happy call; all themes | Done/Live 5275414 (bundle index-BwwRLEzv.js) | 2026-11-24 | 0.25 |
| 168 | Lion cub: a fluffy lion cub in Sunflower Meadow; tap = a tiny "mew-roar" with its little mane fluffed up + sun sparkles; hidden in snowy themes | Done/Live 5275414 (bundle index-BwwRLEzv.js) | 2026-11-24 | 0.25 |
| 169 | Friendly octopus: a pink octopus in the Seashell Bay shallows; tap = it waves all its arms hello + bubbles + a bubbly giggle; hidden in snowy themes | Done/Live 5275414 (bundle index-BwwRLEzv.js) | 2026-11-24 | 0.25 |
| 170 | Snow leopard cub: a spotted snow leopard cub that only comes out in the snowy themes (winter, Christmas); tap = it pounces on its own long fluffy tail + a little mew + snow puff | Done/Live 5275414 (bundle index-BwwRLEzv.js) | 2026-11-24 | 0.25 |
| 171 | Baby alligator: a smiley little green alligator on the riverbank; tap = a big gentle "chomp" yawn, tail wiggle + a bubbly little grumble + water sparkles; hidden in snowy themes | Done/Live 5f4d924 (bundle index-BdnLd8fB.js) | 2026-11-25 | 0.25 |
| 172 | Baby camel: a fluffy camel calf by the Hills-to-Bay path; tap = wiggles its two humps and kicks up a sand puff + a funny "hrrumph"; hidden in snowy themes | Done/Live 5f4d924 (bundle index-BdnLd8fB.js) | 2026-11-25 | 0.25 |
| 173 | Parrot: a rainbow macaw on a little perch in Windmill Orchard; tap = flaps its wings and says "hel-lo!" (a two-note squawk) + colorful feathers; all themes | Done/Live 5f4d924 (bundle index-BdnLd8fB.js) | 2026-11-25 | 0.25 |
| 174 | Husky puppy: a fluffy husky puppy that only comes out in snowy themes (winter, Christmas); tap = sits up and does a tiny "awoo" howl, tail wagging + snow puff | Done/Live 5f4d924 (bundle index-BdnLd8fB.js) | 2026-11-25 | 0.25 |
| 175 | Seahorse: a little yellow seahorse bobbing in the Seashell Bay shallows; tap = it twirls up in a spiral + bubbles + a tinkly bubble chime; hidden in snowy themes | Done/Live 59adba6 (bundle index-CUsWePzu.js) | 2026-11-25 | 0.25 |
| 176 | Ostrich chick: a fluffy, leggy ostrich chick by the meadow/hills paths; tap = it zooms around in a quick little circle + a boingy "peep-peep" + dust puffs; hidden in snowy themes | Done/Live 59adba6 (bundle index-CUsWePzu.js) | 2026-11-25 | 0.25 |
| 177 | Baby gorilla: a cuddly baby gorilla in Glowcap Grove / Fairy Grove; tap = gentle "bum-bum-bum" chest drum with a big smile + leaf sparkles; all themes | Done/Live 59adba6 (bundle index-CUsWePzu.js) | 2026-11-25 | 0.25 |
| 178 | Yak calf in a red sweater: a shaggy yak calf that only comes out in snowy themes (winter, Christmas); tap = shakes the snow off its fluffy coat + a jingle bell + snow puff | Done/Live 59adba6 (bundle index-CUsWePzu.js) | 2026-11-25 | 0.25 |

## Self-added polish (2026-11-26; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 179 | Baby bison with a harvest-leaf garland (Thanksgiving touch): a fluffy bison calf on the Pinecone Hills grass; tap = a happy bouncy "pronk" hop + a low "mrrumph" + autumn leaves; all themes | Done/Live 8f8cbbb (bundle index-C-uX1LMp.js) | 2026-11-26 | 0.25 |
| 180 | Tiger cub: a stripy tiger cub in Glowcap Grove / Fairy Grove; tap = peekaboo (paws over its eyes, then pops out with a big grin) + a purry giggle + sparkles; all themes | Done/Live 8f8cbbb (bundle index-C-uX1LMp.js) | 2026-11-26 | 0.25 |
| 181 | Kiwi bird: a round fuzzy kiwi by the orchard or riverside paths; tap = pokes its long beak into the ground and pops up with a red berry + a "kee-wee" call + dirt puff; hidden in snowy themes | Done/Live 8f8cbbb (bundle index-C-uX1LMp.js) | 2026-11-26 | 0.25 |
| 182 | Snow monkey in a warm spring: a snow monkey soaking in a tiny steaming pool, only out in snowy themes (winter, Christmas); tap = a happy splash and wave + "ook-ook" + steam puffs | Done/Live 8f8cbbb (bundle index-C-uX1LMp.js) | 2026-11-26 | 0.25 |
| 183 | Chameleon: a little chameleon on a branch in Fairy Grove or the orchard; tap = it changes to rainbow colors + a tongue flick + a "bloop"; hidden in snowy themes | Done/Live afb2830 (bundle index-WGa-NEHY.js) | 2026-11-26 | 0.25 |
| 184 | Guinea pig: a round guinea pig on a lawn by the village or glade; tap = happy "popcorn" hops + "wheek-wheek" + hearts; all themes | Done/Live afb2830 (bundle index-WGa-NEHY.js) | 2026-11-26 | 0.25 |
| 185 | Pufferfish: a little pufferfish in the Seashell Bay shallows; tap = it puffs up round and spiky-soft, then shrinks back + a "pwoomp" + bubbles; hidden in snowy themes | Done/Live afb2830 (bundle index-WGa-NEHY.js) | 2026-11-26 | 0.25 |
| 186 | Pika in a tiny scarf: a round little pika that only comes out in snowy themes (winter, Christmas); tap = an "eep!" squeak, holds up a little hay bundle + snow puff | Done/Live afb2830 (bundle index-WGa-NEHY.js) | 2026-11-26 | 0.25 |

## Self-added polish (2026-11-27; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 187 | Quokka: a smiley little quokka on a lawn by the village or glade paths; tap = the world's biggest smile + a happy hop + "hee-hee" chirp + hearts; all themes | Done/Live 533f472 (bundle index-DBW0keGv.js) | 2026-11-27 | 0.25 |
| 188 | Axolotl: a pink axolotl peeking out of Shellwater Lake; tap = it wiggles its frilly gills, waves a tiny hand + a bubbly "blip-blip" + bubbles; hidden in snowy themes (lake is frozen) | Done/Live 533f472 (bundle index-DBW0keGv.js) | 2026-11-27 | 0.25 |
| 189 | Baby anteater: a fluffy anteater pup by the orchard or hills paths (off the dirt); tap = it sniffs along with its long nose, then sneezes "achoo!" + a little dust puff; hidden in snowy themes | Done/Live 533f472 (bundle index-DBW0keGv.js) | 2026-11-27 | 0.25 |
| 190 | Lynx kitten in a Christmas hat: a tufty-eared lynx kitten that only comes out in snowy themes (winter, Christmas); tap = it pounces into the snow and pops back out + a "mrrp!" + snow puff | Done/Live 533f472 (bundle index-DBW0keGv.js) | 2026-11-27 | 0.25 |
| 191 | Baby tapir: a little striped-and-spotted tapir calf by the river or grove paths (off the dirt); tap = wiggles its tiny trunk-nose and does a happy bounce + a whistly "squeak" + leaves; hidden in snowy themes | Done/Live 26a4b67 (bundle index-DN2Wnw6G.js) | 2026-11-27 | 0.25 |
| 192 | Hamster: a round golden hamster on a lawn by the village or meadow paths; tap = stuffs a sunflower seed in its cheeks (cheeks puff up big) + "nom-nom" + sparkles; all themes | Done/Live 26a4b67 (bundle index-DN2Wnw6G.js) | 2026-11-27 | 0.25 |
| 193 | Manatee: a gentle gray manatee in the Seashell Bay shallows; tap = rolls over to show its belly and blows a bubble + a low "mmm-hmm" hum + bubbles; hidden in snowy themes | Done/Live 26a4b67 (bundle index-DN2Wnw6G.js) | 2026-11-27 | 0.25 |
| 194 | Wolf pup in a red scarf: a fluffy gray wolf pup that only comes out in snowy themes (winter, Christmas); tap = tosses a little snowball up and catches it + "yip-yip!" + snow puff | Done/Live 26a4b67 (bundle index-DN2Wnw6G.js) | 2026-11-27 | 0.25 |

## Self-added polish (2026-11-28; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 195 | Ferret: a playful ferret on a lawn by the meadow / lake / shore paths; tap = a bouncy sideways "happy dance" + a "dook-dook" chuckle + sparkles; all themes | Done/Live 4fff6f5 (bundle index-Cv2ee154.js) | 2026-11-28 | 0.25 |
| 196 | Baby whale: a little blue whale calf in the Seashell Bay shallows; tap = it spouts a water fountain + a soft "woo-oo" whale song + water sparkles; hidden in snowy themes | Done/Live 4fff6f5 (bundle index-Cv2ee154.js) | 2026-11-28 | 0.25 |
| 197 | Pangolin: a little scaly pangolin off the dirt by the orchard / hills paths; tap = it curls up into a ball, rolls a tiny bit, then pops back open + "pip-pip" + leaves; hidden in snowy themes | Done/Live 4fff6f5 (bundle index-Cv2ee154.js) | 2026-11-28 | 0.25 |
| 198 | Ptarmigan in a tiny red scarf: a plump white snow bird that only comes out in snowy themes (winter, Christmas); tap = it fluffs up round and does a happy "kurr-kurr" + snow puff | Done/Live 4fff6f5 (bundle index-Cv2ee154.js) | 2026-11-28 | 0.25 |
| 199 | Baby okapi: a stripy-legged okapi calf off the dirt by the grove / forest paths; tap = it licks its own ear with its long tongue + a giggly hum + leaves; hidden in snowy themes | Done/Live ded6c84 (bundle index-Y6vxgOh6.js) | 2026-11-28 | 0.25 |
| 200 | Sugar glider: a tiny sugar glider on a little stump by the forest / orchard paths; tap = it leaps up and glides down in a swoop, arms spread wide + a "chirr" + sparkles; all themes | Done/Live ded6c84 (bundle index-Y6vxgOh6.js) | 2026-11-28 | 0.25 |
| 201 | Cheetah cub: a fuzzy spotted cheetah cub in Sunflower Meadow; tap = a zippy zoom back and forth + a chirpy "chirp-chirp" (cheetahs chirp!) + dust puffs; hidden in snowy themes | Done/Live ded6c84 (bundle index-Y6vxgOh6.js) | 2026-11-28 | 0.25 |
| 202 | Snowshoe hare in a striped hat: a white hare with big snowshoe feet that only comes out in snowy themes (winter, Christmas); tap = thump-thump with its big feet, then a high hop + snow puff | Done/Live ded6c84 (bundle index-Y6vxgOh6.js) | 2026-11-28 | 0.25 |

## Self-added polish (2026-11-29; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 203 | Fennec fox kit: a sandy fox kit with giant ears on a lawn by the meadow / orchard paths; tap = its big ears wiggle and it does a happy bounce + a squeaky "yip-yip" + sparkles; all themes | Done/Live 3dc7249 (bundle index-D9B8k83J.js) | 2026-11-29 | 0.25 |
| 204 | Owlet on a stump: a fluffy baby owl on a little stump by the forest / grove paths; tap = it turns its head right round and back + a soft "hoo-hoo" + feathers; all themes | Done/Live 3dc7249 (bundle index-D9B8k83J.js) | 2026-11-29 | 0.25 |
| 205 | Sea turtle hatchling: a tiny sea turtle on the sand by the Seashell Bay / shore paths; tap = it waves both flippers and scoots a little toward the water + a "pip-pip" + water sparkles; hidden in snowy themes | Done/Live 3dc7249 (bundle index-D9B8k83J.js) | 2026-11-29 | 0.25 |
| 206 | Musk ox calf in a scarf: a shaggy musk ox calf that only comes out in snowy themes (winter, Christmas), off the dirt; tap = it shakes the snow off its shaggy coat + a low "mrrh" + snow puff | Done/Live 3dc7249 (bundle index-D9B8k83J.js) | 2026-11-29 | 0.25 |
| 207 | Baby badger: a stripy-faced badger cub off the dirt by the forest / hills paths; tap = it digs a little hole with dirt flying, then pops its head up + a "chitter" + dirt puff; hidden in snowy themes | Done/Live 5891588 (bundle index-BFISiDJL.js) | 2026-11-29 | 0.25 |
| 208 | Baby bat: a little fruit bat hanging upside down from its own branch in Glowcap Grove; tap = it flaps its wings open and flips right side up, then hangs back down + a tiny "eep-eep" + sparkles; all themes | Done/Live 5891588 (bundle index-BFISiDJL.js) | 2026-11-29 | 0.25 |
| 209 | Prairie dog: a prairie dog peeking from its burrow mound in Sunflower Meadow; tap = it stands up tall and does a "jump-yip" + dust puff; hidden in snowy themes | Done/Live 5891588 (bundle index-BFISiDJL.js) | 2026-11-29 | 0.25 |
| 210 | Snow bunting in a red hat: a little white snow bird that only comes out in snowy themes; tap = it hops and sings a trilly song + music notes + snow puff. Also: nudge the Windmill Orchard kiwi clear of the orchard tree trunks | Done/Live 5891588 (bundle index-BFISiDJL.js) | 2026-11-29 | 0.25 |

## Self-added polish (2026-11-30; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 211 | Baby orangutan: a fluffy orange baby orangutan on its own little stump in Glowcap Grove; tap = it scratches its head, then claps its long arms above its head + an "ooh-ooh" + leaves; all themes | Done/Live 1e01273 (bundle index-DfQNEphi.js) | 2026-11-30 | 0.25 |
| 212 | Baby opossum: a little gray opossum in the Windmill Orchard grass; tap = it flops over pretending to sleep, then pops back up with a grin + a soft "chirr" + sparkles; hidden in snowy themes | Done/Live 1e01273 (bundle index-DfQNEphi.js) | 2026-11-30 | 0.25 |
| 213 | Kingfisher on a post: a bright blue-and-orange kingfisher on a little post at the edge of Shellwater Lake; tap = it dives with a splash and pops back up holding a tiny fish + a rattly call + water drops; hidden in snowy themes (the lake freezes) | Done/Live 1e01273 (bundle index-DfQNEphi.js) | 2026-11-30 | 0.25 |
| 214 | Baby narwhal in a Santa hat: a little narwhal that only comes out in snowy themes, bobbing in Seashell Bay; tap = it pops up and spins with its swirly tusk + a squeaky "eee" + water sparkles | Done/Live 1e01273 (bundle index-DfQNEphi.js) | 2026-11-30 | 0.25 |
| 215 | Baby chinchilla: a round, fluffy chinchilla on the woodland grass at the south edge of Glowcap Grove (Mistbirch Wood had no clear spot); tap = it rolls in a little dust bath and fluffs up extra round + a squeak + dust puff; hidden in snowy themes | Done/Live 4c28d67 (bundle index-C8PTVduo.js) | 2026-11-30 | 0.25 |
| 216 | Warthog piglet: a little warthog on the grass by the south shore road toward Glowcap Grove, off the dirt (Sunflower Meadow had no roomy spot); tap = it trots in a happy circle with its tail straight up + an "oink-grunt" + dust puffs; hidden in snowy themes | Done/Live 4c28d67 (bundle index-C8PTVduo.js) | 2026-11-30 | 0.25 |
| 217 | Roadrunner: a speedy roadrunner on the open grass between Pinecone Hills and Seashell Bay; tap = it zooms off in a dust trail and zooms back + a "meep-meep" coo + dust puffs; hidden in snowy themes | Done/Live 4c28d67 (bundle index-C8PTVduo.js) | 2026-11-30 | 0.25 |
| 218 | Lemming in a red hat: a tiny round lemming that only comes out in snowy themes; tap = it pops out of its snow tunnel and does a little spin + a squeak + snow puff | Done/Live 4c28d67 (bundle index-C8PTVduo.js) | 2026-11-30 | 0.25 |

## Self-added polish (2026-12-01; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 219 | Flamingo: a pink flamingo wading in the Seashell Bay shallows; tap = it flaps its pink wings and does a one-leg twirl + a honky "hronk" + pink sparkles; hidden in snowy themes | Done/Live dce0929 (bundle index-BHBmYadV.js) | 2026-12-01 | 0.25 |
| 220 | Baby jellyfish: a little see-through jellyfish bobbing in Seashell Bay; tap = it pulses up and glows rainbow colors + a bubbly "bloop" + water sparkles; all themes (the bay never freezes) | Done/Live dce0929 (bundle index-BHBmYadV.js) | 2026-12-01 | 0.25 |
| 221 | Cockatoo on a stump: a white cockatoo with a yellow crest on its own little stump by the orchard path in Sunflower Meadow; tap = its crest pops up and it bobs a little head-dance + a squawky "hello!" + music notes; all themes | Done/Live dce0929 (bundle index-BHBmYadV.js) | 2026-12-01 | 0.25 |
| 222 | Snow gosling in a red scarf: a fluffy gray baby goose that only comes out in snowy themes; tap = it flaps its little wings and honks + snow puff | Done/Live dce0929 (bundle index-BHBmYadV.js) | 2026-12-01 | 0.25 |
| 223 | Baby dino in an egg: a little green triceratops peeking out of a spotted egg on the open grass between Pinecone Hills and Seashell Bay; tap = it pops right out of its egg and does a tiny "rawr!" + eggshell sparkles; all themes | Done/Live f023b3e (bundle index-ByJqOl9e.js) | 2026-12-01 | 0.25 |
| 224 | Koi fish: an orange-and-white koi swimming in Shellwater Lake; tap = it leaps out of the water in an arc with a splash + a "plip" + water drops; hidden in snowy themes (the lake freezes) | Done/Live f023b3e (bundle index-ByJqOl9e.js) | 2026-12-01 | 0.25 |
| 225 | Bluebird in a birdhouse: a little birdhouse on a post by the path in Glowcap Grove; tap = a baby bluebird pops out of the round door and sings + music notes; all themes | Done/Live f023b3e (bundle index-ByJqOl9e.js) | 2026-12-01 | 0.25 |
| 226 | Baby yeti in a scarf: a fluffy white baby yeti that only comes out in snowy themes; tap = it tosses a snowball up, catches it and giggles + snow puff | Done/Live f023b3e (bundle index-ByJqOl9e.js) | 2026-12-01 | 0.25 |

## Self-added polish (2026-12-02; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 227 | Baby shark: a friendly little gray shark with a big smile swimming in Seashell Bay; tap = it pops up and does a happy chomp-chomp dance + a "doo-doo" tune + bubbles; all themes (the bay never freezes) | Done/Live ea8aaee (bundle index-gSHmifu9.js) | 2026-12-02 | 0.25 |
| 228 | Baby iguana on a sunny rock: a little green iguana sunbathing on its own rock on the grass in Glowcap Grove; tap = it does head-bob push-ups and puffs out its orange chin + sparkles; hidden in snowy themes | Done/Live ea8aaee (bundle index-gSHmifu9.js) | 2026-12-02 | 0.25 |
| 229 | Stork chick in a nest: a twiggy nest on a tall post by the Glowcap Grove path; tap = a fluffy stork chick stands up, flaps and clatters its beak + music notes; all themes | Done/Live ea8aaee (bundle index-gSHmifu9.js) | 2026-12-02 | 0.25 |
| 230 | Baby mammoth in a red scarf: a woolly baby mammoth that only comes out in snowy themes, on the snow between Pinecone Hills and Seashell Bay; tap = it lifts its trunk and sprays a little fountain of snow + a happy toot + snow sparkles | Done/Live ea8aaee (bundle index-gSHmifu9.js) | 2026-12-02 | 0.25 |
| 231 | Rooster on a fence post: a proud little rooster on a short fence post on the open grass between Pinecone Hills and Seashell Bay; tap = it puffs up, flaps and stretches its neck to crow "cock-a-doodle-doo!" + music notes; all themes | Done/Live 2175119 (bundle index-C3G4Mac0.js) | 2026-12-02 | 0.25 |
| 232 | Baby hyena: a spotted baby hyena on the open grass toward Pinecone Hills; tap = it giggles and rolls on its back kicking its little legs + sparkles; hidden in snowy themes | Done/Live 2175119 (bundle index-C3G4Mac0.js) | 2026-12-02 | 0.25 |
| 233 | Sleepy dormouse in a grass nest: a tiny golden dormouse curled up asleep in a woven grass nest by a path at the south edge of Glowcap Grove; tap = it wakes, stretches up with a big yawn and snuggles back down + sparkles; all themes | Done/Live 2175119 (bundle index-C3G4Mac0.js) | 2026-12-02 | 0.25 |
| 234 | Baby harp seal in a Santa hat: a fluffy white seal pup that only comes out in snowy themes, on the snow by Seashell Bay; tap = it flops on its back and makes a little snow angel with its flippers + a soft coo + snow sparkles | Done/Live 2175119 (bundle index-C3G4Mac0.js) | 2026-12-02 | 0.25 |

## Self-added polish (2026-12-03; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 235 | Grasshopper on a grass stalk: a little green grasshopper on a tall grass stalk in the meadow grass; tap = it does a big boing hop and chirps + sparkles; hidden in snowy themes | Done/Live ed5db68 (bundle index-pzdqKFoc.js) | 2026-12-03 | 0.25 |
| 236 | Baby tarsier on a stump: a tiny tarsier with giant round eyes on its own little stump by a Glowcap Grove path; tap = it blinks its huge eyes and swivels its head around + sparkles; all themes | Done/Live ed5db68 (bundle index-pzdqKFoc.js) | 2026-12-03 | 0.25 |
| 237 | Baby crayfish: a little red crayfish in the Shellwater Lake shallows; tap = it pops up waving its little claws + bubbles; hidden in snowy themes (the lake freezes) | Done/Live ed5db68 (bundle index-pzdqKFoc.js) | 2026-12-03 | 0.25 |
| 238 | Baby wolverine in a red hat: a fluffy brown baby wolverine that only comes out in snowy themes; tap = it digs a little snow tunnel in a spray of snow and pops back up + snow sparkles | Done/Live ed5db68 (bundle index-pzdqKFoc.js) | 2026-12-03 | 0.25 |
| 239 | Baby aardvark: a pink-gray baby aardvark with big ears on the open grass; tap = it snuffles its long nose along the ground and wiggles its ears + sparkles; hidden in snowy themes | Done/Live 2f27ab4 (bundle index-CWqIfhMh.js) | 2026-12-03 | 0.25 |
| 240 | Raven on a fence post: a glossy black raven on a short post by a path; tap = it caws and proudly shows off a shiny button + sparkles; all themes | Done/Live 2f27ab4 (bundle index-CWqIfhMh.js) | 2026-12-03 | 0.25 |
| 241 | Baby beluga: a smiley white baby beluga in Seashell Bay; tap = it pops up and blows a happy bubble ring + bubbles; all themes (the bay never freezes) | Done/Live 2f27ab4 (bundle index-CWqIfhMh.js) | 2026-12-03 | 0.25 |
| 242 | Baby elk in a red scarf: a spotted baby elk that only comes out in snowy themes; tap = it prances and kicks up the snow + snow sparkles | Done/Live 2f27ab4 (bundle index-CWqIfhMh.js) | 2026-12-03 | 0.25 |

## Self-added polish (2026-12-04; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 243 | Baby kookaburra on a stump: a fluffy brown-and-white baby kookaburra on its own little stump by a woodland or orchard path; tap = it throws its head back and laughs "kook-kook-ka-ka!" + music notes; all themes | Done/Live 358732c (bundle index-BYcMd9EX.js) | 2026-12-04 | 0.25 |
| 244 | Little clam with a pearl: a stripy pink clam in the Shellwater Lake shallows; tap = it opens wide and shows off a shiny pearl + a soft "pop" + sparkles and bubbles; hidden in snowy themes (the lake freezes) | Done/Live 358732c (bundle index-BYcMd9EX.js) | 2026-12-04 | 0.25 |
| 245 | Baby gazelle: a little striped gazelle on the open grass, off the dirt paths; tap = it pronks, boing-boing straight up on all four legs + a tiny bleat + sparkles; hidden in snowy themes | Done/Live 358732c (bundle index-BYcMd9EX.js) | 2026-12-04 | 0.25 |
| 246 | Baby orca in a Santa hat: a little black-and-white orca that only comes out in snowy themes, swimming in Seashell Bay; tap = it leaps up with a splash + a squeaky whistle + water sparkles | Done/Live 358732c (bundle index-BYcMd9EX.js) | 2026-12-04 | 0.25 |
| 247 | Goldfinch on a sunflower: a bright yellow goldfinch on a tall sunflower in the meadow; tap = it hops and sings a sweet song while seeds sprinkle down + sparkles; hidden in snowy themes | Done/Live 8d21bfe (bundle index-BufpiOwW.js) | 2026-12-04 | 0.25 |
| 248 | Baby manta ray: a little smiley manta ray gliding in Seashell Bay; tap = it flaps its wide wing-fins and flips up out of the water + a whooshy "wub" + splash; all themes (the bay never freezes) | Done/Live 8d21bfe (bundle index-BufpiOwW.js) | 2026-12-04 | 0.25 |
| 249 | Baby hornbill on a log: a baby hornbill with a big yellow beak on a little log by a woodland path; tap = it bobs its big beak and tosses a berry up and catches it + a honky call + sparkles; all themes | Done/Live 8d21bfe (bundle index-BufpiOwW.js) | 2026-12-04 | 0.25 |
| 250 | Baby marmot in a red hat: a round little marmot that only comes out in snowy themes; tap = it whistles and does a belly-slide down its little snow bump + snow sparkles | Done/Live 8d21bfe (bundle index-BufpiOwW.js) | 2026-12-04 | 0.25 |

## Self-added polish (2026-12-05; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 251 | Baby echidna: a little spiky brown echidna with a long snout on the open grass; tap = it curls up into a spiky ball and rolls a little, then uncurls with a sniff + sparkles; hidden in snowy themes | Done/Live f7521ae (bundle index-DPpm6dQD.js) | 2026-12-05 | 0.25 |
| 252 | Lovebirds on a perch: two little green-and-peach lovebirds on a short perch post by a path; tap = they snuggle cheek to cheek and a heart pops up + chirpy kisses + sparkles; all themes | Done/Live f7521ae (bundle index-DPpm6dQD.js) | 2026-12-05 | 0.25 |
| 253 | Baby loon on Shellwater Lake: a speckled baby loon floating on the lake; tap = it dives under and pops back up with a tiny fish + a wobbly loon call + splash; hidden in snowy themes (the lake freezes) | Done/Live f7521ae (bundle index-DPpm6dQD.js) | 2026-12-05 | 0.25 |
| 254 | Saint Bernard puppy with a cocoa barrel: a fluffy puppy with a red bow and a tiny barrel that only comes out in snowy themes; tap = it shakes the snow off its fur, wags and gives a happy "woof!" + snow sparkles | Done/Live f7521ae (bundle index-DPpm6dQD.js) | 2026-12-05 | 0.25 |
| 255 | Clownfish in Seashell Bay: a little orange-and-white clownfish by a soft pink anemone; tap = it zips out in a happy loop and pops back into its anemone + bubbles; all themes (the bay never freezes) | Done/Live 9ab847f (bundle index-BsCQCw2I.js) | 2026-12-05 | 0.25 |
| 256 | Baby emu: a fluffy striped baby emu on the open grass, off the dirt paths; tap = it fluffs up and does a happy little stompy dance + a drummy "boom-boom" + sparkles; hidden in snowy themes | Done/Live 9ab847f (bundle index-BsCQCw2I.js) | 2026-12-05 | 0.25 |
| 257 | Baby kinkajou on a branch: a honey-gold baby kinkajou on a little branch post by a path; tap = it hangs upside down by its tail and swings + squeaky chirps + sparkles; all themes | Done/Live 9ab847f (bundle index-BsCQCw2I.js) | 2026-12-05 | 0.25 |
| 258 | Pallas's cat kitten in a scarf: a round fluffy gray kitten with a red scarf that only comes out in snowy themes; tap = it puffs up its fur extra-fluffy, makes a silly face, then purrs + snow sparkles | Done/Live 9ab847f (bundle index-BsCQCw2I.js) | 2026-12-05 | 0.25 |

## Self-added polish (2026-12-06; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 259 | Baby numbat: a little striped red-brown numbat with a bushy tail on the open grass, off the dirt paths; tap = it pops up tall on its back legs, fluffs its bushy tail and sniffs for ants + a snuffly squeak + sparkles; hidden in snowy themes | Done/Live 14f1404 (bundle index-CG5t1VhJ.js) | 2026-12-06 | 0.25 |
| 260 | Leafy sea dragon in Seashell Bay: a tiny yellow-green sea dragon with leafy frills, bobbing by some seaweed; tap = it twirls round in a happy spin + bubbles + a soft bubbly chime; all themes (the bay never freezes) | Done/Live 14f1404 (bundle index-CG5t1VhJ.js) | 2026-12-06 | 0.25 |
| 261 | Baby gibbon on a branch post: a fluffy cream baby gibbon with long arms on a little branch post by a path; tap = it swings all the way round the branch by one arm + a happy "whoop-whoop!" + sparkles; all themes | Done/Live 14f1404 (bundle index-CG5t1VhJ.js) | 2026-12-06 | 0.25 |
| 262 | Baby crane in a red scarf: a fluffy red-crowned crane chick that only comes out in snowy themes; tap = it spreads its wings and does a hoppy snow dance + a trumpety little call + snow sparkles | Done/Live 14f1404 (bundle index-CG5t1VhJ.js) | 2026-12-06 | 0.25 |
| 263 | Baby jerboa: a tiny sandy jerboa with big ears and a long tufted tail on the open grass, off the dirt paths; tap = it does a big boing-boing kangaroo hop + a squeaky "peep" + sparkles; hidden in snowy themes | Done/Live 6aa78de (bundle index-SqgE54S0.js) | 2026-12-06 | 0.25 |
| 264 | Baby nautilus in Seashell Bay: a little stripy-shelled nautilus bobbing in the water; tap = it jets backward with a whoosh and spins its shell + bubbles; all themes (the bay never freezes) | Done/Live 6aa78de (bundle index-SqgE54S0.js) | 2026-12-06 | 0.25 |
| 265 | Baby tamarin on a stump: a golden lion tamarin with a fluffy orange mane on a little stump by a path; tap = it does a little backflip and chatters + sparkles; all themes | Done/Live 6aa78de (bundle index-SqgE54S0.js) | 2026-12-06 | 0.25 |
| 266 | Baby ibex in a red scarf: a little ibex kid with tiny curved horns that only comes out in snowy themes, on a snowy rock; tap = it hops up on top of its rock and bleats + snow sparkles | Done/Live 6aa78de (bundle index-SqgE54S0.js) | 2026-12-06 | 0.25 |

## Self-added polish (2026-12-07; backlog empty; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 267 | Baby mongoose: a little stripy grey-brown mongoose on the open grass, off the dirt paths; tap = it pops up tall on its back legs to look around and does a little drum-roll chitter + sparkles; hidden in snowy themes | Done/Live 67264b4 (bundle index-nHGu-KFc.js) | 2026-12-07 | 0.25 |
| 268 | Baby cuttlefish in Seashell Bay: a tiny round cuttlefish with wiggly fins bobbing in the water; tap = it flashes rainbow colors and squirts a puff of bubbles + a sparkly bloop; all themes (the bay never freezes) | Done/Live 67264b4 (bundle index-nHGu-KFc.js) | 2026-12-07 | 0.25 |
| 269 | Baby coati on a stump: a ring-tailed coati with a long wiggly nose on a little stump by a path; tap = it stands up and waves its tall stripy tail + a chittery squeak + sparkles; all themes | Done/Live 67264b4 (bundle index-nHGu-KFc.js) | 2026-12-07 | 0.25 |
| 270 | Baby reindeer in a red scarf: a little reindeer calf with a jingle bell that only comes out in snowy themes; tap = its nose lights up glowing red and its bell jingles + snow sparkles | Done/Live 67264b4 (bundle index-nHGu-KFc.js) | 2026-12-07 | 0.25 |
| 271 | Baby bilby: a little blue-grey bilby with giant bunny ears on the open grass, off the dirt paths; tap = it wiggles its big ears and does a happy hop-spin + a soft squeak + sparkles; hidden in snowy themes | Done/Live 470b617 (bundle index-CCXSwfyS.js) | 2026-12-07 | 0.25 |
| 272 | Baby angelfish in Seashell Bay: a yellow-and-blue striped angelfish; tap = it swims a happy loop and blows a heart bubble + a bubbly chime; all themes (the bay never freezes) | Done/Live 470b617 (bundle index-CCXSwfyS.js) | 2026-12-07 | 0.25 |
| 273 | Canary on a perch: a little yellow canary on a short perch post by a path; tap = it puffs up and sings a trilly song with music notes floating up + sparkles; all themes | Done/Live 470b617 (bundle index-CCXSwfyS.js) | 2026-12-07 | 0.25 |
| 274 | Samoyed puppy in a red hat: a fluffy white smiley puppy that only comes out in snowy themes; tap = it flops on its back and wiggles in the snow, then hops up with a happy "arf!" + snow sparkles | Done/Live 470b617 (bundle index-CCXSwfyS.js) | 2026-12-07 | 0.25 |

## Self-added polish (2026-12-08; backlog empty at start; no Walker decision or spending needed)

| Order | Task | Status | ETA live | Estimate (dev days) |
|---|---|---|---|---|
| 275 | Baby quoll: a little brown quoll with white polka dots on the open grass, off the dirt paths; tap = it chases its own tail in a dizzy spin + a tiny chirp + sparkles; hidden in snowy themes | Done/Live 265d9fa (bundle index-Bp7YLRZp.js) | 2026-12-08 | 0.25 |
| 276 | Sea bunny in Seashell Bay: a fluffy little white sea slug with tiny black bunny ears bobbing in the water; tap = it wiggles its ears and glows soft rainbow + a bubbly giggle; all themes (the bay never freezes) | Done/Live 265d9fa (bundle index-Bp7YLRZp.js) | 2026-12-08 | 0.25 |
| 277 | Budgie on a perch: a little green-and-yellow budgie on a short perch post by a path; tap = it bobs its head and does a happy side-step dance + chattery chirps + sparkles; all themes | Done/Live 265d9fa (bundle index-Bp7YLRZp.js) | 2026-12-08 | 0.25 |
| 278 | Shiba Inu puppy in a knitted sweater: a red-gold smiley puppy that only comes out in snowy themes; tap = it does zoomies in a little circle through the snow + a happy "awoo" + snow sparkles | Done/Live 265d9fa (bundle index-Bp7YLRZp.js) | 2026-12-08 | 0.25 |
| 279 | Baby dik-dik: a tiny big-eyed antelope on the open grass, off the dirt paths; tap = it does three springy boing hops + a squeaky "zik-zik" + sparkles; hidden in snowy themes | Done/Live e7ec71a (bundle index-B2B6gZWy.js) | 2026-12-08 | 0.25 |
| 280 | Baby sunfish in Seashell Bay: a round silvery mola with tall fins; tap = it flops onto its side and waves a fin hello, then rights itself + a bloopy hum; all themes | Done/Live e7ec71a (bundle index-B2B6gZWy.js) | 2026-12-08 | 0.25 |
| 281 | Baby bushbaby on a stump: a fluffy galago with huge round eyes on its own little stump; tap = its eyes go extra-wide and it leaps up high and lands + a squeaky chirp + sparkles; all themes | Done/Live e7ec71a (bundle index-B2B6gZWy.js) | 2026-12-08 | 0.25 |
| 282 | Baby Arctic ground squirrel in earmuffs: only comes out in snowy themes; tap = it pats a little snowball and tosses it up, catching it again + snow sparkles | Done/Live e7ec71a (bundle index-B2B6gZWy.js) | 2026-12-08 | 0.25 |
| 283 | Baby tenrec: a little stripy yellow-and-black tenrec on the open grass, off the dirt paths; tap = its quills stand up and rattle like a tiny maraca + sparkles; hidden in snowy themes | Done/Live c778d2c (bundle index-3zd85G_d.js) | 2026-12-08 | 0.25 |
| 284 | Baby dumbo octopus in Seashell Bay: a round pink octopus with big ear-fins; tap = it flaps its ear-fins and floats up + a floaty hum; all themes (the bay never freezes) | Done/Live c778d2c (bundle index-3zd85G_d.js) | 2026-12-08 | 0.25 |
| 285 | Rainbow lorikeet on a perch: a blue-headed rainbow lorikeet on a short perch post; tap = it fluffs up all its rainbow feathers and bobs + bright chirps + sparkles; all themes | Done/Live c778d2c (bundle index-3zd85G_d.js) | 2026-12-08 | 0.25 |
| 286 | Corgi puppy in a green scarf: only comes out in snowy themes; tap = it sploots flat in the snow and wiggles, then hops up with a happy "boof" + snow sparkles | Done/Live c778d2c (bundle index-3zd85G_d.js) | 2026-12-08 | 0.25 |

## Recently done

- 21: Real-iPad FPS check and tuning. Done 2026-10-27, Walker said the playtest went OK.
- 22: Per-theme chimes. Live 497f538.
- 23: Photo mode camera button. Live 592b1af.
- 24: Wild Woods critters cheer when the carrier is found. Live 55c13e6.
- 25: Idle villager stretch/yawn/wave. Live 9dc3d3b.
- Earlier tasks (1 to 20, 11.x to 13.2): shipped, see /workspace/fleet/archive/notion/ (read-only archive) and /workspace/resources/willowmere-glade/log.md.

Session log: /workspace/resources/willowmere-glade/log.md
