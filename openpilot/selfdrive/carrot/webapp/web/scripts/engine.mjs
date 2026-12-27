import { chromium, webkit } from 'playwright-core';

/** Chrome, or with CARROT_TEST_ENGINE=webkit the engine of every iPhone browser. */
export function launch() {
  if (process.env.CARROT_TEST_ENGINE === 'webkit') return webkit.launch();
  return chromium.launch({ channel: 'chrome', executablePath: process.env.CARROT_TEST_CHROME });
}
