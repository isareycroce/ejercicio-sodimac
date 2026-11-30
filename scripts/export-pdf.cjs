/* Optional export: install playwright locally, then node scripts/export-pdf.cjs. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE_PATH||'playwright');
const path=require('node:path');
const publicSiteUrl=process.env.PUBLIC_SITE_URL||'https://isareycroce.github.io/ejercicio-sodimac/';
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
 const page=await browser.newPage({viewport:{width:1440,height:960}});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto(process.env.PREVIEW_URL||'http://127.0.0.1:4173');await page.evaluate(()=>document.fonts.ready);
 await page.evaluate(base=>{window.dispatchEvent(new Event('beforeprint'));document.querySelectorAll('.print-slides img').forEach(img=>img.loading='eager');document.querySelectorAll('.print-slides a[href]').forEach(link=>{const href=link.getAttribute('href');if(href&&!/^[a-z][a-z\d+.-]*:/i.test(href))link.href=new URL(href,base).href;});},publicSiteUrl);
 await page.emulateMedia({media:'print',reducedMotion:'reduce'});
 await page.locator('.print-slides img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode().catch(()=>{}))));
 const clipping=await page.locator('.print-slides .slide').evaluateAll(slides=>slides.flatMap(slide=>{const b=slide.getBoundingClientRect();return Array.from(slide.querySelectorAll('h1,h2,p,td,th,figcaption,.slide-sources')).filter(el=>{const r=el.getBoundingClientRect();return r.bottom>b.bottom+1||r.top<b.top-1||r.right>b.right+1;}).map(el=>({id:slide.dataset.slideId,text:el.textContent}));}));
 if(clipping.length)throw Error('Contenido fuera de la página: '+JSON.stringify(clipping));
 require('node:fs').writeFileSync(path.resolve(__dirname,'../source/pdf-current-verification.json'),JSON.stringify({date:new Date().toLocaleDateString('en-CA',{timeZone:'America/Santiago'}),slides:await page.locator('.print-slides .slide').count(),publicSiteUrl,clipping},null,2));
 await page.pdf({path:path.resolve(__dirname,'../Presentacion-Sodimac.pdf'),printBackground:true,preferCSSPageSize:true});
 await browser.close();console.log('PDF 16:9 exportado');
})().catch(e=>{console.error(e);process.exit(1);});
