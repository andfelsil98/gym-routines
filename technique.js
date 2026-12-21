(() => {
  'use strict';
  // Each exercise has a direct, title-matched tutorial from YouTube. No search-only buttons.
  const videos=ROUTINE_DATA.videos;
  const dialog=document.createElement('dialog');
  dialog.className='technique-dialog';
  dialog.setAttribute('aria-labelledby','technique-name');
  dialog.innerHTML='<div class="technique-modal"><div class="technique-top"><div><span class="technique-kicker">LAUFIT / GUÍA DE TÉCNICA</span><h2 id="technique-name"></h2></div><button class="technique-close" type="button" aria-label="Cerrar demostración">✕</button></div><div id="technique-player"></div><div id="technique-description"></div><div class="technique-source" id="technique-source"></div></div>';
  document.body.append(dialog);
  const player=dialog.querySelector('#technique-player'),description=dialog.querySelector('#technique-description'),source=dialog.querySelector('#technique-source');
  let opener=null;
  function clear(){player.replaceChildren()}
  function close(){clear();if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');opener?.focus({preventScroll:true})}
  dialog.querySelector('.technique-close').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  dialog.addEventListener('close',clear);
  function show(name,yt,notes,button){
    opener=button;dialog.querySelector('#technique-name').textContent=name;clear();description.replaceChildren();source.replaceChildren();
    const frame=document.createElement('iframe');
    frame.className='technique-video technique-youtube';
    frame.src='https://www.youtube-nocookie.com/embed/'+yt.id+'?rel=0'+(yt.start?'&start='+yt.start:'');
    frame.title=yt.title;frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.setAttribute('allowfullscreen','');
    frame.referrerPolicy='strict-origin-when-cross-origin';
    player.append(frame);
    const title=document.createElement('p');title.textContent=yt.title;description.append(title);
    if(yt.note){const p=document.createElement('p');p.className='technique-warning';p.textContent=yt.note;description.append(p)}
    if(notes){const p=document.createElement('p');p.textContent=notes;description.append(p)}
    const a=document.createElement('a');a.href='https://www.youtube.com/watch?v='+yt.id+(yt.start?'&t='+yt.start+'s':'');a.target='_blank';a.rel='noopener noreferrer';a.textContent='Abrir este video en YouTube ↗';source.append(a);
    const caption=document.createElement('p');caption.textContent='Si YouTube impide la reproducción integrada, abre el mismo tutorial con el enlace.';source.append(caption);
    if(!dialog.open){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','')}
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('button[data-technique],button[data-official-video]');if(!button)return;
    if(button.hasAttribute('data-official-video')){show('Las 8 estaciones oficiales',ROUTINE_DATA.hyrox.officialVideo,'Referencia para conocer el deporte; no son las cargas ni movimientos obligatorios de tu rutina.',button);return}
    const name=button.dataset.technique,yt=videos[name];if(yt)show(name,yt,button.dataset.notes||'',button);
  });
})();
