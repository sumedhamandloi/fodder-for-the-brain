import { useEffect } from 'react';
import { PixelPanel } from '../../ui/Pixel';
import s from './Orientation.module.css';

const isTouch = () => typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;

/**
 * Phones and tablets play in landscape only, so the whole garden is in view at once, as on a laptop.
 * Where the browser allows it (Android Chrome and most others, not iPhone Safari), the first tap goes
 * full screen and locks the screen sideways. Everywhere else, holding the device upright shows a
 * gentle "turn me sideways" card (pure CSS, so it also appears before the game has loaded).
 */
export function LandscapeOnly() {
  useEffect(() => {
    if (!isTouch()) return;
    const lock = async () => {
      try {
        if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen({ navigationUI: 'hide' });
        }
        const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
        await o?.lock?.('landscape');
      } catch {
        // not supported here (e.g. iPhone Safari): the rotate card covers it
      }
    };
    window.addEventListener('pointerdown', lock, { once: true });
    return () => window.removeEventListener('pointerdown', lock);
  }, []);

  return (
    <div className={s.rotate} role="alert" aria-live="polite">
      <PixelPanel className={s.card}>
        <div className={s.phone} aria-hidden="true">
          <span className={s.device} />
        </div>
        <p className={s.title}>Turn your device sideways</p>
        <p className={s.note}>The garden is made to be seen all at once, so it opens in landscape.</p>
      </PixelPanel>
    </div>
  );
}
