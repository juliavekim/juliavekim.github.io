const lessons = [
  { paper: '#eee3eb', formula: 'L₄ = ⅜    ·    R₄ = ⅝', en: ['Computational calculus', 'How much area lies under a curve?'], fr: ['Calcul numérique', 'Quelle est l’aire sous une courbe ?'], tr: ['Sayısal analiz', 'Bir eğrinin altında ne kadar alan var?'] },
  { paper: '#e2eaf4', formula: 'P(↑) = |α|²', en: ['Quantum mechanics', 'What can a spin measurement tell us?'], fr: ['Mécanique quantique', 'Que révèle une mesure du spin ?'], tr: ['Kuantum mekaniği', 'Spin ölçümü bize ne söyler?'] },
  { paper: '#f5e6cf', formula: 'SE(X̄) = σ / √n', en: ['Statistics', 'How precise is a sample mean?'], fr: ['Statistiques', 'Quelle est la précision d’une moyenne estimée ?'], tr: ['İstatistik', 'Örneklem ortalaması ne kadar hassastır?'] },
  { paper: '#e4e0f1', formula: 't = d / v', en: ['Quantitative test prep', 'Same distance, different speeds. What is the average speed?'], fr: ['Préparation aux examens', 'Même distance, deux vitesses. Quelle vitesse moyenne ?'], tr: ['Sayısal sınav hazırlığı', 'Aynı mesafe, iki farklı hız. Ortalama hız nedir?'] }
];

class LessonDeck extends HTMLElement {
  connectedCallback() {
    const lang = ['en', 'fr', 'tr'].includes(this.lang) ? this.lang : 'en';
    const labels = {en:['Previous example','Next example','Pause','Play'], fr:['Exemple précédent','Exemple suivant','Pause','Lecture'], tr:['Önceki örnek','Sonraki örnek','Duraklat','Oynat']}[lang];
    this.innerHTML = `<div class="lesson-stack">${lessons.map(lesson => {
      const [subject, question] = lesson[lang];
      return `<article class="lesson-card" style="--paper:${lesson.paper}"><small>${subject}</small><h2>${question}</h2><span class="formula">${lesson.formula}</span></article>`;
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
