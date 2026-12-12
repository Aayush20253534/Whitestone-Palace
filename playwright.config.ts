import { existsSync } from 'node:fs'
import { defineConfig } from '@playwright/test'

// Prefer a Chrome build with MP4 playback on GitHub's Linux runners.
const binary=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ||
  (process.env.CI && existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined)

export default defineConfig({
  testDir:'./tests',
  use:{
    baseURL:'http://127.0.0.1:3100',
    launchOptions:binary?{executablePath:binary}:{},
  },
  projects:[
    {name:'desktop',use:{viewport:{width:1440,height:900}}},
    {name:'mobile',use:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}},
  ],
  webServer:{
    command:'npm run start -- -H 127.0.0.1 -p 3100',
    url:'http://127.0.0.1:3100',
    reuseExistingServer:!process.env.CI,
  },
})
