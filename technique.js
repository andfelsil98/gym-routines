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
    'Remo ergómetro': {slug:'concept-2-rowing-machine',kind:'exact'},
    "Farmer's carry (mancuernas)": {slug:'farmers-walk',kind:'exact'},
    'Remo con pecho apoyado': {slug:'chest-supported-dumbbell-row',kind:'variant',warning:'Esta referencia usa mancuernas y banco con apoyo del pecho.'},
    'Puente de glúteos / hip thrust (variante)': {slug:'bodyweight-glute-bridge',kind:'variant',warning:'Muestra puente de glúteos sin peso, NO hip thrust en banco.'}
  };
  const queries = {
    'Hip thrust con barra':'barbell hip thrust woman proper form',
    'Prensa inclinada (rango cómodo)':'45 degree leg press woman proper form',
    'Abducción en máquina':'hip abduction machine woman exercise',
    'Patada de glúteo en polea':'cable glute kickback woman proper form',
    'Jalón al pecho':'lat pulldown woman correct form',
    'Elevaciones laterales':'dumbbell lateral raise woman technique',
    'Remo sentado':'seated cable row woman technique',
    'Curl de bíceps':'biceps curl woman standing proper form',
    'Face pull':'cable face pull woman proper form',
    'SkiErg (técnica)':'skierg technique woman beginner',
    'Remo ergómetro':'rowing machine technique woman beginner',
    "Farmer's carry (mancuernas)":'dumbbell farmers carry woman proper form',
    'Sled pull (arrastre de trineo)':'hyrox sled pull technique woman',
    'Trotadora':'treadmill running form woman beginner',
    'Peso muerto rumano':'romanian deadlift woman correct technique',
    'Extensión de cadera a 45° (énfasis glúteo)':'45 degree glute back extension woman form',
    'Pull-through en polea':'cable pull through woman technique',
    'Puente de glúteos / hip thrust (variante)':'glute bridge woman technique',
    'Peso muerto rumano a una pierna asistido':'supported single leg romanian deadlift woman',
    'Frog pumps':'frog pumps woman correct form',
    'Abducción en máquina o banda':'seated hip abduction machine woman',
    'Remo con pecho apoyado':'chest supported dumbbell row woman',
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
    if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');
  }
  dialog.querySelector('.technique-close').addEventListener('click',close);
  dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
  function linkFor(name){
    return 'https://www.youtube.com/results?search_query='+encodeURIComponent(queries[name]||(name+' woman exercise proper form'));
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
    const match=videos[name];
    if(match){
      const video=document.createElement('video');
      video.className='technique-video';video.src=BASE+match.slug+'.mp4';video.controls=true;video.loop=true;video.muted=true;video.autoplay=true;video.playsInline=true;video.preload='metadata';
      video.setAttribute('aria-label','Demostración de '+name);
      video.onerror=()=>{player.replaceChildren();notice('La demostración no está disponible en este momento. Usa el enlace para ver ejemplos con una entrenadora.')};
      player.append(video);
      const pill=document.createElement('span');pill.className='technique-kind '+(match.kind==='exact'?'technique-exact':'technique-variant');pill.textContent=match.kind==='exact'?'Ejercicio identificado':'Variante de referencia';source.append(pill);
      if(match.warning){const p=document.createElement('p');p.className='technique-warning';p.textContent=match.warning;description.append(p)}
    }else{
      notice('Todavía no hay un video integrado que corresponda con precisión a esta variante. En lugar de mostrar un ejercicio distinto, te dejamos una búsqueda específica con demostraciones de mujeres.');
    }
    const p=document.createElement('p');p.textContent=notes||'';description.append(p);
    addLink('Ver demostraciones con mujeres ↗',linkFor(name));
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
      btn.textContent=videos[name]?'▶ Ver técnica':'↗ Buscar técnica';
      btn.addEventListener('click',()=>show(name,row.querySelector('p')?.textContent||''));
      title.parentElement.append(btn);
    })
  }
  new MutationObserver(enhance).observe(container,{childList:true,subtree:true});
  enhance();
})();
