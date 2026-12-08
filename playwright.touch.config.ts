import { defineConfig } from '@playwright/test';

// iPad touch run against the single-file build over file:// (no server needed).
export default defineConfig({
  testDir: './tests',
  testMatch: /(touch|world|village|seq|reset|wild|wild-combat|harvest|fruit|entry|whatsnew|mount|mount-picker|mood|wild-unlocks|halloween|pumpkin-default|wild-walk|scarf-coat|spring|care|stones|trail|feedfriend|berries|move|fall|mount-lunchbox|mount-steer|christmas|christmas-reindeer|christmas-props|christmas-wild|pinch-zoom|hud-board|random-start|fast-travel|boat|wardrobe|map|treasures|fish|stable|exit-move|interior|kitchen|workshop|workshop-tools|mounts-fun|rooms|winter|summer|theme-mounts|tap-audit|ice-fishing|village-dress|weather|villager-cheers|season-cull|lunchbox-pointer|pinch-center|build-tray|interior-art|interior-props|mount-fx|zoom-hint|theme-chime|photo-mode|wild-cheer|village-idle|hero-joy|hero-hum|dandelions|snow-prints|snow-angel|puddles|kite|pinwheels|food-flyers|capes|mounts-page|mount-thief|looks|sushi|thief-crew|thief-jail|jailbreak|worker-quiet|thief-chase|world-expand|spell|numbers|alive|hud-shortcuts|whole-style|chase-art|spell-words|count-things|cell-call|bay-crabs|hide-rescue|sky-rings|starfish|leaf-piles|sky-view|frogs|bubbles|petal-swirl|sandcastle|fireflies|birdbath|pinecones|dragonflies|chimes|puffshrooms|seagulls|bunnies|clothesline|ducks|squirrels|minnows|little-life|little-life-2|little-life-3|little-life-4|little-life-5|little-life-6|little-life-7|little-life-8|little-life-9|little-life-10|little-life-11|little-life-12|little-life-13|little-life-14|little-life-15|little-life-16|little-life-17|little-life-18|little-life-19|little-life-20|little-life-21|little-life-22|little-life-23|little-life-24|little-life-25|little-life-26|little-life-27|little-life-28|little-life-29|little-life-30|little-life-31|little-life-32|little-life-33|little-life-34|little-life-35|little-life-36|little-life-37|little-life-38|little-life-39|little-life-40|little-life-41|little-life-42|little-life-43|little-life-44|little-life-45|little-life-46|little-life-47)\.spec\.ts/,
  timeout: 900_000,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: {
    viewport: { width: 1180, height: 820 }, // iPad Air / 10th-gen landscape (CSS px)
    deviceScaleFactor: 2,
    hasTouch: true,
    isMobile: false, // iPadOS Safari presents as desktop-class
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
    launchOptions: {
      args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
    },
  },
});
