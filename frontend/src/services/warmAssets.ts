/**
 * Start downloading every image as soon as the page opens, so panels, portraits and rooms
 * never pop in when they first appear. Images are tiny (~1 MB in all); the browser keeps the
 * decoded copies, and Phaser's loader then hits the HTTP cache instead of the network.
 */
import type { Manifest } from '../game/assets';
import { BOOKS, bookCover } from '../features/library/books';
import { READS, readImage } from '../features/library/content';

const ROOT = '/assets/';
const kept: HTMLImageElement[] = []; // hold references so decoded images aren't dropped

// shown before the game finishes loading: the UI chrome, onboarding pets, interiors
const FIRST = [
  'ui_panel', 'ui_button', 'ui_button_hover', 'ui_button_press', 'ui_chip', 'ui_key',
  'pet_frog', 'pet_cat', 'pet_dog', 'pet_rabbit', 'pet_duck', 'pet_hedgehog',
  'room_library', 'room_cottage', 'room_glasshouse', 'world_map', 'mind_bed', 'mind_flowers',
  'npc_mabel', 'npc_theo', 'npc_juniper', 'npc_rosa', 'npc_finn', 'cottage_table', 'pet_bed',
];
const AVATAR = ['skin', 'eyes', 'hair_back', 'hair_front', 'outfit', 'shoes', 'hat', 'acc', 'pack_back', 'pack_front'];
const CROPS = ['carrot', 'strawberry', 'sunflower', 'tomato', 'pumpkin', 'blueberry', 'lavender', 'tulip'];

function warm(file: string, high = false) {
  const im = new Image();
  if (high) im.fetchPriority = 'high';
  im.decoding = 'async';
  im.src = ROOT + file;
  kept.push(im);
}

let started = false;
export function warmAssets() {
  if (started || typeof Image === 'undefined') return;
  started = true;
  FIRST.forEach((k) => warm(k + '.png', true));
  AVATAR.forEach((k) => warm(`avatar/${k}.png`, true));
  CROPS.forEach((c) => warm(`crop_${c}.png`));
  fetch(ROOT + 'manifest.json')
    .then((r) => r.json() as Promise<Manifest>)
    .then((m) => {
      const done = new Set(FIRST.map((k) => k + '.png'));
      const files = ['tiles.png', 'tiles__summer.png', 'tiles__autumn.png', 'tiles__winter.png'];
      for (const [key, s] of Object.entries(m.sprites)) {
        files.push(s.file);
        if (s.seasonal) for (const season of ['summer', 'autumn', 'winter']) files.push(`${key}__${season}.png`);
      }
      files.filter((f) => !done.has(f)).forEach((f) => warm(f));
      // book covers last: only the hearth bookcase shows them
      BOOKS.forEach((b) => warm(bookCover(b).replace(ROOT, '')));
      // small shelf thumbnails too; full article pictures load when a read is opened
      READS.forEach((r) => r.image && warm(readImage(r, true).replace(ROOT, '')));
    })
    .catch(() => {}); // the game's own loader will still fetch everything
}
