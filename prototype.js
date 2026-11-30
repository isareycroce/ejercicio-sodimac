(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = (name) => `<span aria-hidden="true">${window.ICONS[name] || window.ICONS['chevron-right']}</span>`;
  const asset = (hash) => window.ASSETS[hash];
  const image = (hash, alt='', cls='') => `<img class="${cls}" src="${asset(hash)}" alt="${escape(alt)}" draggable="false">`;
  const H = {
    storeExterior:'dc59945cb32f4f3095a2651f7d81ccdc024e2c0b',
    living:'75dfcc3e0ceab6b62c432785efc078faaa06d97a',pantry:'04c22fe734ac814d5a95171637466700ef175a97',kitchen:'b5461ec8e171eec35b6c3f652039fdf33e332e8b',bedroom:'acbbb5be228fb24f80575c911f811019289cfbf0',garden:'784d9c9c8ea4903623ab07ee9731d58b29705dff',tools:'d7f9aa58a4aad1636ae460e1cb1671cc12cb8df7',chair:'7d4d698d6d94671c1c2762cd21b9e81ceb7b6679',box:'c7d44fc6116ae9d9d599b98b4e4e6086a077b55e',drill:'3c15c7e195d99f4945b413aaf53db67d4c674d44',organizer:'977d1869f534b97f92de1bb09b78570de86dae28',scan:'f15cfe86365f9a4e5de5520d1b75452754045672',aisles:'c667c25578ce9535d4a3334ae1d3c73875590106',storeMap:'313269ac39e6d70ce9d1b561f7c907e35971f6dd',storeScan:'876efbf89714bfd3471c995de03b0089865d3777',storeAisles:'aa6b335e2bcdbc4b2ed8cbb6e10d64c10df1a716',camera:'45b0d1d1b17159a965c1a07e9fdb87a2f7195b30',screws:'8d2a1db111fbd62eeca82b2c26221d11b3ff57e4',wallpaper:'5cba35bfc230c84cb9345fb8bbe72043a6ae2a37'
  };
  const products = {
  "chair": {
    "id": "chair",
    "name": "Silla Windsor de madera",
    "price": 39990,
    "image": "assets/products/152521847.jpg",
    "sku": "152521847",
    "discount": "33% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/152521846/silla-xx?exp=so_com"
  },
  "lamp": {
    "id": "lamp",
    "name": "Lámpara de mesa Ankara 40 cm",
    "price": 9990,
    "image": "assets/products/110108917.jpg",
    "sku": "110108917",
    "discount": "44% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/110108916/lampara-mesa-ankara-40cm?exp=so_com"
  },
  "touchLamp": {
    "id": "touchLamp",
    "name": "Lámpara Touch Harlow 38 cm",
    "price": 11990,
    "image": "assets/products/110132226.jpg",
    "sku": "110132226",
    "discount": "33% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/110132224/lampara-mesa-touch-harlow-blanco-13x38-cm?exp=so_com"
  },
  "sideTable": {
    "id": "sideTable",
    "name": "Mesa lateral Bruges blanca",
    "price": 9990,
    "image": "assets/products/151522269.jpg",
    "sku": "151522269",
    "discount": "23% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/151522268/mesa-lateral-xx?exp=so_com"
  },
  "rioTable": {
    "id": "rioTable",
    "name": "Mesa auxiliar Rio natural y negro",
    "price": 29990,
    "image": "assets/products/146582011.jpg",
    "sku": "146582011",
    "discount": "25% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/146582010/mesa-auxiliar-rio-natural-y-negro-40x40x58-cm?exp=so_com"
  },
  "box": {
    "id": "box",
    "name": "Caja organizadora Wenco 45 L",
    "price": 5990,
    "image": "assets/products/110226030.jpg",
    "sku": "110226030",
    "discount": "45% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/110226026/caja-organizadora-50x40x31-cm-45-l-transparente?exp=so_com"
  },
  "trunk": {
    "id": "trunk",
    "name": "Baúl organizador Wenco 100 L",
    "price": 14990,
    "image": "assets/products/110256773.jpg",
    "sku": "110256773",
    "discount": "40% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/110256771/baul-organizador-45x40x94-cm-100-l-negro-gris?exp=so_com"
  },
  "drawers": {
    "id": "drawers",
    "name": "Cajonera organizadora 11 L",
    "price": 24990,
    "image": "assets/products/110602382.jpg",
    "sku": "110602382",
    "discount": "",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/110602381/cajonera-organizadora-31x66x38-cm-gris-plata?exp=so_com"
  },
  "planters": {
    "id": "planters",
    "name": "Set de 2 maceteros Himba",
    "price": 14990,
    "image": "assets/products/110385417.jpg",
    "sku": "110385417",
    "discount": "53% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/110385414/set-2-maceteros-de-ceramica-himba-negro?exp=so_com"
  },
  "basket": {
    "id": "basket",
    "name": "Canasto de mimbre 34 × 34 cm",
    "price": 14990,
    "image": "assets/products/148172827.jpg",
    "sku": "148172827",
    "discount": "60% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/148172826/Canasto-tejido-34x20cm?exp=so_com"
  },
  "drill": {
    "id": "drill",
    "name": "Taladro percutor Bosch 18 V",
    "price": 94990,
    "image": "assets/products/117733600.jpg",
    "sku": "117733600",
    "discount": "41% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/117733586/taladro-inalambrico-percutor-13-mm-18-v-2-baterias?exp=so_com"
  },
  "toolkit": {
    "id": "toolkit",
    "name": "Kit de herramientas Bauker 39 piezas",
    "price": 9990,
    "image": "assets/products/131706406.jpg",
    "sku": "131706406",
    "discount": "44% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/131706403/set-accesorios-39-unidades?exp=so_com"
  },
  "tileCutter": {
    "id": "tileCutter",
    "name": "Cortadora de revestimientos 60 cm",
    "price": 59052,
    "image": "assets/products/141031537.jpg",
    "sku": "141031537",
    "discount": "",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/141031536/Maquina-Cortadora-Revestimientos-60-cm?exp=so_com"
  },
  "wedges": {
    "id": "wedges",
    "name": "Cuñas niveladoras 100 unidades",
    "price": 2990,
    "image": "assets/products/141032003.jpg",
    "sku": "141032003",
    "discount": "46% OFF",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/141032002/cuna-niveladora-universal-100-unidades?exp=so_com"
  },
  "tools250": {
    "id": "tools250",
    "name": "Set de herramientas Bauker 250 piezas",
    "price": 57990,
    "image": "assets/products/130607595.jpg",
    "sku": "130607595",
    "discount": "",
    "url": "https://www.sodimac.cl/sodimac-cl/articulo/130607594/Set-herramientas-manuales-250-piezas?exp=so_com"
  },
  "screws": {
    "id": "screws",
    "name": "Tornillo tirafondo 4 × 40 mm",
    "price": 26590,
    "hash": "8d2a1db111fbd62eeca82b2c26221d11b3ff57e4"
  }
};
  const profiles = {
    deco:{name:'Diseño y decoración',project:'Mi nuevo living',projectCount:'8 productos',projectPhoto:H.living,categories:[['Muebles',H.living],['Iluminación',H.bedroom],['Cocina',H.kitchen],['Organización',H.pantry]],offers:[['Dale vida a tu casa','30%','en muebles y decoración','d1717fd98b348ccd83e025cbd3203192a1f29878'],['Ilumina tu casa','25%','en iluminación','08bec6b4d45768a6bbe71d0d123ec133624b5136'],['Ordena y renueva','25%','en organización','85c95e46216914341c8e2414331499c8c474084e'],['Tu nuevo espacio','30%','en muebles','671dbbbbabd57a9580c9a197a34ab8cc5f1d14f4']],visited:['chair','sideTable'],feed:['lamp','rioTable','touchLamp'],pins:[['Espacios pequeños, grandes ideas',H.bedroom],['Una cocina para compartir',H.kitchen],['El orden también se diseña',H.pantry]],advert:'Renueva tu espacio',adLabel:'Publicidad'},
    general:{name:'Compras cotidianas',project:'Ordenar la casa',projectCount:'6 productos guardados',projectPhoto:H.pantry,categories:[['Organización',H.pantry],['Jardín',H.garden],['Herramientas',H.tools],['Decoración',H.living]],offers:[['Todo en su lugar','25%','en organización','3f40ab53cfaffa922d2d4aa24df979a81278fa04'],['Todo en su lugar','25%','en organización','6f9bdfe6d9ce6b58891a218406895aeda918de63'],['Renueva tu cocina','30%','en seleccionados','82f8479ab5bb7f8f0d126f4de3ac2aaa979da6e0'],['Disfruta tu terraza','25%','en exterior','5629c61cb01f46e9921d2da8d9ee90b7ad6ca59f']],visited:['box','trunk'],feed:['drawers','planters','basket'],pins:[['Cada cosa en su lugar',H.kitchen],['Soluciones que sí caben',H.pantry],['Un rincón para desconectar',H.garden]],advert:'Orden que se nota',adLabel:'Publicidad · Organización'},
    pro:{name:'Construcción y oficio',project:'Remodelación cocina',projectCount:'12 materiales · Mano de obra por cotizar',projectPhoto:H.tools,categories:[['Herramientas',H.drill],['Organización',H.organizer],['Terminaciones',H.kitchen],['Materiales',H.tools]],offers:[['Tu próxima obra empieza aquí','30%','en herramientas','7a84ea2d0df007c47df778b3e497ba28c2b61a5c'],['Equipa tu obra','30%','en herramientas','821b37bf5afa0db964baca358c56cfce18609c2f'],['Orden para trabajar','25%','en organización','c5713c66d58aa559d307b3cb1c8c4806644234c2'],['Termina tu proyecto','25%','en seleccionados','32027020d0579cfbbe927eee3fa72a794efc48e0']],visited:['drill','toolkit'],feed:['tileCutter','wedges','tools250'],pins:[['Una cocina, de principio a fin',H.kitchen],['Terminaciones que hacen la diferencia',H.bedroom],['Todo a mano en la obra',H.tools]],advert:'Hazlo a tu manera',adLabel:'Publicidad · Herramientas'}
  };
  const bfOffers=[['Black Friday','40%','en productos seleccionados','e6aff11c7aa597dcd98812d6fa9108803642b168'],['Ordena y ahorra','40%','en organización','279dc1fb877dd6077f051971db837029f0dad188'],['Tu casa, tu estilo','30%','en muebles','a0a08b04b70d4feb1222ee1d2de9b2436f2d60a8'],['Listo para la obra','30%','en herramientas','f44adc9a0d79b5ef27d6ceda4f5afdbb9ed2db1e']];
  const interests=[['Decoración',H.living],['Organización',H.pantry],['Jardín y terraza',H.garden],['Herramientas',H.tools],['Cocina',H.kitchen],['Construcción',H.drill]];
  const initial = () => ({screen:'welcome',profile:'deco',interests:new Set(['Decoración','Organización','Cocina']),newUser:true,guest:false,bf:false,cart:[],paymentCodes:[],favorites:new Set(),visited:[],savedIdeas:new Set(),name:'',email:'',selectedScrew:1,projectName:'',storeEntry:'store-home',storeBanner:true,moreOpen:false,caseKey:'start',history:[]});
  let state = initial();
  const app=$('#app');
  const motionObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const video=entry.target.matches('video');
      entry.target.classList.toggle('motion-visible',entry.isIntersecting&&entry.intersectionRatio>=(video ? 0.2 : 0.05));
      if(video)syncVideoPlayback(entry.target);
    }
  },{threshold:[0,.05,.2]});
  document.addEventListener('visibilitychange',()=>{
    document.documentElement.classList.toggle('motion-suspended',document.hidden);
    app.querySelectorAll('video').forEach(syncVideoPlayback);
  });
  function syncVideoPlayback(video){
    video.muted=true;
    if(video.classList.contains('motion-visible')&&!document.hidden){video.play().catch(()=>{});}else video.pause();
  }
  function prepareVideos(){
    for(const video of app.querySelectorAll('video')){
      video.muted=true;
      motionObserver.observe(video);
    }
  }
  const money=(value)=>'$'+Math.round(value).toLocaleString('es-CL');
  const brand=()=>`<span class="brand"><img src="assets/logo.svg" alt="Sodimac"></span>`;
  const status=()=>`<div class="status" aria-label="Barra de estado ilustrativa"><span>9:41</span><span class="signals"><img src="assets/status-levels.svg" width="78" height="14" alt=""></span></div>`;
  const button=(label,action,extra='')=>`<button class="button ${extra}" data-action="${action}">${label}</button>`;
  const back=(target)=>`<button class="mobile-back" data-action="go:${target}" aria-label="Volver">${icon('arrow-left')}</button>`;
  function toast(text){if(state.screen!=='store-product'){scopeNotice(text);return;}const el=$('#toast');el.innerHTML=icon('check')+'<span>'+escape(text)+'</span>';el.classList.add('visible');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('visible'),2300);}
  function scopeNotice(text){$('#demo-status').textContent=text;}
  function go(screen){if(!Object.hasOwn(screenSources,screen))return;state.moreOpen=false;if((screen==='store-search'||screen==='store-scan')&&(state.screen==='home'||state.screen==='store-home'))state.storeEntry=state.screen;if(screen==='store-home'){state.storeEntry='store-home';state.caseKey='store-home';state.profile='deco';state.newUser=false;}state.history.push(state.screen);state.screen=screen;render();}
  function effectiveProduct(id){return {...products[id]};}
  function productCard(id,label='',rotateLabel=true){
    const p=effectiveProduct(id),shippingFirst=label==='Envío Plus+',offerLabel=p.discount||'Precio online';
    return `<article class="product" data-product-id="${id}" data-sku="${p.sku||id}"><div class="product-photo"><button class="product-open" data-action="product:${id}" aria-label="Ver ${escape(p.name)}">${p.image?`<img src="${p.image}" alt="${escape(p.name)}" draggable="false">`:image(p.hash,p.name)}</button><button class="favorite" data-action="favorite:${id}" aria-label="Guardar ${escape(p.name)}" aria-pressed="${state.favorites.has(id)}">${icon('heart')}</button></div><button class="product-open" data-action="product:${id}"><span class="product-name">${p.name}</span><strong class="product-price">${money(p.price)}</strong></button>${rotateLabel?`<span class="product-label-rotator ${shippingFirst?'starts-shipping':''}" aria-label="${escape(offerLabel)} y Envío Plus+"><span class="product-label discount-frame" aria-hidden="true">${offerLabel}</span><span class="product-label shipping shipping-frame" aria-hidden="true">Envío Plus+</span></span>`:label?`<span class="product-label ${label.includes('Envío')?'shipping':''}">${label}</span>`:''}${button(icon('plus')+'Agregar','add:'+id)}</article>`;
  }
  function navigation(){return `<nav class="bottom-nav" aria-label="Navegación principal">${[['Inicio','house','home'],['Categorías','layout-grid','categories'],['Carrito','shopping-cart','cart'],['Listas','list-checks','lists'],['Cuenta','user-round','account']].map(([label,i,a])=>`<button data-action="${a}" class="${a==='cart'?'nav-cart':''}" aria-label="${label}"><span class="nav-icon" aria-hidden="true">${icon(i)}</span><span class="nav-label">${label}</span></button>`).join('')}</nav>`;}
  function header(){return `<header class="app-header">${status()}<div class="header-content"><div class="header-main"><button data-action="home" aria-label="Ir a Inicio" style="padding:0">${brand()}</button><button class="search-trigger" data-action="search">${icon('search')}<span>¿Qué necesitas?</span></button><button class="header-scan-trigger" data-action="go:store-scan" aria-label="Escanear código de barras"><span class="header-scan-icon" aria-hidden="true"></span></button></div><button class="address" data-action="address">${state.newUser?'Elige tu dirección':'Enviar a Los Talaveras 120, Ñuñoa'}${icon('chevron-down')}</button></div><div class="top-tabs" aria-label="Exploración por categoría">${(state.bf?['Black Friday','Muebles','Herramientas','Organización','Cocina']:['Para ti','Muebles','Organización','Herramientas','Jardín']).map((label,i)=>`<button class="${i===0?'active':''}" data-action="${i===0?'home':'category:'+label}">${label}</button>`).join('')}</div></header>`;}
  function offer(data,secondary=false,mainSecond=false){const veil=['d1717fd98b348ccd83e025cbd3203192a1f29878','08bec6b4d45768a6bbe71d0d123ec133624b5136','82f8479ab5bb7f8f0d126f4de3ac2aaa979da6e0','5629c61cb01f46e9921d2da8d9ee90b7ad6ca59f','7a84ea2d0df007c47df778b3e497ba28c2b61a5c','32027020d0579cfbbe927eee3fa72a794efc48e0'].includes(data[3])||(mainSecond&&data[3]==='3f40ab53cfaffa922d2d4aa24df979a81278fa04');return `<button class="offer ${secondary?'secondary':''} ${veil?'environment':''}" data-action="campaign:${escape(data[0])}" aria-label="${escape(data[0])}, hasta ${data[1]} ${escape(data[2])}">${image(data[3],'')}<span class="offer-title">${data[0]}</span><small>HASTA</small><strong class="discount">${data[1]}</strong><span class="scope">${data[2]}</span></button>`;}
  const moduleTitle=(title,link='',action='')=>`<div class="module-title"><h2>${title}</h2>${link?`<button data-action="${action}">${link}</button>`:''}</div>`;
  function projectModule(p){return `<section>${moduleTitle('Sigue tu proyecto','Mis listas','lists')}${state.newUser&&!state.savedIdeas.size&&!state.favorites.size?`<div class="empty-continuity"><strong>Dale un lugar a tus ideas</strong><p>Guarda productos e ideas en una lista y retómalos aquí.</p>${button('Crear mi primera lista','create-list')}</div>`:`<button class="project-link" data-action="lists">${image(p.projectPhoto,'')}<span class="project-copy"><strong>${escape(state.projectName||p.project)}</strong><small>${state.newUser?(state.favorites.size+state.savedIdeas.size)+' elementos guardados':p.projectCount}</small></span>${icon('chevron-right')}</button>`}</section>`;}
  function visitedModule(p){const ids=state.newUser?state.visited.slice(-2).reverse():p.visited;return `<section class="visited-module">${moduleTitle('Sigue tu compra','Visitados','visited')}${ids.length?`<div class="product-grid">${ids.map(id=>productCard(id)).join('')}</div>`:`<div class="empty-continuity"><p>Los productos que visites aparecerán aquí para que puedas retomarlos.</p></div>`}</section>`;}
  const profileAds={
    deco:[{title:'Ideas para tu cocina',topic:'Cocina',video:'deco-kitchen',alt:'Cocina cálida con madera y materiales naturales'}, {title:'Dale vida a tu living',topic:'Decoración',video:'interior-living',poster:'deco-living',alt:'Living luminoso con muebles y decoración'}],
    general:[{title:'Todo en su lugar',topic:'Organización',video:'general-organization',alt:'Frascos y recipientes organizados en una cocina'}, {title:'Dale verde a tu casa',topic:'Jardín',video:'general-garden',alt:'Cuidado y riego de una planta de interior'}],
    pro:[{title:'Equipa tu próximo proyecto',topic:'Herramientas',video:'pro-drilling',alt:'Atornillado de una tabla de madera con herramienta eléctrica'}, {title:'Terminaciones que se notan',topic:'Terminaciones',video:'pro-painting',alt:'Pintura de una pared interior con rodillo'}]
  };
  function pin(data){return `<div class="pin"><div class="pin-media"><button class="product-open" data-action="idea:${escape(data[0])}" aria-label="Abrir ${escape(data[0])}">${image(data[1],data[0])}</button><button class="save-pin" data-action="idea-save:${escape(data[0])}" aria-label="Guardar idea ${escape(data[0])}" aria-pressed="${state.savedIdeas.has(data[0])}">${icon('bookmark')}</button></div><span class="pin-title">${data[0]}</span></div>`;}
  function adCard(ad){return `<article class="pin video-pin" data-ad-topic="${ad.topic}"><div class="pin-media"><video class="pin-video" src="assets/videos/${ad.video}.mp4" poster="assets/videos/${ad.poster||ad.video}.jpg" autoplay muted loop playsinline disablepictureinpicture controlslist="nodownload nofullscreen noremoteplayback" preload="metadata" aria-label="${escape(ad.alt)}"></video></div><small>Publicidad · ${ad.topic}</small><span class="pin-title">${ad.title}</span><button class="product-link" data-action="category:${ad.topic}">Ver productos</button></article>`;}
  function commercial(data,large=false){return `<article class="commercial-offer" ${large?'style="height:252px"':''}>${image(data[3],'')}<h3>${data[0]}</h3><small>HASTA</small><b>${data[1]}</b><span>${data[2]}</span>${button('Ver ofertas','campaign:'+data[0])}</article>`;}
  function feed(p){const ads=profileAds[state.profile];if(state.bf)return `<section class="home-feed">${moduleTitle('Black Friday para tu casa')}<div class="feed-campaign">${image(bfOffers[0][3],'')}<strong>Black Friday para tu casa</strong><p>Encuentra ofertas para tu<br>próximo proyecto.</p></div><div class="inspiration-columns" style="margin-top:8px"><div class="inspiration-col">${adCard(ads[0])}${commercial(bfOffers[1])}${productCard('chair')}${productCard('planters')}${commercial(bfOffers[2])}</div><div class="inspiration-col">${productCard('drill')}${commercial(bfOffers[3])}${productCard('toolkit')}${adCard(ads[1])}${commercial(bfOffers[0],true)}</div></div></section>`;
    return `<section class="home-feed">${moduleTitle('Inspírate y descubre nuevos productos')}<div class="inspiration-columns"><div class="inspiration-col">${adCard(ads[0])}${pin(p.pins[0])}${productCard(p.feed[0])}${pin(p.pins[1])}</div><div class="inspiration-col">${productCard(p.feed[1])}${pin(p.pins[2])}${adCard(ads[1])}${productCard(p.feed[2])}</div></div></section>`;
  }
  function storeInvite(){return `<section class="store-invite" aria-labelledby="store-invite-title" data-figma-node="566:1183"><h2 id="store-invite-title">Te acompañamos en la tienda</h2><div class="store-invite-row"><div class="store-invite-copy"><p>Encuentra productos, ubica el pasillo donde están y obtén ayuda.</p>${button('Ingresa al Modo tienda','go:store-search')}</div><div class="store-invite-art" aria-hidden="true">${image(H.storeExterior)}</div></div></section>`;}
  function home(inStore=false){const p=profiles[inStore?'deco':state.profile],offers=state.bf?bfOffers:p.offers;return `<div class="screen padded ${state.bf?'bf dark-chrome':''} ${inStore?'store-home':''}">${header()}${inStore&&state.storeBanner?storeBanner():''}<div class="home-body"><section aria-label="Ofertas destacadas"><div class="main-offer-slider" aria-label="Carrusel de ofertas principales">${offer(offers[0])}${offer(state.bf?profiles.pro.offers[0]:state.profile==='general'?profiles.deco.offers[0]:profiles.general.offers[0],false,true)}</div><div class="offer-slider">${offers.slice(1).map(x=>offer(x,true)).join('')}</div></section><section>${moduleTitle(state.bf?'Black Friday por categoría':'Explora categorías')}<div class="category-row">${p.categories.map(([label,hash],i)=>`<button class="category" data-action="category:${label}"><div class="photo-wrap">${image(hash,label)}${state.bf?`<span class="category-discount">Hasta ${[40,30,25,30][i]}%</span>`:''}</div><span>${label}</span></button>`).join('')}</div></section>${projectModule(p)}${visitedModule(p)}${feed(p)}${storeInvite()}</div></div>${navigation()}`;}
  function welcome(){return `<div class="screen onboarding">${status()}<div class="welcome-cover">${image(H.living,'Living luminoso con muebles y decoración')}<span class="welcome-mark"><img src="assets/logo.svg" alt="Sodimac"></span></div><div class="welcome-copy"><h1>Tu próximo proyecto<br>empieza aquí.</h1><p class="intro">Guarda ideas, retoma tus listas y encuentra lo que necesitas para tu casa o tu trabajo.</p>${button('Continuar con Apple','apple','primary')}${button('Crear cuenta con correo','go:details')}<button class="text-button" data-action="login">¿Ya tienes cuenta? Inicia sesión</button></div><button class="text-button bottom-skip" data-action="guest">Explorar como invitado</button></div>`;}
  function details(){return `<div class="screen onboarding"><div>${status()}</div><div class="onboarding-main">${back('welcome')}<form id="registration" novalidate><h1>Vamos a crear tu cuenta.</h1><div class="field"><label for="name">Nombre</label><input id="name" name="name" autocomplete="given-name" placeholder="Camila" value="${escape(state.name)}" required></div><div class="field"><label for="email">Correo electrónico</label><input id="email" name="email" type="email" autocomplete="email" placeholder="camila@correo.cl" value="${escape(state.email)}" required></div><div class="field" style="margin-bottom:0"><label for="password">Contraseña</label><input id="password" name="password" type="password" autocomplete="new-password" minlength="8" placeholder="••••••••••••" required></div><p class="helper">Usa 8 caracteres o más.</p><label class="check-row"><input name="terms" type="checkbox" required><span>Acepto los términos y la política de privacidad.</span></label><div id="form-error" class="form-error" role="alert"></div><div class="form-actions"><button class="button primary" type="submit">Crear mi cuenta</button><button class="text-button" type="button" data-action="login">Ya tengo cuenta</button></div></form></div></div>`;}
  function intent(){return `<div class="screen onboarding">${status()}<div class="onboarding-main">${back('details')}<h1>¿Qué te trae a Sodimac?</h1><p class="intro">Elige lo que más se parece a ti. Puedes cambiarlo cuando quieras.</p><div class="intent-options">${[['deco','Quiero diseñar y decorar','Ambientes, estilos y nuevas ideas.',H.living],['general','Busco cosas para mi casa','Compras prácticas para el día a día.',H.pantry],['pro','Trabajo en construcción','Herramientas, materiales y obras.',H.tools]].map(([key,title,copy,hash])=>`<button class="intent" data-action="intent:${key}">${image(hash,title)}<span class="intent-copy"><strong>${title}</strong><small>${copy}</small></span>${icon('chevron-right')}</button>`).join('')}</div></div><button class="text-button bottom-skip" data-action="skip-intent">Prefiero explorar primero</button></div>`;}
  function interestScreen(){return `<div class="screen onboarding interests-screen">${status()}<div class="onboarding-main">${back('intent')}<h1>¿Qué te interesa?</h1><p class="intro">Elige tus temas. Así verás ideas y productos más relevantes.</p><div class="interest-grid">${interests.map(([label,hash])=>`<button class="interest ${state.interests.has(label)?'selected':''}" aria-pressed="${state.interests.has(label)}" data-action="interest:${label}">${image(hash,label)}<span>${label}</span><span class="check">${icon('check')}</span></button>`).join('')}</div><div class="interests-actions">${button('Ir a mi Sodimac personalizado','finish-interests','primary')}<button class="text-button" data-action="skip-interests">Omitir por ahora</button></div></div></div>`;}
  function storeHeader(){const target=state.screen==='store-product'?'store-scan':state.screen==='store-scan'?'store-search':state.storeEntry;return `${status()}<div class="simple-top store-header" data-figma-node="552:2099"><button data-action="go:${target}" aria-label="Volver">${icon('arrow-left')}</button><div class="top-title">Modo Tienda<button class="store-change" data-action="store-change">Sodimac Ñuñoa · Cambiar</button></div><button class="store-more-trigger" data-action="store-more" aria-label="Más opciones de esta tienda" aria-expanded="${state.moreOpen}" aria-haspopup="dialog">${icon('ellipsis')}<span>Más</span></button></div>`;}
  function storeMore(){return `<div class="store-more-layer" data-figma-node="583:11939"><button class="store-more-scrim" data-action="store-more-close" tabindex="-1" aria-hidden="true"></button><section class="store-more-panel" role="dialog" aria-modal="true" aria-labelledby="store-more-title"><span class="store-more-grabber" aria-hidden="true"></span><div class="store-more-heading"><div><h2 id="store-more-title">En esta tienda</h2><p>Sodimac Ñuñoa</p></div><button class="store-more-close" data-action="store-more-close" aria-label="Cerrar menú Más">${icon('x')}</button></div><div class="store-more-options">${[['help','circle-help','Ayuda','Habla con un asesor'],['services','briefcase-business','Servicios','Revisa los servicios de la tienda'],['codes','barcode','Códigos de pago','Consulta tus códigos para comprar en tienda']].map(([id,symbol,title,copy])=>`<button class="store-more-option" data-action="store-option:${id}"><span class="store-option-symbol" aria-hidden="true">${symbol==='barcode'?'<span class="store-payment-symbol"></span>':icon(symbol)}</span><span class="store-option-copy"><strong>${title}</strong><small>${copy}</small></span><span class="store-option-chevron" aria-hidden="true">${icon('chevron-right')}</span></button>`).join('')}</div><span class="store-more-home-indicator" aria-hidden="true"></span></section></div>`;}
  function closeStoreMore(){state.moreOpen=false;render();app.querySelector('.store-more-trigger')?.focus({preventScroll:true});}
  function storePush(){return `<div class="screen store-push">${image(H.wallpaper,'Paisaje de lago y montañas','lock-wallpaper')}${status()}<div class="lock-date">Sábado, 28 de noviembre</div><div class="lock-time">9:41</div><button class="store-notification" data-action="go:store-search" aria-label="Abrir notificación de Sodimac e ingresar al modo tienda"><span class="notification-header"><span class="notification-icon">${brand()}</span><span>Sodimac</span><small>ahora</small></span><span class="notification-title">¡Bienvenido a Sodimac Ñuñoa! Ingresa al modo tienda ahora.</span><span class="notification-copy">Te ayudamos a ubicarte y encontrar tus productos.</span></button><span class="lock-home-indicator"></span></div>`;}
  function storeHome(){return home(true);}
  function storeBanner(){return `<section class="store-entry-banner"><div class="store-banner-copy"><div><strong>¡Bienvenido a Sodimac Ñuñoa!</strong><p>Te ayudamos a ubicarte y encontrar tus productos.</p></div><button data-action="dismiss-store-banner" aria-label="Cerrar banner de Modo Tienda">${icon('x')}</button></div>${button('Ingresar al modo tienda','go:store-search')}</section>`;}
  function map(){return `<div class="map-container"><div class="map-heading"><strong>Ubicación del producto</strong></div><div class="store-map"><img class="store-map-image" src="assets/store-map-current.png?v=20261130-1" width="354" height="354" alt="Plano de tienda con ruta a Pasillo 12 · estante B. Ubicación ilustrativa."></div></div>`;}
  function storeSearch(){const screwHashes=['9ee3e604b418e4f21dc54127c8b9f5da25b945e3','8d2a1db111fbd62eeca82b2c26221d11b3ff57e4','4213a5e8bb22466c9e2e0e4c180f74f8c6d40ae7','1232d054da95498a57850219e47ae277b5782360'];return `<div class="screen store-tool-screen">${storeHeader()}<div class="store-work"><div class="segmented"><button class="selected" data-action="go:store-search">Buscar</button><button data-action="go:store-scan">Escanear</button></div><form id="store-search-form" class="store-search"><input name="query" value="Tornillos" aria-label="Buscar productos en tienda"><button aria-label="Buscar" type="submit">${icon('search')}</button></form><div class="screw-results">${['4 × 30 mm','4 × 40 mm','4 × 50 mm','5 × 60 mm'].map((label,i)=>`<button class="screw-result ${i===state.selectedScrew?'selected':''}" data-action="screw:${i}" aria-label="Ubicar tornillos ${label}">${image(screwHashes[i],'Tornillos '+label)}<strong>${label}</strong><small>${['50 un.','400 un.','250 un.','25 un.'][i]}</small></button>`).join('')}</div>${map()}</div></div>${navigation()}`;}
  function storeScan(){return `<div class="screen store-tool-screen store-scan-screen">${storeHeader()}<div class="store-work"><div class="segmented"><button data-action="go:store-search">Buscar</button><button class="selected" data-action="go:store-scan">Escanear</button></div><div class="scanner-view">${image(H.camera,'Escena ilustrativa de una caja SPAX en mano dentro de una tienda','camera-scene')}<div class="scanner-mask top"></div><div class="scanner-mask bottom"></div><div class="scanner-mask left"></div><div class="scanner-mask right"></div><img class="scanner-guides" src="assets/scanner-guides.svg" alt=""><div class="scanner-caption"><strong>Enfoca el código de barras</strong><p>SPAX · 4 × 40 mm · 400 unidades</p></div><div class="scanner-action">${button('Escanear','go:store-product','primary')}</div></div></div></div>`;}
  function storeProduct(){return `<div class="screen store-product-screen" data-figma-node="319:4146">${storeHeader()}<div class="store-product"><div class="store-product-photo">${image(H.screws,'Caja oficial SPAX 4 × 40 mm de 400 unidades')}</div><div class="store-product-details"><div class="store-product-summary"><h1>Tornillo tirafondo 4 × 40 mm</h1><p class="sub">SPAX American Screw · 400 unidades</p><div class="price"><strong>$26.590</strong><small>por caja</small></div></div><section class="store-location"><h2><img src="assets/store-product/location.svg" alt="">Ubicación en esta tienda</h2><p>Pasillo 12 · estante B</p></section><section class="store-characteristics"><h2>Características</h2><p>Acero · Cabeza plana<br>Madera aglomerada · SKU 6489702</p></section></div></div></div><div class="store-product-actions">${button('<img src="assets/store-product/payment-code.svg" alt="">Agregar a códigos de pago','add-payment-code:screws','primary')}${button('<img src="assets/store-product/heart.svg" alt="">'+(state.favorites.has('screws')?'Guardado en favoritos':'Guardar en favoritos'),'favorite:screws')}<span class="product-home-indicator"></span></div>`;}
  const screenSources={welcome:'223:2',details:'223:12',intent:'223:30',interests:{deco:'223:57',general:'223:78',pro:'223:99'},home:{deco:'223:120',general:'223:735',pro:'223:1277',bf:'273:31225'},'store-push':'291:3177','store-home':'291:3206','store-search':'319:3919','store-scan':'427:5864','store-product':'319:4146'};
  const unavailableActions=new Set(['product','cart','lists','create-list','categories','category','campaign','idea','search','visited','address','messages','account','store-change','store-option']);
  function render(){const screens={welcome,details,intent,interests:interestScreen,home,'store-push':storePush,'store-home':storeHome,'store-search':storeSearch,'store-scan':storeScan,'store-product':storeProduct};app.classList.toggle('dark-chrome',state.bf&&state.screen==='home');$('#toast').classList.remove('visible');const source=screenSources[state.screen];app.dataset.figmaNode=typeof source==='string'?source:source[state.bf?'bf':state.profile];app.dataset.screen=state.screen;motionObserver.disconnect();app.querySelectorAll('video').forEach(video=>video.pause());app.innerHTML=screens[state.screen]();if(state.moreOpen){for(const child of app.children)child.inert=true;app.insertAdjacentHTML('beforeend',storeMore());}for(const label of app.querySelectorAll('.product-label-rotator'))motionObserver.observe(label);prepareVideos();for(const control of app.querySelectorAll('[data-action]')){if(unavailableActions.has(control.dataset.action.split(':')[0])){control.setAttribute('aria-disabled','true');control.title='Pantalla no incluida en este prototipo';}}if(state.moreOpen)app.querySelector('.store-more-close').focus({preventScroll:true});updateCases();}
  function chooseCase(key){if(!cases.some(x=>x[0]===key))key='start';state=initial();state.caseKey=key;scopeNotice('');if(key==='start'){render();return}state.newUser=false;state.screen='home';if(key==='bf'){state.profile='general';state.bf=true;}else if(key==='store'){state.screen='store-push';state.storeEntry='store-push';state.profile='deco';}else if(key==='store-home'){state.screen='store-home';state.profile='deco';}else state.profile=key;render();}
  const cases=[['start','Primer ingreso'],['deco','Camila · Diseño y decoración'],['general','Diego · Compras cotidianas'],['pro','Matías · Construcción y oficio'],['bf','Diego · Black Friday'],['store','Camila · Modo Tienda · Push'],['store-home','Camila · Modo Tienda · Home']];
  function updateCases(){const key=state.screen.startsWith('store')?state.caseKey==='store-home'?'store-home':'store':state.bf?'bf':state.newUser?'start':state.profile;$('#case-menu').innerHTML=cases.filter(([id])=>id!=='start').map(([id,label])=>`<button data-case="${id}" class="${id===key?'active':''}">${label}</button>`).join('');}
  document.addEventListener('click',e=>{
    const caseButton=e.target.closest('[data-case]');if(caseButton){chooseCase(caseButton.dataset.case);return}
    const control=e.target.closest('[data-action]');if(!control)return;const [action,...args]=control.dataset.action.split(':');const value=args.join(':');
    if(unavailableActions.has(action)){scopeNotice('Este control no tiene una pantalla de destino en el Flujo final.');return;}
    if(action==='go')go(value);
    else if(action==='home'){go(state.screen.startsWith('store')?'store-home':'home');}
    else if(action==='store-home'){state.storeEntry='store-home';state.caseKey='store-home';state.profile='deco';state.newUser=false;go('store-home');}
    else if(action==='dismiss-store-banner'){state.storeBanner=false;render();}
    else if(action==='store-more'){state.moreOpen=true;render();}
    else if(action==='store-more-close')closeStoreMore();
    else if(action==='guest'){state.guest=true;state.newUser=true;state.profile='general';go('home');}
    else if(action==='apple'){state.name='Camila';go('intent');}
    else if(action==='login'){state.newUser=false;state.profile='general';go('home');}
    else if(action==='intent'){state.profile=value;state.interests=new Set(value==='deco'?['Decoración','Organización','Cocina']:value==='pro'?['Herramientas','Cocina','Construcción']:['Organización','Jardín y terraza','Herramientas']);go('interests');}
    else if(action==='interest'){state.interests.has(value)?state.interests.delete(value):state.interests.add(value);control.classList.toggle('selected');control.setAttribute('aria-pressed',String(state.interests.has(value)));}
    else if(action==='finish-interests')go('home');
    else if(action==='skip-intent'||action==='skip-interests'){state.profile='general';state.interests.clear();go('home');}
    else if(action==='add-payment-code'){const item=state.paymentCodes.find(x=>x.id===value);item?item.quantity++:state.paymentCodes.push({id:value,quantity:1});toast('Agregado a códigos de pago');}
    else if(action==='add'){const item=state.cart.find(x=>x.id===value);item?item.quantity++:state.cart.push({id:value,quantity:1});toast('Producto agregado al carro');}
    else if(action==='favorite'){state.favorites.add(value);control.setAttribute('aria-pressed','true');toast('Guardado en tus favoritos');}
    else if(action==='idea-save'){state.savedIdeas.has(value)?state.savedIdeas.delete(value):state.savedIdeas.add(value);control.setAttribute('aria-pressed',String(state.savedIdeas.has(value)));scopeNotice('Selección guardada durante este recorrido.');}
    else if(action==='screw'){state.selectedScrew=Number(value);for(const item of app.querySelectorAll('.screw-result'))item.classList.toggle('selected',item===control);}
    else if(action==='restart')chooseCase('start');
  });
  document.addEventListener('keydown',e=>{
    if(!state.moreOpen)return;
    if(e.key==='Escape'){e.preventDefault();closeStoreMore();return;}
    if(e.key==='Tab'){
      const controls=Array.from(app.querySelectorAll('.store-more-panel button'));
      const first=controls[0],last=controls[controls.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  document.addEventListener('submit',e=>{
    e.preventDefault();const form=e.target;const data=new FormData(form);
    if(form.id==='registration'){const error=$('#form-error');if(!String(data.get('name')).trim()){error.textContent='Escribe tu nombre para continuar.';form.elements.name.focus();return}if(!form.elements.email.validity.valid||!data.get('email')){error.textContent='Escribe un correo electrónico válido.';form.elements.email.focus();return}if(String(data.get('password')).length<8){error.textContent='Usa una contraseña de al menos 8 caracteres.';form.elements.password.focus();return}if(!data.get('terms')){error.textContent='Acepta los términos para continuar.';return}state.name=String(data.get('name')).trim();state.email=String(data.get('email'));go('intent');}
    else if(form.id==='store-search-form')scopeNotice('Este recorrido muestra los resultados de Tornillos del diseño.');
  });
  $('#reset-demo').addEventListener('click',()=>chooseCase('start'));
  const params=new URLSearchParams(location.search);if(params.get('embedded')==='1')document.body.classList.add('embedded');
  const stage=document.querySelector('.demo-stage');
  function fit(){
    const viewportHeight=window.visualViewport?.height||innerHeight;
    document.documentElement.style.setProperty('--preview-height',viewportHeight+'px');
    const style=getComputedStyle(stage),bounds=stage.getBoundingClientRect();
    const horizontalPadding=parseFloat(style.paddingLeft)+parseFloat(style.paddingRight);
    const verticalPadding=parseFloat(style.paddingTop)+parseFloat(style.paddingBottom);
    const availableWidth=Math.max(0,stage.clientWidth-horizontalPadding);
    const availableHeight=Math.max(0,Math.min(stage.clientHeight,viewportHeight-Math.max(0,bounds.top))-verticalPadding);
    const scale=Math.min(1,availableHeight/874,availableWidth/402);
    document.documentElement.style.setProperty('--device-scale',scale);
  }
  window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);
  const stageObserver=new ResizeObserver(fit);stageObserver.observe(stage);
  fit();chooseCase(params.get('case')||'start');
  window.addEventListener('message',e=>{if(e.source!==parent)return;if(location.protocol!=='file:'&&e.origin!==location.origin)return;if(e.data?.type==='demo-case')chooseCase(e.data.case);});
})();
