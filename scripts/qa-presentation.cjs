/* QA del contenido, controles, notas y PDF de la presentación. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE_PATH||'playwright');
const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');const url=process.env.PREVIEW_URL||'http://127.0.0.1:4173';
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
 try {
  const page=await browser.newPage({viewport:{width:1440,height:960}});await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url);await page.evaluate(()=>document.fonts.ready);
  const slides=await page.evaluate(()=>SLIDES);assert.equal(slides.length,18);assert.equal(slides.reduce((n,x)=>n+x.minutes,0),40);
  const layout=[];const tall=[];
  for(const [width,height] of [[1440,960],[1024,768],[390,844]]){
   await page.setViewportSize({width,height});
   for(let i=0;i<slides.length;i++){
    await page.evaluate(i=>SodimacDeck.show(i),i);await page.locator('.slide img').evaluateAll(xs=>Promise.all(xs.map(x=>{x.loading='eager';return x.decode().catch(()=>{});}))); 
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,slides[i].id);
    assert.deepEqual(await page.locator('.slide img').evaluateAll(xs=>xs.filter(x=>!x.naturalWidth).map(x=>x.src)),[]);const geometry=await page.evaluate(()=>({slide:Math.round(document.querySelector('.slide').getBoundingClientRect().height),available:Math.round(innerHeight-document.querySelector('.deck-header').getBoundingClientRect().height-document.querySelector('.deck-footer').getBoundingClientRect().height)}));layout.push({id:slides[i].id,width,height,...geometry});if(width>=1024&&geometry.slide>geometry.available+2)tall.push({id:slides[i].id,width,...geometry});
   }
  }
  await page.setViewportSize({width:1440,height:960});await page.evaluate(()=>SodimacDeck.show(0));await page.keyboard.press('ArrowRight');await page.waitForURL('**/#estrategia');
  await page.getByRole('button',{name:'Índice',exact:true}).click();await page.getByRole('button',{name:/Cinco iniciativas de diseño/}).click();await page.waitForURL('**/#cinco-apuestas');await page.waitForFunction(()=>document.querySelector('#index-toggle').getAttribute('aria-expanded')==='false');const hash=await page.evaluate(()=>location.hash);await page.locator('.skip-link').evaluate(el=>el.focus());await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>location.hash),hash);assert.equal(await page.evaluate(()=>document.activeElement.id),'slide-content');
  const popup=page.waitForEvent('popup');await page.getByRole('button',{name:'Notas',exact:true}).click();const notes=await popup;await notes.waitForLoadState();
  for(let i=0;i<slides.length;i++){await page.evaluate(i=>SodimacDeck.show(i),i);await notes.waitForFunction(title=>document.querySelector('#title').textContent===title,slides[i].title);assert.deepEqual(await notes.locator('#notes li').allTextContents(),slides[i].notes);}
  await notes.close();await page.goto(url+'/#flujo-entrada');await page.locator('[data-expand]').first().click();assert.equal(await page.locator('#image-dialog').evaluate(el=>el.open),true);await page.keyboard.press('Escape');await page.goto(url+'/#demo');assert.equal(await page.locator('[data-demo-case]').count(),0);assert.equal(await page.locator('.demo-full').getAttribute('href'),'prototipo.html');await page.frameLocator('.demo-device iframe').getByRole('button',{name:'Continuar con Apple',exact:true}).waitFor({state:'visible'});await page.evaluate(()=>SodimacDeck.show(0));await page.evaluate(()=>{window.dispatchEvent(new Event('beforeprint'));document.querySelectorAll('.print-slides img').forEach(x=>x.loading='eager');});
  await page.emulateMedia({media:'print',reducedMotion:'reduce'});await page.locator('.print-slides img').evaluateAll(xs=>Promise.all(xs.map(x=>x.decode().catch(()=>{}))));
  const clipped=await page.locator('.print-slides .slide').evaluateAll(slides=>slides.flatMap(slide=>{const bounds=slide.getBoundingClientRect();return [...slide.querySelectorAll('h1,h2,p,td,th,figcaption,.slide-sources')].filter(el=>{const r=el.getBoundingClientRect();return r.bottom>bounds.bottom+1||r.top<bounds.top-1;}).map(el=>({id:slide.dataset.slideId,text:el.textContent}));}));
  assert.deepEqual(clipped,[]);assert.deepEqual(tall,[],'Slide taller than desktop viewport');await page.pdf({path:path.join(root,'Presentacion-Sodimac.pdf'),printBackground:true,preferCSSPageSize:true});assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(root,'source/presentation-current-script-verification.json'),JSON.stringify({date:'2026-11-29',slides:18,minutes:40,viewportChecks:layout.length,layout,tallDesktop:tall,speakerNotesPositions:18,controls:['keyboard','grouped-index','index-expanded-state','skip-link','image-expansion','notes-18-positions','demo-full-link','demo-embedded'],errors,printTextClipping:clipped,scope:'Verificación posterior al refinamiento de diseño y storytelling; prototipo del Flujo final conservado; PDF reexportado.'},null,2)+'\n');
  console.log(JSON.stringify({status:'passed',slides:18,minutes:40,viewportChecks:layout.length,notes:18,printTextClipping:0,pdf:'Presentacion-Sodimac.pdf'}));
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
