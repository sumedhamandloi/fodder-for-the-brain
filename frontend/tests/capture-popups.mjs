// Visual review helper: node tests/capture-popups.mjs [outDir]
// Walks a new guest through onboarding on small phones and screenshots every popup on the way.
import { chromium, devices } from '@playwright/test';
import { mkdirSync } from 'fs';

const out = (process.argv[2] ?? 'shots-popups') + '/';
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const [dev, d] of (process.env.DEV === 'se' ? [['se', devices['iPhone SE']]] : [['se', devices['iPhone SE']], ['ip13', devices['iPhone 13']]])) {
  const c = await b.newContext({ ...d });
  const p = await c.newPage();
  const shot = async (n) => { await p.waitForTimeout(500); await p.screenshot({ path: `${out}${dev}-${n}.png` }); };
  const step = async (n, fn) => { try { await fn(); } catch (e) { console.log(dev, n, 'FAILED', e.message.split('\n')[0]); } };
  await p.addInitScript(() => localStorage.setItem('fodder.prefs', JSON.stringify({ timeMode: 'manual', manualPhase: 'morning', reducedMotion: true })));
  await p.goto('http://localhost:5173/');
  await step('signin', async () => { await p.getByRole('button', { name: /Sign in/ }).first().click(); await shot('01-signin'); await p.getByRole('button', { name: 'Back' }).click(); });
  await step('name', async () => { await p.getByRole('button', { name: 'Wander in as a guest' }).click(); await shot('02-name'); });
  await step('avatar', async () => { await p.getByLabel('Name').fill('Wren'); await p.getByRole('button', { name: 'Next' }).click(); await shot('03-avatar'); });
  await step('avatar-scroll', async () => { await p.getByRole('button', { name: 'This is me' }).scrollIntoViewIfNeeded(); await shot('04-avatar-bottom'); await p.getByRole('button', { name: 'This is me' }).click(); });
  await step('pet', async () => { await shot('05-pet'); await p.getByRole('radio', { name: /Hedgehog/ }).click(); await p.getByLabel('Their name').fill('Pip'); await shot('06-pet-named'); await p.getByRole('button', { name: 'Next' }).click(); });
  await step('interests', async () => { await shot('07-interests'); await p.getByRole('button', { name: 'Nature' }).click(); await p.getByRole('button', { name: 'Into the garden' }).click(); });
  await step('world', async () => { await p.waitForFunction(() => window.__fodder?.scene?.player, null, { timeout: 20000 }); await shot('08-world'); });
  await step('pet-panel', async () => { await p.keyboard.press('p'); await shot('09-pet-panel'); await p.keyboard.press('Escape'); });
  const menu = async (name) => { await p.getByRole('button', { name: 'Menu' }).click(); await p.getByRole('button', { name }).click(); };
  await step('world-panel', async () => { await menu('Your Little World'); await shot('10-world-panel'); });
  await step('avatar-panel', async () => { await p.getByRole('button', { name: 'Change how you look' }).click(); await shot('11-avatar-panel'); await p.keyboard.press('Escape'); await p.waitForTimeout(300); if (await p.getByRole('button', { name: 'Done' }).isVisible()) await p.getByRole('button', { name: 'Done' }).click(); });
  await step('map', async () => { await menu('Map'); await shot('12-map'); await p.keyboard.press('Escape'); });
  await step('leave', async () => { await menu('Leave quietly'); await shot('13-leave'); await p.getByRole('button', { name: 'Never mind' }).click(); });
  await step('dialogue', async () => { await menu('Places'); await p.getByRole('button', { name: 'Juniper, the explorer' }).click(); await p.getByRole('dialog', { name: /Talking with/ }).waitFor({ timeout: 20000 }); await shot('14-dialogue'); await p.keyboard.press('Escape'); });
  await step('place', async () => { await menu('Places'); await p.getByRole('button', { name: 'Brain Playground' }).click(); await p.waitForTimeout(6000); await shot('15-place'); });
  await c.close();
}
await b.close();
