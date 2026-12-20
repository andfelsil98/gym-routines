(() => {
  'use strict';
  // Use only verified name/equipment matches from the original CC0 media catalog.
  // A verified filename is not a visual/clinical endorsement; review exercise technique independently.
  const BASE = 'https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@723c84faac2cb6e09c3d3efda4e2b64753c3bd29/media/video/';
  const videos = {
    'Hip thrust con barra': {slug:'barbell-hip-thrust',kind:'exact'},
    'Abducción en máquina': {slug:'hip-abduction-machine',kind:'exact'},
    'Jalón al pecho': {slug:'lat-pull-down',kind:'exact'},
    'Elevaciones laterales': {slug:'dumbbell-lateral-raise',kind:'variant',warning:'Esta demostración utiliza mancuernas. Verifica que sea la variante que harás.'},
    'Remo sentado': {slug:'seated-cable-row',kind:'variant',warning:'Demostración de remo sentado en polea. Si usas otra máquina, el movimiento puede variar.'},
    'Face pull': {slug:'cable-face-pull',kind:'exact'},
    'Remo con pecho apoyado': {slug:'chest-supported-dumbbell-row',kind:'variant',warning:'Esta referencia usa mancuernas y banco con apoyo del pecho.'},
    'Puente de glúteos / hip thrust (variante)': {slug:'bodyweight-glute-bridge',kind:'variant',warning:'Muestra puente de glúteos en suelo, no hip thrust con banco.'},
    'Abducción en máquina o banda': {slug:'hip-abduction-machine',kind:'variant',warning:'Demostración con máquina; si usas banda, la ejecución cambia.'}
  };
  // Curated instructional videos: exact movement, no third-party video copying.
  // Links below were checked against publicly identified video titles.
  // YouTube may still block embedding on some devices; direct link stays available.
  const youtube = {
    'Prensa inclinada (rango cómodo)': {id:'p5dCqF7wWUw',title:'How To Use The Leg Press Machine',note:'Utiliza únicamente un rango cómodo para la rodilla.'},
    'Patada de glúteo en polea': {id:'SqO-VUEak2M',title:'How To Do Cable Kickbacks'},
    'Curl de bíceps': {id:'XE_pHwbst04',title:'Bicep Curls — Dumbbell Form & Technique',note:'El tutorial utiliza mancuernas.'},
    'Dead bug': {id:'bxn9FBrt4-A',title:'How to do a Dead Bug · NASM'},
    'Remo con mancuerna apoyada': {id:'pYcpY20QaE8',title:'Single-Arm Dumbbell Row · Scott Herman',note:'Ajusta el apoyo al banco para tu variante.'},
    'Peso muerto rumano': {id:'7j-2w4-P14I',title:'Romanian Deadlift · Nuffield Health'},
    'Extensión de cadera a 45° (énfasis glúteo)': {id:'rldDk_3id_A',title:'Glute Focused 45 Degree Back Extension · Jess Johnson'},
    'Pull-through en polea': {id:'IU-ERkjTKXA',title:'How to properly perform cable pull through'},
    'Press de hombros con mancuernas': {id:'qEwKCR5JCog',title:'How To Dumbbell Shoulder Press · Scott Herman'},
    'Trotadora': {id:'56hogeADi5U',title:'Treadmill Running Technique · The Body Mechanic',note:'Si correr provoca dolor de rodilla, no continúes con el trote.'}
  };
  const queries = {
    'Prensa inclinada (rango cómodo)':'prensa inclinada ejercicio técnica rango cómodo',
    'Curl de bíceps':'curl bíceps de pie técnica',
    'Trotadora':'técnica correr caminadora principiante',
    'Extensión de cadera a 45° (énfasis glúteo)':'hiperextensión 45 grados énfasis glúteos técnica',
    'Remo con mancuerna apoyada':'remo mancuerna una mano apoyada banco técnica',
    'Abducción en máquina o banda':'abducción cadera máquina técnica',
    'Puente de glúteos / hip thrust (variante)':'puente glúteos suelo técnica'
  };
  const dialog = document.createElement('dialog');
  dialog.className='technique-dialog';
  dialog.setAttribute('aria-label','Guía de técnica');
  dialog.innerHTML='<div class="technique-modal"><div class="technique-top"><div><span class="technique-kicker">LAUFIT / GUÍA DE TÉCNICA</span><h2 id="technique-name"></h2></div><button class="technique-close" type="button" aria-label="Cerrar demostración">✕</button></div><div id="technique-player"></div><div id="technique-description"></div><div class="technique-source" id="technique-source"></div></div>';
  document.body.append(dialog);
  const player=dialog.querySelector('#technique-player');
  const description=dialog.querySelector('#technique-description');
  const source=dialog.querySelector('#technique-source');
  function close(){
    const video=dialog.querySelector('video');
    if(video){video.pause();video.removeAttribute('src');video.load()}
    const iframe=dialog.querySelector('iframe');if(iframe)iframe.removeAttribute('src');
    if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');
  }
  dialog.querySelector('.technique-close').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  function linkFor(name){
    return 'https://www.youtube.com/results?search_query='+encodeURIComponent(queries[name]||(name+' técnica correcta ejercicio'));
  }
  function addLink(textContent,url){
    const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=textContent;
    source.append(a);
  }
  function notice(message){
    const p=document.createElement('p');p.className='technique-missing';p.textContent=message;player.append(p);
  }
  function show(name,notes){
    dialog.querySelector('#technique-name').textContent=name;
    player.replaceChildren();source.replaceChildren();description.replaceChildren();
    const match=videos[name],yt=youtube[name];
    if(match){
      const video=document.createElement('video');
      video.className='technique-video';video.src=BASE+match.slug+'.mp4';video.controls=true;video.loop=true;video.muted=true;video.autoplay=true;video.playsInline=true;video.preload='metadata';
      video.setAttribute('aria-label','Demostración de '+name);
      video.onerror=()=>{player.replaceChildren();notice('La demostración no está disponible en este momento. Abre el enlace de tutoriales para ver otra demostración.')};
      player.append(video);
      const pill=document.createElement('span');pill.className='technique-kind '+(match.kind==='exact'?'technique-exact':'technique-variant');pill.textContent=match.kind==='exact'?'Ejercicio identificado':'Variante de referencia';source.append(pill);
      if(match.warning){const p=document.createElement('p');p.className='technique-warning';p.textContent=match.warning;description.append(p)}
    }else if(yt){
      const frame=document.createElement('iframe');
      frame.className='technique-video technique-youtube';
      frame.src='https://www.youtube-nocookie.com/embed/'+yt.id+'?rel=0';
      frame.title=yt.title;frame.loading='lazy';frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.setAttribute('allowfullscreen','');
      player.append(frame);
      const pill=document.createElement('span');pill.className='technique-kind';pill.textContent='Tutorial de YouTube';source.append(pill);
      if(yt.note){const extra=document.createElement('p');extra.className='technique-warning';extra.textContent=yt.note;description.append(extra)}
      addLink('Abrir tutorial en YouTube ↗','https://www.youtube.com/watch?v='+yt.id);
    }else{
      notice('Todavía no hay un video integrado de esta variante. Puedes consultar tutoriales externos desde el enlace inferior.');
    }
    const p=document.createElement('p');p.textContent=notes||'';description.append(p);
    addLink('Ver otros tutoriales ↗',linkFor(name));
    if(!dialog.open){if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','')}
  }
  const container=document.getElementById('sessionContent');
  if(!container)return;
  function enhance(){
    container.querySelectorAll('.exercise').forEach(row=>{
      if(row.querySelector('.technique-trigger'))return;
      const title=row.querySelector('h4');if(!title)return;
      const name=title.textContent.trim();
      const btn=document.createElement('button');btn.type='button';btn.className='technique-trigger';
      btn.setAttribute('aria-label','Ver técnica de '+name);
      btn.textContent=(videos[name]||youtube[name])?'▶ Ver técnica':'↗ Más tutoriales';
      btn.addEventListener('click',()=>show(name,row.querySelector('p')?.textContent||''));
      title.parentElement.append(btn);
    })
  }
  new MutationObserver(enhance).observe(container,{childList:true,subtree:true});
  enhance();
})();
