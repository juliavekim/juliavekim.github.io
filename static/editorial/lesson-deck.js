const lessons = [
  { paper: '#c8adff', formula: 'L₄ = ⅜    ·    R₄ = ⅝', en: ['Computational calculus', 'How much area lies under a curve?'], fr: ['Calcul numérique', 'Quelle est l’aire sous une courbe ?'], tr: ['Sayısal analiz', 'Bir eğrinin altında ne kadar alan var?'] },
  { paper: '#91cbff', formula: 'P(↑) = |α|²', en: ['Quantum mechanics', 'What can a spin measurement tell us?'], fr: ['Mécanique quantique', 'Que révèle une mesure du spin ?'], tr: ['Kuantum mekaniği', 'Spin ölçümü bize ne söyler?'] },
  { paper: '#ffc297', formula: 'SE(X̄) = σ / √n', en: ['Statistics', 'How precise is a sample mean?'], fr: ['Statistiques', 'Quelle est la précision d’une moyenne estimée ?'], tr: ['İstatistik', 'Örneklem ortalaması ne kadar hassastır?'] },
  { paper: '#ffabba', formula: 't = d / v', en: ['Quantitative test prep', 'Same distance, different speeds. What is the average speed?'], fr: ['Préparation aux examens', 'Même distance, deux vitesses. Quelle vitesse moyenne ?'], tr: ['Sayısal sınav hazırlığı', 'Aynı mesafe, iki farklı hız. Ortalama hız nedir?'] }
];

function plotPath(points) {
  return points.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2)).join(' ');
}

function lessonDiagram(index) {
  const label = (x, y, text) => `<text x="${x}" y="${y}">${text}</text>`;
  const line = (d, colour = 'currentColor') => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  let figure;
  if (index === 0) {
    const steps = Array.from({length: 4}, (_, i) => {
      const x = 48 + i * 55;
      return `<rect x="${x}" y="${113 - (i + 1) * 22}" width="55" height="${(i + 1) * 22}" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-dasharray="3 4"/><rect x="${x}" y="${113 - i * 22}" width="55" height="${i * 22}" fill="currentColor" fill-opacity=".4"/>`;
    }).join('');
    figure = steps + line('M48 16V113H294', '#bfc2cd') + line('M48 113L268 25') + label(50, 133, '0') + label(264, 133, '1') + label(218, 20, 'f(x) = x');
  } else if (index === 1) {
    figure = '<circle cx="152" cy="72" r="49" fill="currentColor" fill-opacity=".07" stroke="currentColor"/><ellipse cx="152" cy="72" rx="49" ry="14" fill="none" stroke="currentColor" stroke-dasharray="4 4"/>' +
      line('M152 128V15m-4 6 4-6 4 6', '#bfc2cd') + line('M152 72l29-32m-9 2 9-2-1 9') + label(161, 18, '|↑⟩') + label(162, 129, '|↓⟩') + label(195, 43, '|ψ⟩');
  } else if (index === 2) {
    const density = (sd, peak) => plotPath(Array.from({length: 109}, (_, i) => {
      const x = 30 + 2.5 * i;
      return [x, 111 - peak * Math.exp(-0.5 * ((x - 165) / sd) ** 2)];
    }));
    const wide = density(47, 40), narrow = density(23.5, 80);
    figure = `<path d="${narrow}Z" fill="currentColor" opacity=".14"/>` + line(wide, '#f0b893') + line(narrow) + line('M24 112H300', '#bfc2cd') + label(161, 131, 'μ') + label(186, 37, 'n = 40') + label(223, 84, 'n = 10');
  } else {
    figure = line('M37 56H282m-9-6 9 6-9 6') + line('M282 98H37m9-6-9 6 9 6', '#f2c7ae') + label(101, 43, '60 km · 30 km/h') + label(101, 124, '60 km · 60 km/h');
  }
  return `<svg class="lesson-diagram" viewBox="0 0 320 142" aria-hidden="true">${figure}</svg>`;
}

class LessonDeck extends HTMLElement {
  connectedCallback() {
    const lang = ['en', 'fr', 'tr'].includes(this.lang) ? this.lang : 'en';
    const labels = {en:['Previous example','Next example','Pause','Play'], fr:['Exemple précédent','Exemple suivant','Pause','Lecture'], tr:['Önceki örnek','Sonraki örnek','Duraklat','Oynat']}[lang];
    this.innerHTML = `<div class="lesson-stack">${lessons.map((lesson, index) => {
      const [subject, question] = lesson[lang];
      return `<article class="lesson-card" style="--paper:${lesson.paper}"><small>${subject}</small><h2>${question}</h2><div class="lesson-board">${lessonDiagram(index)}<span class="formula">${lesson.formula}</span></div></article>`;
    }).join('')}</div><div class="lesson-controls"><button aria-label="${labels[0]}">←</button><button class="playback"></button><button aria-label="${labels[1]}">→</button></div>`;
    const cards = [...this.querySelectorAll('article')];
    const [previous, playback, next] = this.querySelectorAll('button');
    let current = 0;
    const show = step => {
      current = (current + step + cards.length) % cards.length;
      cards.forEach((card, index) => {
        const depth = (index - current + cards.length) % cards.length;
        card.dataset.depth = depth;
        card.setAttribute('aria-hidden', String(depth !== 0));
      });
    };
    const play = enabled => {
      clearInterval(this.timer);
      this.timer = enabled ? setInterval(() => { if (!document.hidden && !this.matches(':hover, :focus-within')) show(1); }, 6000) : null;
      playback.textContent = enabled ? labels[2] : labels[3];
    };
    previous.onclick = () => { play(false); show(-1); };
    next.onclick = () => { play(false); show(1); };
    playback.onclick = () => play(!this.timer);
    show(0);
    play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  disconnectedCallback() { clearInterval(this.timer); }
}
customElements.define('lesson-deck', LessonDeck);
