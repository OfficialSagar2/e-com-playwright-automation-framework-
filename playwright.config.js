// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const { execSync } = require('child_process');

try {
  // Ensure all browsers are installed before tests run
  execSync('npx playwright install', { stdio: 'inherit' });
} catch (e) {
  console.error('Failed to install Playwright browsers', e);
}

module.exports = defineConfig({
  testDir: './tests',
  //retries: 1,
  // workers: 3,
  timeout: 40000,
  // expect:{ 
  //   timeout:
  //  5000
  // },
  reporter: 'html',
//   projects: 
//   [
//     {
//     name: 'firefox',
//     use: {
//       browserName: 'firefox',
//       headless: false,
//       screenshot: 'only-on-failure'
//          },
//      },
//     {
//     name: 'chromium',
//     use: {
//       browserName: 'chromium',
//       headless: false,
//       screenshot: 'only-on-failure',
//       trace:'on'
//          },
//     } ,
//  ],

 use: {
      browserName: 'firefox',
      headless: false,
      screenshot: 'only-on-failure',
      trace:'on',
      ...devices['Galaxy Note 3']
      },
});