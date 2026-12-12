import { test, expect, type Page } from '@playwright/test'

const hotel='https://wa.me/919580193065'
const homepage='/'

async function contacts(page:Page, count:number){
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/)
  await expect(page.getByRole('link',{name:'Check availability on WhatsApp'})).toBeInViewport()
  const links=page.locator('a[href*="wa.me"]')
  await expect(links).toHaveCount(count)
  for(const link of await links.all()){
    const url=new URL((await link.getAttribute('href'))!)
    expect(url.origin+url.pathname).toBe(hotel)
    expect(url.searchParams.get('text')).toContain('The White Stone Palace')
    expect(url.searchParams.get('text')).toContain((await link.innerText()).includes('Banquet')?'banquet hall':'room availability')
    await link.click({trial:true})
  }
  await expect(page.getByRole('link',{name:'Get directions'})).toHaveAttribute('href',/^https:\/\/www.google.com\/maps\/search.*Naini.*Prayagraj/)
  await expect(page.getByRole('link',{name:'+91 95801 93065'})).toHaveAttribute('href','tel:+919580193065')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  await page.getByRole('link',{name:'Back to top'}).click()
}

test('navigate from the film to the room photographs and directions',async({page})=>{
  await page.goto(homepage)
  await contacts(page,3)
  await page.getByRole('link',{name:'Explore rooms'}).click()
  await expect(page).toHaveURL(/\/rooms$/)
  await expect(page.getByRole('heading',{level:1})).toHaveText('Room to unwind.')
  await contacts(page,4)
  await expect(page.locator('.gallery figure img')).toHaveCount(2)
  for (const link of await page.locator('.gallery a').all()) {
    await link.click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect.poll(()=>page.locator('dialog img').evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBe(1024)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
  }
  await page.getByRole('link',{name:'Location'}).click()
  await expect(page.locator('#location')).toBeInViewport()
})

test('responsive scroll video follows the user in both directions',async({page,isMobile})=>{
  await page.goto(homepage)
  const stage=page.locator('.cinema')
  await expect(stage).toHaveAttribute('data-film','ready')
  const video=stage.locator('.scene video')
  await expect(video).toHaveAttribute('src',isMobile?'/film/portrait.mp4':'/film/palace.mp4')
  expect(await video.evaluate((v:HTMLVideoElement)=>v.muted && v.paused && v.duration>=15.9)).toBe(true)
  for(const [time,title] of [[0,'Palace'],[7,'teal'],[15,'glow'],[9,'teal'],[0,'Palace']] as const){
    await stage.evaluate((s,time)=>scrollTo(0,(s.clientHeight-s.firstElementChild!.clientHeight)*time/16),time)
    await expect.poll(()=>video.evaluate((v:HTMLVideoElement,t)=>Math.abs(t-v.currentTime),time)).toBeLessThan(.14)
    await expect(page.locator('.title.active')).toContainText(title)
    await expect(stage.locator('.screen')).toBeInViewport({ratio:.98})
    await expect(page.getByRole('link',{name:'Explore rooms'})).toBeInViewport()
  }
  await page.getByRole('button',{name:'Next scene'}).click()
  await expect(page.locator('.title.active')).toContainText('teal')
  await page.getByRole('button',{name:'Previous scene'}).click()
  await expect(page.locator('.title.active')).toContainText('Palace')
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(video).not.toHaveAttribute('src',/mp4/)
  await expect(stage.locator('.screen')).toHaveCSS('position','relative')
})

test('film opens with sound by request and stops on Escape',async({page})=>{
  await page.goto(homepage)
  const play=page.getByRole('link',{name:'Play film'})
  await play.click()
  const modal=page.getByRole('dialog')
  await expect(modal).toBeVisible()
  await expect.poll(()=>modal.locator('video').evaluate((v:HTMLVideoElement)=>!v.muted && !v.paused && v.currentTime>.1)).toBe(true)
  await page.keyboard.press('Escape')
  await expect(modal).toBeHidden()
  await expect.poll(()=>page.locator('dialog video').evaluate((v:HTMLVideoElement)=>v.paused)).toBe(true)
  await expect(play).toBeFocused()
})

test('date and guest choices prepare an enquiry and reject reversed dates',async({page})=>{
  await page.goto(homepage)
  const arrival=page.getByLabel('Arrival'),departure=page.getByLabel('Departure')
  const year=new Date().getUTCFullYear()+1
  await arrival.fill(year+'-04-25')
  await expect(departure).toHaveValue(year+'-04-26')
  await departure.fill(year+'-04-23')
  await expect(page.locator('.enquiry').getByRole('alert')).toBeVisible()
  await departure.fill(year+'-04-29')
  await page.getByRole('button',{name:'Add a guest'}).click()
  const url=new URL((await page.getByRole('link',{name:'Enquire on WhatsApp'}).getAttribute('href'))!)
  expect(url.searchParams.get('text')).toContain('3 guests from 25 April '+year+' to 29 April '+year)
  expect(url.origin+url.pathname).toBe(hotel)
})

test('reduced motion makes no automatic film request',async({page})=>{
  const media:string[]=[]
  page.on('request',r=>{if(r.url().endsWith('.mp4'))media.push(r.url())})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto(homepage)
  await expect(page.getByLabel('Arrival')).toBeAttached()
  expect(media).toHaveLength(0)
  await expect(page.locator('.scene img')).toBeVisible()
  await page.getByRole('link',{name:'Discover the rooms'}).click()
  await expect(page.getByRole('link',{name:'View rooms'})).toBeInViewport()
})

test.describe('plain HTML',()=>{
  test.use({javaScriptEnabled:false})
  test('photos, film link, pages and contact work without scripts',async({page})=>{
    await page.goto(homepage)
    await expect(page.getByRole('link',{name:'Play film'})).toHaveAttribute('href','/film/palace.mp4')
    await contacts(page,3)
    await page.getByRole('link',{name:'Explore rooms'}).click()
    await expect(page).toHaveURL(/\/rooms$/)
    await contacts(page,4)
    await expect(page.locator('.gallery a').first()).toHaveAttribute('href','/images/teal-room-clean.webp')
  })
})
