'use strict';
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const { chromium } = require('playwright-core');

async function waitForServer(url, child) {
  for (let i = 0; i < 80; i++) {
    if (child.exitCode !== null) throw new Error('preview server exited before listening');
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {}
    await delay(150);
  }
  throw new Error('preview server did not start');
}

(async () => {
  const server = spawn(process.execPath, ['preview.cjs'], {
    cwd: process.cwd(), stdio: 'ignore'
  });
  let browser;
  try {
    await waitForServer('http://127.0.0.1:8765/', server);
    browser = await chromium.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--use-gl=angle',
        '--use-angle=swiftshader',
        '--enable-webgl',
        '--enable-unsafe-swiftshader',
        '--ignore-gpu-blocklist'
      ]
    });
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    await page.goto('http://127.0.0.1:8765/?live', { waitUntil: 'domcontentloaded' });
    await page.locator('#start').waitFor({ state: 'visible' });
    assert.equal(await page.locator('#mahjong-practice').count(), 1,
      'the generated live route must include the one-tap practice recovery button');
    await page.locator('#practice').click();

    await page.waitForFunction(
      () => document.querySelector('#state')?.textContent.includes('触屏练习'),
      null, { timeout: 8000 }
    );
    await page.locator('#mahjong').click();
    await page.locator('#mahjong-start').click();

    await page.waitForFunction(
      () => document.querySelector('#state')?.textContent.includes('龙岩麻将'),
      null, { timeout: 8000 }
    );
    assert.equal(await page.locator('#mahjong-start').isVisible(), false);
    assert.equal(await page.locator('#view').evaluate(canvas => canvas.width > 0 && canvas.height > 0), true);
    assert.deepEqual(pageErrors, [], 'the live table must not throw browser runtime errors');

    console.log('Live smoke test passed: touch practice renders and the Longyan match starts.');
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
