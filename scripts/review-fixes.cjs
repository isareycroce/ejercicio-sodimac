const {chromium}=require(process.env.PLAYWRIGHT_MODULE_PATH||'playwright');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
 const page=await browser.newPage({viewport:{width:402,height:874}});await page.emulateMedia({reducedMotion:'reduce'});
 const settled=()=>page.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading='eager';return img.decode().catch(()=>{});}))); 
 for(const name of ['general','pro','bf']){
  await page.setViewportSize({width:402,height:874});await page.goto('http://127.0.0.1:4173/prototipo.html?embedded=1&case='+name);await page.evaluate(()=>document.fonts.ready);await settled();
  const height=await page.locator('.screen').evaluate(x=>x.scrollHeight);await page.setViewportSize({width:402,height});await page.screenshot({path:path.join(root,'review/prototype-'+name+'-full.png'),fullPage:true});
 }
 await browser.close();console.log('Feeds completos capturados');
})().catch(e=>{console.error(e);process.exit(1);});
