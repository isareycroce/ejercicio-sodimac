/* QA del recorrido limitado a las pantallas del Flujo final. */
const {chromium}=require(process.env.PLAYWRIGHT_MODULE_PATH||'playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const out=path.join(root,'review','flow-final');
fs.mkdirSync(out,{recursive:true});
const url=process.env.PREVIEW_URL||'http://127.0.0.1:4173';
const allowed=JSON.parse(fs.readFileSync(path.join(root,'source/figma-current-2026-11-29.json'))).allowedScreenIds;
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
 try {
  const page=await browser.newPage({viewport:{width:402,height:874}});
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];const checks=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(url))errors.push(r.status()+' '+r.url());});
  const settled=async()=>{await page.evaluate(()=>document.fonts.ready);await page.locator('img').evaluateAll(xs=>Promise.all(xs.map(x=>x.decode().catch(()=>{}))));};
  const verify=async(expected,label)=>{
   await settled();const node=await page.locator('#app').getAttribute('data-figma-node');
   assert.equal(node,expected,label);assert.ok(allowed.includes(node),label+' outside source page');
   assert.equal(await page.locator('.sheet,.sheet-backdrop,[data-screen="store-welcome"]').count(),0);
   assert.deepEqual(await page.locator('img').evaluateAll(xs=>xs.filter(x=>!x.naturalWidth).map(x=>x.src)),[]);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
   checks.push({label,node});
  };
  const shot=async(name)=>{await settled();await page.screenshot({path:path.join(out,name+'.png'),fullPage:true});};
  const open=async(key)=>{await page.goto(url+'/prototipo.html?embedded=1&case='+key);await settled();};
  await open('store');await verify('291:3177','Modo Tienda comienza en la push');await shot('push');
  await page.getByRole('button',{name:'Abrir notificación de Sodimac e ingresar al modo tienda'}).click();
  await verify('319:3919','Push → mapa');await shot('mapa');
  assert.match(await page.locator('.store-map-image').getAttribute('src'),/store-map-current.png/);
  assert.match(await page.locator('.screw-result.selected').textContent(),/400 un\./);
  await page.locator('.segmented').getByRole('button',{name:'Escanear',exact:true}).click();await verify('427:5864','Mapa → escáner');await shot('escaner');
  assert.match(await page.locator('.camera-scene').getAttribute('src'),/45b0d1d1/);
  await page.locator('.scanner-action').getByRole('button',{name:'Escanear',exact:true}).click();
  await verify('319:4146','Escanear → ficha');await shot('ficha');
  assert.match(await page.locator('.store-product').textContent(),/400 unidades/);
  assert.match(await page.locator('.store-product .price').textContent(),/26\.590/);
  assert.match(await page.locator('.store-characteristics').textContent(),/6489702/);
  await page.getByRole('button',{name:'Agregar al carro',exact:true}).click();assert.match(await page.locator('#toast').textContent(),/Producto agregado al carro/);
  await page.getByRole('button',{name:'Guardar en favoritos',exact:true}).click();assert.match(await page.locator('#toast').textContent(),/Guardado en tus favoritos/);
  await page.getByRole('button',{name:'Volver',exact:true}).click();await verify('427:5864','Ficha → escáner');
  await page.getByRole('button',{name:'Volver',exact:true}).click();await verify('319:3919','Escáner → mapa');
  await page.getByRole('button',{name:'Volver',exact:true}).click();await verify('291:3177','Mapa → entrada por push');
  await open('store-home');await verify('291:3206','Entrada desde Home');await shot('home-tienda');
  const geometry=await page.locator('.home-body').evaluate(el=>({height:el.clientHeight,top:Math.round(el.getBoundingClientRect().top)}));
  assert.equal(geometry.height,493);assert.equal(geometry.top,291);
  await page.getByRole('button',{name:'Ingresar al modo tienda',exact:true}).click();await verify('319:3919','Banner Home → mapa');
  await page.getByRole('button',{name:'Volver',exact:true}).click();await verify('291:3206','Mapa → entrada desde Home');
  await page.getByRole('button',{name:'Cerrar banner de Modo Tienda',exact:true}).click();assert.equal(await page.locator('.store-entry-banner').count(),0);assert.equal(await page.locator('.home-body').evaluate(el=>el.clientHeight),613);
  await open('general');await verify('223:735','Home cotidiano');
  for(const selector of ['.search-trigger','.bottom-nav .nav-cart','.project-link','.category','.product-open','[data-action="lists"]']){
   assert.equal(await page.locator(selector).first().getAttribute('aria-disabled'),'true');await page.locator(selector).first().click({force:true});await verify('223:735','Sin pantalla adicional: '+selector);
  }
  await page.locator('.store-invite').getByRole('button',{name:'Ingresa al Modo tienda',exact:true}).click();await verify('319:3919','Card de ingreso del Home → mapa');
  await page.getByRole('button',{name:'Volver',exact:true}).click();await verify('223:735','Mapa → Home de origen');
  for(const [key,node] of [['deco','223:120'],['pro','223:1277'],['bf','273:31225']]){await open(key);await verify(node,key);}
  await open('start');await verify('223:2','Crear cuenta');
  await page.getByRole('button',{name:'Crear cuenta con correo',exact:true}).click();await verify('223:12','Datos esenciales');
  await page.getByRole('button',{name:'Crear mi cuenta',exact:true}).click();assert.match(await page.locator('#form-error').textContent(),/nombre/);
  await page.getByLabel('Nombre',{exact:true}).fill('Isabel');await page.getByLabel('Correo electrónico',{exact:true}).fill('isabel@example.com');await page.getByLabel('Contraseña',{exact:true}).fill('Ejemplo123');await page.locator('[name=terms]').check();await page.getByRole('button',{name:'Crear mi cuenta',exact:true}).click();await verify('223:30','Motivo de visita');
  for(const [name,node,home] of [['Quiero diseñar y decorar','223:57','223:120'],['Busco cosas para mi casa','223:78','223:735'],['Trabajo en construcción','223:99','223:1277']]){
   await page.getByRole('button',{name:new RegExp(name)}).click();await verify(node,'Intereses: '+name);await page.getByRole('button',{name:'Ir a mi Sodimac personalizado',exact:true}).click();await verify(home,'Home: '+name);
   if(home!=='223:1277'){await open('start');await page.getByRole('button',{name:'Continuar con Apple',exact:true}).click();await verify('223:30','Entrada simulada hacia intención');}
  }
  for(const [width,height] of [[1440,960],[390,844]]){
   await page.setViewportSize({width,height});
   for(const key of ['store','store-home']){await page.goto(url+'/prototipo.html?case='+key);await settled();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await shot(key+'-'+width);}
  }
  await page.setViewportSize({width:1440,height:960});await page.goto(url+'/#demo');
  const frame=page.frameLocator('.demo-device iframe');await frame.getByRole('button',{name:'Continuar con Apple',exact:true}).waitFor({state:'visible'});
  assert.equal(await page.locator('.demo-full').getAttribute('href'),'prototipo.html');
  assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(root,'source/prototype-current-script-verification.json'),JSON.stringify({date:'2026-11-29',scope:'Pantallas del Flujo final y conexiones de Modo Tienda',checks,allowedScreenIds:allowed,errors,viewports:['402 × 874','1440 × 960','390 × 844'],auxiliaryPanels:0},null,2)+'\n');
  console.log(JSON.stringify({status:'passed',checks:checks.length,errors,auxiliaryPanels:0}));
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
