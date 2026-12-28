import Phaser from 'phaser';
import { PreloadScene } from './scenes/PreloadScene';
import { MainWorldScene } from './scenes/MainWorldScene';
import { CottageScene, GlasshouseScene, LibraryScene } from './scenes/rooms';
import { HomeScene } from './scenes/HomeScene';

export const BASE_W = 480;
export const BASE_H = 270;

/** Phones and tablets: keep at least this many art pixels across the shorter side of the screen. */
const MIN_SHORT_SIDE = 180;

/**
 * Integer zoom that fits the 480x270 design view; the canvas then grows to fill the window.
 * On phones and portrait tablets that rule falls to 1x (tiny art, unreadable UI), so we also allow
 * a zoom that keeps ~180 art pixels on the short side, capped at 3x so desktops keep their framing.
 */
export function integerFit(winW: number, winH: number) {
  const design = Math.floor(Math.min(winW / BASE_W, winH / BASE_H));
  const compact = Math.min(3, Math.floor(Math.min(winW, winH) / MIN_SHORT_SIDE));
  const zoom = Math.max(1, design, compact);
  return { zoom, w: Math.ceil(winW / zoom), h: Math.ceil(winH / zoom) };
}

/** One UI "art pixel" in CSS px: the game zoom, but never so small that pixel text gets unreadable. */
export function uiPx(zoom: number, winW: number, winH: number) {
  const readable = Math.min(3, Math.min(winW, winH) / 150);
  return Math.max(zoom, Math.round(readable * 4) / 4);
}

export function createGame(parent: HTMLElement) {
  const fit = integerFit(window.innerWidth, window.innerHeight);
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
  document.documentElement.style.setProperty('--px', `${uiPx(fit.zoom, window.innerWidth, window.innerHeight)}px`);
  const onResize = () => {
    const f = integerFit(window.innerWidth, window.innerHeight);
    game.scale.setZoom(f.zoom);
    game.scale.resize(f.w, f.h);
    document.documentElement.style.setProperty('--px', `${uiPx(f.zoom, window.innerWidth, window.innerHeight)}px`);
  };
  window.addEventListener('resize', onResize);
  return { game, dispose: () => window.removeEventListener('resize', onResize) };
}

