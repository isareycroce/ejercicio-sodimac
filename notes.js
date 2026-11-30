(() => {
  let channel;
  try{channel=new BroadcastChannel('sodimac-presentation');}catch{document.querySelector('#title').textContent='Abre la presentación con el servidor local';document.querySelector('#timing').textContent='Ejecuta Abrir presentación.command o python3 scripts/serve.py para sincronizar las notas.';return;}
  const display=data=>{if(data?.type!=='state')return;document.querySelector('#position').textContent=(data.index+1)+' / '+data.total;document.querySelector('#title').textContent=data.slide.title;document.querySelector('#timing').textContent='Tiempo de esta diapositiva: '+data.slide.minutes+' min · Acumulado previsto: '+data.elapsed.toFixed(2).replace('.',',')+' min';document.querySelector('#notes').replaceChildren(...data.slide.notes.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));document.querySelector('#next').textContent='Siguiente: '+data.next;};
  channel.onmessage=e=>display(e.data);channel.postMessage({type:'request'});
  try{display(JSON.parse(localStorage.getItem('sodimac-presenter')));}catch{}
  document.querySelector('#prev').onclick=()=>channel.postMessage({type:'navigate',delta:-1});document.querySelector('#next-button').onclick=()=>channel.postMessage({type:'navigate',delta:1});
})();
