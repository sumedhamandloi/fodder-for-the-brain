// Visual review helper: node tests/capture-devices.mjs [outDir]
// Screenshots the title screen, the world HUD and a panel on common phone/tablet sizes.
// Phones and tablets play in landscape; held upright they should only show the "turn sideways" card.
import { chromium, devices } from '@playwright/test';
import { mkdirSync } from 'fs';

const out = (process.argv[2] ?? 'shots-devices') + '/';
mkdirSync(out, { recursive: true });
const SAVE = {
  profile: { displayName: 'Wren', interests: ['Nature'], preferredDepth: 'medium', onboardingDone: true },
  avatar: { skin: 'umber', hairStyle: 'curly', hairColor: 'black', eyes: 'happy', outfit: 'overalls', outfitColor: 'sky', shoes: 'white', hat: 'none', accessory: 'glasses', backpack: 'backpack' },
  pet: { species: 'frog', name: 'Pip' },
};
const SIZES = {
  'phone-landscape': devices['iPhone 13 landscape'],
  'small-phone-landscape': devices['iPhone SE landscape'],
  'android-landscape': devices['Pixel 7 landscape'],
  'tablet-landscape': devices['iPad (gen 7) landscape'],
  'phone-portrait': devices['iPhone 13'],
  'tablet-portrait': devices['iPad (gen 7)'],
  desktop: { viewport: { width: 1440, height: 810 } },
};
const browser = await chromium.launch();
for (const [name, dev] of Object.entries(SIZES)) {
  const ctx = await browser.newContext({ ...dev, defaultBrowserType: undefined });
  const page = await ctx.newPage();
  await page.addInitScript((save) => {
    localStorage.setItem('fodder.prefs', JSON.stringify({ timeMode: 'manual', manualPhase: 'afternoon', reducedMotion: true }));
    localStorage.setItem('fodder.save.v1', JSON.stringify(save));
  }, SAVE);
  await page.goto('http://localhost:5173/');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}${name}-1-title.png` });
  if (name.endsWith('portrait')) { await ctx.close(); continue; } // upright: the rotate card is all there is
  await page.getByRole('button', { name: 'Enter the garden' }).click();
  await page.waitForFunction(() => window.__fodder?.scene?.player, null, { timeout: 20000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}${name}-2-world.png` });
  const menu = page.getByRole('button', { name: 'Menu' });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole('button', { name: 'Your Little World' }).click().catch(() => {});
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}${name}-3-panel.png` });
  await ctx.close();
}
await browser.close();
