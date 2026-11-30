const {chromium}=require(process.env.PLAYWRIGHT_MODULE_PATH||'playwright');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
 const page=await browser.newPage({viewport:{width:1440,height:960}});await page.emulateMedia({reducedMotion:'reduce'});
 const settled=async()=>{await page.evaluate(()=>document.fonts.ready);await page.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode().catch(()=>{}))));await page.waitForFunction(()=>!document.querySelector('#toast')?.classList.contains('visible'));};
 await page.goto('http://127.0.0.1:4173/#demo');await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:path.join(root,'review/slide-24.png'),fullPage:true});
 await page.setViewportSize({width:1280,height:800});await page.screenshot({path:path.join(root,'review/user-1280.png'),fullPage:true});
 await page.setViewportSize({width:402,height:874});await page.goto('http://127.0.0.1:4173/prototipo.html?embedded=1&case=bf');await page.evaluate(()=>document.fonts.ready);await page.screenshot({path:path.join(root,'review/prototype-bf.png')});
 await page.goto('http://127.0.0.1:4173/prototipo.html?embedded=1');await page.getByRole('button',{name:'Continuar con Apple',exact:true}).click();await page.getByRole('button',{name:/Busco cosas para mi casa/}).click();await settled();await page.screenshot({path:path.join(root,'review/prototype-interests.png')});
 await page.goto('http://127.0.0.1:4173/prototipo.html?embedded=1&case=store');await page.getByRole('button',{name:'Buscar',exact:true}).click();await settled();await page.screenshot({path:path.join(root,'review/prototype-store-search.png')});
 await page.getByRole('button',{name:'Escanear',exact:true}).click();await settled();await page.screenshot({path:path.join(root,'review/prototype-store-scan.png')});
 await page.getByRole('button',{name:'Escanear',exact:true}).last().click();await settled();await page.screenshot({path:path.join(root,'review/prototype-store-product.png')});
 await browser.close();console.log('Capturas finales guardadas');
})().catch(e=>{console.error(e);process.exit(1);});
