(() => {
  'use strict';
  // Verified against the exercise catalog at the pinned Git commit (127 clips).
  const CDN = 'https://cdn.jsdelivr.net/gh/namnq/workout-free-videos@723c84faac2cb6e09c3d3efda4e2b64753c3bd29/media/video/';
  // Only use actual exercise slugs from the source library; variants must be labeled.
  const clips = {
    'Hip thrust con barra': ['barbell-hip-thrust', 'exact'],
    'Prensa inclinada (rango cómodo)': ['leg-press', 'variant', 'La demostración es de prensa de piernas; ajusta el rango a tu tolerancia.'],
    'Abducción en máquina': ['hip-abduction-machine', 'exact'],
    'Patada de glúteo en polea': ['glute-kick-back', 'variant', 'La biblioteca muestra una variante de patada de glúteo; confirma el equipo antes de copiarla.'],
    'Jalón al pecho': ['lat-pull-down', 'exact'],
    'Elevaciones laterales': ['dumbbell-lateral-raise', 'exact'],
    'Remo sentado': ['seated-cable-row', 'exact'],
    'Curl de bíceps': ['standing-barbell-curl', 'variant', 'Demostración del curl con barra; utiliza la variante indicada en tu gimnasio.'],
    'Remo unilateral': ['bent-over-dumbbell-row', 'variant', 'Muestra una variante inclinada con mancuerna; ajusta el apoyo a tu ejercicio.'],
    'Face pull': ['cable-face-pull', 'exact'],
    'Peso muerto rumano': ['stiff-leg-deadlift', 'variant', 'Es peso muerto con piernas rígidas, NO un rumano idéntico: en el rumano mantén las rodillas ligeramente flexionadas.'],
    'Extensión de cadera a 45° (énfasis glúteo)': ['hyperextension', 'variant', 'Ejemplo de extensión de espalda; para enfatizar glúteo, haz el movimiento desde la cadera sin hiperextender la columna.'],
    'Jalón con agarre neutro': ['v-bar-pull-down', 'variant', 'Demostración con agarre en V; el agarre neutro específico puede variar.'],
    'Pájaros / reverse fly': ['machine-reverse-fly', 'variant', 'Muestra la variante en máquina; cambia según el equipo utilizado.'],
    'Remo con pecho apoyado': ['chest-supported-dumbbell-row', 'exact'],
    'Curl martillo': ['standing-hammer-curl', 'exact'],
    'Pullover en polea': ['straight-arm-lat-pull-down', 'variant', 'Ejemplo de jalón con brazos rectos, patrón similar al pullover en polea.'],
    'Extensión de tríceps en polea': ['cable-tricep-extension-with-v-bar', 'variant', 'Demostración con barra en V. El accesorio puede ser diferente.'],
    'Dead bug': ['dead-bug', 'exact'],
    'Puente de glúteos / hip thrust (variante)': ['bodyweight-glute-bridge', 'variant', 'Muestra puente de glúteos sin peso, no hip thrust con barra.'],
    'Abducción en máquina o banda': ['hip-abduction-machine', 'variant', 'La demostración corresponde a la máquina, no a la banda.']
  };
  const searches = {
    'Pull-through en polea': 'pull through polea técnica ejercicio glúteos',
    'Peso muerto rumano a una pierna asistido': 'peso muerto rumano unilateral asistido técnica',
    'Frog pumps': 'frog pumps ejercicio técnica glúteos',
    'Trotadora': 'correr en trotadora técnica postura'
  };
  const dialog = document.createElement('dialog');
  dialog.className = 'technique-dialog';
  dialog.setAttribute('aria-label', 'Demostración de técnica');
  dialog.innerHTML = '<div class="technique-modal"><div class="technique-top"><div><span class="technique-kicker">GUÍA VISUAL</span><h2 id="technique-name"></h2></div><button class="technique-close" aria-label="Cerrar demostración" type="button">✕</button></div><div id="technique-player"></div><p id="technique-description"></p><div class="technique-source" id="technique-source"></div></div>';
  document.body.append(dialog);
  const videoWrap = dialog.querySelector('#technique-player');
  const desc = dialog.querySelector('#technique-description');
  const source = dialog.querySelector('#technique-source');
  function close() {
    const video = dialog.querySelector('video');
    if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  }
  dialog.querySelector('.technique-close').addEventListener('click', close);
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
  dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
  function link(name) {
    const query = searches[name] || (name + ' ejercicio técnica correcta');
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query);
  }
  function show(name, notes) {
    dialog.querySelector('#technique-name').textContent = name;
    videoWrap.replaceChildren();
    source.replaceChildren();
    const match = clips[name];
    if (match) {
      const video = document.createElement('video');
      video.className = 'technique-video';
      video.src = CDN + match[0] + '.mp4';
      video.controls = true;
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'none';
      video.setAttribute('aria-label','Demostración: ' + name);
      video.onerror = () => {
        videoWrap.replaceChildren();
        const fallback = document.createElement('p');
        fallback.textContent = 'No fue posible cargar este video. Puedes buscar otra demostración con el enlace inferior.';
        fallback.className = 'technique-error';
        videoWrap.append(fallback);
      };
      videoWrap.append(video);
      const label = document.createElement('span');
      label.className = 'technique-kind ' + (match[1] === 'exact' ? 'technique-exact' : 'technique-variant');
      label.textContent = match[1] === 'exact' ? 'Demostración del ejercicio' : 'Variante de referencia';
      source.append(label);
    } else {
      const missing = document.createElement('div');
      missing.className = 'technique-missing';
      missing.textContent = 'Aún no hay un clip verificado para esta variante. Puedes consultar demostraciones externas.';
      videoWrap.append(missing);
    }
    desc.textContent = (match && match[2] ? match[2] + ' ' : '') + (notes || '');
    const external = document.createElement('a');
    external.href = link(name);
    external.target = '_blank';
    external.rel = 'noopener noreferrer';
    external.textContent = 'Buscar más demostraciones ↗';
    source.append(external);
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }
  }
  const container = document.getElementById('sessionContent');
  function enhance() {
    container.querySelectorAll('.exercise').forEach(row => {
      if (row.querySelector('.technique-trigger')) return;
      const title = row.querySelector('h4');
      if (!title) return;
      const name = title.textContent.trim();
      const notes = row.querySelector('p')?.textContent || '';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'technique-trigger';
      btn.innerHTML = '<span aria-hidden="true">▶</span> Ver técnica';
      btn.setAttribute('aria-label','Ver técnica de ' + name);
      btn.addEventListener('click', () => show(name, notes));
      title.parentElement.append(btn);
    });
  }
  const observer = new MutationObserver(enhance);
  observer.observe(container, {childList:true,subtree:true});
  enhance();
})();
