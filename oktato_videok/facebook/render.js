// Facebook-képek renderelése HTML-ből PNG-be.
// Használat (az oktato_videok/ mappából): node facebook/render.js [boritokep]
const path = require('path');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

(async () => {
  const nev = process.argv[2] || 'boritokep';
  const html = path.join(__dirname, nev + '.html');
  const ki = path.join(__dirname, nev + '.png');
  const browser = await require('puppeteer-core').launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1640, height: 624, deviceScaleFactor: 1 });
  await page.goto('file:///' + html.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: ki, clip: { x: 0, y: 0, width: 1640, height: 624 } });
  await browser.close();
  console.log('Kész:', ki);
})();
