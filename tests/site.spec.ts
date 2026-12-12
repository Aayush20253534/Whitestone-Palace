import {test,expect,type Page} from '@playwright/test'

async function checkPage(page:Page) {
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/)
  await expect(page.getByRole('link',{name:'Enquire on WhatsApp'})).toBeInViewport()
  await expect(page.getByRole('link',{name:'Check availability'})).toBeInViewport()
  const links = page.locator('a[href*="wa.me"]')
  await expect(links).toHaveCount(4)
  for (const link of await links.all()) {
    const url = new URL((await link.getAttribute('href'))!)
    expect(url.origin + url.pathname).toBe('https://wa.me/919580193065')
    expect(url.searchParams.get('text')).toContain('The White Stone Palace')
    expect(url.searchParams.get('text')).toContain((await link.innerText()).includes('Banquet')?'banquet hall':'room availability')
    await link.click({trial:true})
  }
  await expect(page.getByRole('link',{name:'Get directions'})).toHaveAttribute('href',/^https:\/\/www.google.com\/maps\/search.*Naini.*Prayagraj/)
  await expect(page.getByRole('link',{name:'+91 95801 93065'})).toHaveAttribute('href','tel:+919580193065')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  await page.getByRole('link',{name:'Back to top'}).click()
}

async function verifyStills(page:Page) {
  await expect(page.locator('.story')).not.toHaveAttribute('data-motion','on')
  await expect(page.locator('.controls')).toBeHidden()
  const photos = page.locator('.chapter img')
  await expect(photos).toHaveCount(3)
  let bottom=0
  for (const photo of await photos.all()){
    await photo.scrollIntoViewIfNeeded()
    await expect(photo).toHaveAttribute('src',/-clean\.webp$/)
    await expect.poll(()=>photo.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBe(1024)
    const rect = await photo.evaluate(img=>({top:img.getBoundingClientRect().top+scrollY,bottom:img.getBoundingClientRect().bottom+scrollY}))
    expect(rect.top).toBeGreaterThanOrEqual(bottom-1)
    bottom=rect.bottom
  }
}

test('home to rooms, gallery and direct enquiry links',async({page})=>{
  await page.goto('/')
  await checkPage(page)
  await page.getByRole('link',{name:'Explore rooms'}).click()
  await expect(page).toHaveURL(/\/rooms$/)
  await expect(page.getByRole('heading',{level:1})).toHaveText('Room to unwind.')
  await checkPage(page)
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

test('scrolling the photo story',async({page,isMobile})=>{
  await page.goto('/')
  if(isMobile) return verifyStills(page)
  await expect(page.locator('.story')).toHaveAttribute('data-motion','on')
  for(const i of [0,1,2,1,0]){
    await page.evaluate(index=>scrollTo(0,index*(document.querySelector('.story')!.clientHeight-innerHeight)/2),i)
    const chapter=page.locator('.chapter').nth(i)
    await expect(chapter.locator('.copy')).toHaveCSS('opacity','1')
    await expect.poll(()=>page.locator('.copy').evaluateAll(elements=>elements.map(el=>getComputedStyle(el).opacity))).toEqual([0,1,2].map(n=>n===i?'1':'0'))
    await expect(chapter.locator('figcaption')).toHaveCSS('opacity','1')
    await expect(chapter.locator('figure')).toBeInViewport({ratio:0.99})
    await expect(chapter.locator('figcaption')).toBeInViewport()
    await expect.poll(()=>chapter.locator('img').evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBe(1024)
    await expect(page.locator('output')).toHaveText('0'+(i+1))
    await expect(page.getByRole('link',{name:'Check availability'})).toBeInViewport()
  }
  await page.getByRole('button',{name:'Next photograph'}).click()
  await expect(page.locator('output')).toHaveText('02')
  await page.getByRole('button',{name:'Previous photograph'}).click()
  await expect(page.locator('output')).toHaveText('01')
  await page.emulateMedia({reducedMotion:'reduce'})
  await verifyStills(page)
})

test('reduced motion keeps every photo in normal flow',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  await verifyStills(page)
})

test.describe('plain HTML',{
  tag:'@nojs'
},()=>{
  test.use({javaScriptEnabled:false})
  test('rooms and contact remain accessible without scripts',async({page})=>{
    await page.goto('/')
    await checkPage(page)
    await verifyStills(page)
    await page.getByRole('link',{name:'Explore rooms'}).click()
    await expect(page).toHaveURL(/\/rooms$/)
    await checkPage(page)
    await expect(page.locator('.gallery a').first()).toHaveAttribute('href','/images/teal-room-clean.webp')
  })
})
