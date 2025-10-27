// RBStudio - Neon Star Button
(function(){
  const btn = document.getElementById('rbButton');
  const tag = document.getElementById('rbTag');

  function createStar(x, y) {
    const star = document.createElement('div');
    star.className = 'star';

    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 180;
    const tx = Math.cos(angle) * distance + 'px';
    const ty = Math.sin(angle) * distance + 'px';
    const rot = (Math.random() * 720 - 360) + 'deg';
    const scale = 0.6 + Math.random() * 1.1;
    const size = 8 + Math.random() * 10;
    const dur = 700 + Math.random() * 600;

    star.style.setProperty('--s', size + 'px');
    star.style.setProperty('--tx', tx);
    star.style.setProperty('--ty', ty);
    star.style.setProperty('--rot', rot);
    star.style.setProperty('--scale', scale);
    star.style.setProperty('--dur', dur + 'ms');

    star.style.left = x - size/2 + 'px';
    star.style.top  = y - size/2 + 'px';

    requestAnimationFrame(() => {
      star.classList.add('shoot');
    });

    setTimeout(() => star.remove(), dur + 120);
    return star;
  }

  btn.addEventListener('click', () => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;

    // Fade en botón y texto
    btn.classList.add('fade');
    tag.classList.add('fade');

    // Estrellas
    const COUNT = 42;
    for (let i = 0; i < COUNT; i++) {
      document.body.appendChild(createStar(cx, cy));
    }

    // Ocultar ambos tras la animación
    setTimeout(() => {
      btn.style.visibility = 'hidden';
      tag.style.visibility = 'hidden';
      btn.style.pointerEvents = 'none';
    }, 620);
  });
})();