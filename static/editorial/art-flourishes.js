(()=>{
const drawings=[
`<g class="bulb-glow"><path fill="#fff1af" d="M30 40C13 16 29 3 44 7C61 11 65 27 53 40L50 48H34Z"/><path fill="#ead5a0" d="M34 48h16v7H34z"/><path d="M38 59h8M40 47V32l-6-6m6 6 9-6M10 17l-7-3M69 17l7-3M42 0v-7M14 43l-6 4M67 43l6 4" fill="none"/><path d="m18 1 4 6m42-6-4 6" fill="none"/></g>`,
`<g class="magic-note n1"><path fill="#f4cde8" d="M19 47c-12-3-16 9-7 11 6 2 11-4 7-11Z"/><path d="M20 49V20l16-4v24" fill="none"/><path fill="#f4cde8" d="M35 38c-12-3-16 9-7 11 6 2 11-4 7-11Z"/></g><g class="magic-note n2"><path fill="#e4d7fa" d="M60 30c-10-3-14 7-6 9 6 1 10-4 6-9Z"/><path fill="none" d="M61 32V8q15 5 9 15"/></g><g class="note-stars" fill="#fff3d2" stroke="#b38a66"><path d="m43 47 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><path d="m13 5 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z"/></g>`,
`<g class="wing-beat"><path fill="#c4e6f2" stroke="#7395ac" stroke-width="2.2" d="M40 37C33 27 22 15 5 12Q2 11 6 17L14 27C15 34 21 39 31 40L24 43 20 47 24 51 23 55 28 58 30 63Q37 64 41 44L44 38C46 20 56 7 72 2Q76 0 73 6L70 17C72 28 67 36 56 40Q66 42 68 49L66 53 67 57 62 60 60 64Q49 63 44 45Z"/><path fill="none" stroke="#91b2c8" stroke-width="1.1" d="M8 16Q26 20 38 36M71 6Q52 17 46 35M24 48Q36 42 40 43M47 42Q61 43 64 50"/></g><path fill="#7395ac" stroke="#7395ac" stroke-width="1.2" d="M40 32q0 11 5 20 0-12-5-20Z"/><path fill="none" stroke="#7395ac" stroke-width="1.2" d="M41 34q-5-12-10-13m11 14q0-12 4-16"/>`,
`<g class="kiss-mark" transform="rotate(-18 33 31)"><path class="kiss-upper" d="M10 31C17 27 19 16 26 19L33 24 39 19C46 15 49 26 56 29 46 33 39 30 33 32 25 31 19 35 10 31Z" fill="#c95776" stroke="#a84967" stroke-width="1"/><path class="kiss-lower" d="M11 34C22 36 26 33 33 35 40 32 47 34 55 32 49 43 43 48 33 48 23 48 17 42 11 34Z" fill="#dc7891" stroke="#b95775" stroke-width="1"/><path d="M20 38q12 8 23 0" fill="none" stroke="#f6b1c0" stroke-width="1.5" opacity=".8"/></g>`
];
const slugs=['tutoring','teaching','website-design','outreach'];
function prepareTiles(){document.querySelectorAll('.service-tile').forEach(tile=>{if(tile.querySelector('.card-art-scene'))return;const img=tile.querySelector('img');if(!img)return;const scene=document.createElement('span');scene.className='card-art-scene service-artwork';const plane=document.createElement('span');plane.className='card-art-plane';plane.dataset.artSlug=tile.getAttribute('href').split('/').filter(Boolean).pop();scene.append(plane);tile.append(scene);function size(){if(!img.naturalWidth)return;const w=img.clientWidth,h=img.clientHeight;const scale=Math.max(w/img.naturalWidth,h/img.naturalHeight);const iw=img.naturalWidth*scale,ih=img.naturalHeight*scale;plane.style.cssText='position:absolute;width:'+iw+'px;height:'+ih+'px;left:'+((w-iw)/2)+'px;top:'+((h-ih)/2)+'px';}img.addEventListener('load',size);new ResizeObserver(size).observe(img);size();});}
// Use the rendered image bounds so the effects follow the painting through the crop.
function artworkEffectsLayer(anchor) {
  const image = anchor.querySelector('img');
  if (!image || !anchor.closest('.service-editorial-page')) return anchor;
  const layer = document.createElement('span');
  layer.className = 'artwork-effects-layer';
  layer.setAttribute('aria-hidden', 'true');
  anchor.append(layer);

  function align() {
    if (!image.naturalWidth || !image.clientWidth || !image.clientHeight) return;
    const style = getComputedStyle(image);
    const [x, y] = style.objectPosition.split(' ').map(value => parseFloat(value) / 100);
    const scale = Math.max(image.clientWidth / image.naturalWidth, image.clientHeight / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    layer.style.width = width + 'px';
    layer.style.height = height + 'px';
    layer.style.left = (image.clientWidth - width) * x + 'px';
    layer.style.top = (image.clientHeight - height) * y + 'px';
  }

  image.addEventListener('load', align);
  new ResizeObserver(align).observe(image);
  align();
  return layer;
}
function add(){prepareTiles();document.querySelectorAll('.service-artwork>a,.card-art-plane').forEach(a=>{if(a.querySelector('.art-flourish'))return;const i=slugs.indexOf(a.dataset.artSlug||location.pathname.split('/').filter(Boolean).pop());if(i<0)return;a.classList.add('art-playful','art-playful-'+i);const el=document.createElement('span');el.className='art-flourish refined-art';el.setAttribute('aria-hidden','true');el.innerHTML='<svg viewBox="0 0 84 72" fill="none" stroke="#806b75" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+drawings[i]+'</svg>';if(i===3){el.innerHTML='<svg viewBox="0 0 60 70"><g class="kiss-mark"><path d="M28 20C23 5 5 10 7 25c2 12 18 18 30 27-6-12-3-16 4-23C57 12 38 3 28 20Z" fill="#d87997" stroke="#b46584" stroke-width="1.3"/></g></svg>';}if(i===1){el.classList.add('candle-flames');const svg=el.querySelector('svg');svg.setAttribute('viewBox','0 0 488 624');const flame='<path d="M0 0C-9-5-6-12-1-19c-1 7 7 9 6 14Q5 0 0 0Z" fill="#ffd984" stroke="#dba14d" stroke-width="1.2"/><path d="M0-2Q-4-5 0-10 4-5 0-2Z" fill="#fff4cb" stroke="none"/>';svg.innerHTML=[[291,292],[326,299],[361,301]].map(([x,y],n)=>'<g transform="translate('+x+' '+y+')"><g class="candle-flicker flame-'+n+'">'+flame+'</g></g>').join('');}if(i===2){el.classList.add('perched-bird');el.innerHTML='<svg viewBox="0 0 80 70" fill="none" stroke="#668a9e" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M42 39q12 10 29 7-11 10-28 0" fill="#97c5db"/><path d="M29 17c-9-5-17 4-13 11 3 6 1 14 7 19 8 7 23 0 24-8-9 0-12-7-13-13q0-6-5-9Z" fill="#bedeea"/><path d="M29 29q12 1 15 12-13 3-15-12Z" fill="#92bdd3"/><path d="m16 23-9 3 9 2" fill="#e8cda2" stroke="#ac9476" stroke-width=".8"/><circle cx="24" cy="21" r="1.3" fill="#466477" stroke="none"/><path d="m28 48 1 11m9-13-3 13m-9 0h7m0 0h7" stroke="#927c65" stroke-width="1.2"/></svg>' ;}
const layer = artworkEffectsLayer(a);
if (i === 2) {
  const blossom = el.cloneNode(false);
  blossom.classList.replace('perched-bird', 'hat-blossom');
  blossom.innerHTML = `<svg viewBox="0 0 32 32" stroke="#a36d73" stroke-opacity=".65" stroke-width=".85" stroke-linejoin="round">
    <path d="M16 15C7 9 12 3 16 6c3-5 10-1 3 9Z" fill="#efd0ca"/>
    <path d="M17 16c6-9 14-6 10-1 5 3-1 9-9 4Z" fill="#dcaaa7"/>
    <path d="M17 18c10 1 10 9 5 8-1 5-8 2-7-7Z" fill="#cf9493"/>
    <path d="M15 18c2 9-6 12-7 7-5 0-4-7 5-9Z" fill="#e4b3af"/>
    <path d="M14 17C4 21 1 13 6 12c-1-5 7-5 10 3Z" fill="#f0c6bf"/>
    <circle cx="16" cy="16.5" r="2.2" fill="#b98668" stroke="none"/>
  </svg>`;
  layer.append(blossom);
  if (a.classList.contains('card-art-plane')) return;
}
layer.append(el);});}
new MutationObserver(add).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});add();
})();
