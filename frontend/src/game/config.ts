import Phaser from 'phaser';
import { PreloadScene } from './scenes/PreloadScene';
import { MainWorldScene } from './scenes/MainWorldScene';
import { CottageScene, GlasshouseScene, LibraryScene } from './scenes/rooms';
import { HomeScene } from './scenes/HomeScene';

export const BASE_W = 480;
export const BASE_H = 270;

/**
 * The zoom that always shows at least the whole 480x270 design view, the same slice of the world a laptop
 * sees; the canvas then grows to fill the window, so wider or taller screens see a little more.
 * Each art pixel covers a whole number of *device* pixels, so the art stays crisp. On high-density phones
 * that allows fractional CSS zooms (e.g. 4 device px at 3x density = 1.33): a phone in landscape sees
 * the full view instead of a cropped close-up.
 */
export function pixelFit(winW: number, winH: number, dpr = window.devicePixelRatio || 1) {
  const fit = Math.min(winW / BASE_W, winH / BASE_H);
  if (!isTouch()) {
    // desktops and laptops keep the original, approved framing: a whole-number CSS zoom
    const zoom = Math.max(1, Math.floor(fit));
    return { zoom, w: Math.ceil(winW / zoom), h: Math.ceil(winH / zoom) };
  }
  const devicePx = Math.max(1, Math.floor(fit * dpr + 1e-6));
  const zoom = Math.max(devicePx / dpr, 1 / dpr);
  return { zoom, w: Math.ceil(winW / zoom), h: Math.ceil(winH / zoom) };
}

/** Phones and tablets (a finger, not a mouse, is the main pointer). */
const isTouch = () => window.matchMedia?.('(pointer: coarse)').matches ?? false;

/**
 * One UI "art pixel" in CSS px. On desktops it is simply the game zoom, as it always was. On touch screens,
 * where the world is drawn small so all of it fits, the UI follows it down but stops at 2 so pixel text stays legible.
 */
export function uiPx(zoom: number) {
  return isTouch() ? Math.max(zoom, 2) : zoom;
}

export function createGame(parent: HTMLElement) {
  const fit = pixelFit(window.innerWidth, window.innerHeight);
  const game = new Phaser.Game({
    type: Phaser.WEBGL,
    parent,
    width: fit.w,
    height: fit.h,
    backgroundColor: '#10291E',
    pixelArt: true,
    roundPixels: true,
    antialias: false,
    scale: { mode: Phaser.Scale.NONE, zoom: fit.zoom },
    physics: { default: 'arcade', arcade: { debug: false } },
    scene: [PreloadScene, MainWorldScene, LibraryScene, HomeScene, CottageScene, GlasshouseScene],
  });
  document.documentElement.style.setProperty('--px', `${uiPx(fit.zoom)}px`);
  const onResize = () => {
    const f = pixelFit(window.innerWidth, window.innerHeight);
    game.scale.setZoom(f.zoom);
    game.scale.resize(f.w, f.h);
    document.documentElement.style.setProperty('--px', `${uiPx(f.zoom)}px`);
  };
  window.addEventListener('resize', onResize);
  return { game, dispose: () => window.removeEventListener('resize', onResize) };
}

