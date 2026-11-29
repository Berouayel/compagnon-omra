const {defineConfig, devices} = require('@playwright/test');

module.exports = defineConfig({
  testDir:'./tests',
  testMatch:'**/*.spec.cjs',
  use:{baseURL:'http://127.0.0.1:4173'},
  projects:[
    {name:'Android · Chromium',use:{...devices['Pixel 7']}},
    {name:'iPhone · WebKit',use:{...devices['iPhone 13']}}
  ],
  webServer:{
    command:'node tests/server.cjs',
    url:'http://127.0.0.1:4173/compagnon-omra/',
    reuseExistingServer:!process.env.CI
  }
});
