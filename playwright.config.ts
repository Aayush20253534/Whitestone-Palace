import {defineConfig} from '@playwright/test'
export default defineConfig({
 testDir:'./tests',
 use:{baseURL:'http://127.0.0.1:3100', launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {}},
 projects:[{name:'desktop',use:{viewport:{width:1440,height:900}}},{name:'mobile',use:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}}],
 webServer:{command:'npm run start -- -H 127.0.0.1 -p 3100',url:'http://127.0.0.1:3100',reuseExistingServer:!process.env.CI},
})
