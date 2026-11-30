const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    observer.unobserve(entry.target);
    if (!reducedMotion.matches) entry.target.querySelector('.motion-play').click();
  }
}, {threshold: 0.55});

for (const demo of document.querySelectorAll('[data-case-motion]')) {
  const steps = [...demo.querySelectorAll('[data-step]')];
  const statuses = [...demo.querySelectorAll('.motion-status p')];
  const play = demo.querySelector('.motion-play');
  let timer;

  function showStep(phase) {
    demo.dataset.phase = phase;
    steps.forEach((button, index) => {
      button.setAttribute('aria-pressed', index === phase);
      statuses[index].hidden = index !== phase;
    });
  }

  function stop() {
    clearTimeout(timer);
    timer = undefined;
    play.textContent = '重播演示';
  }

  steps.forEach((button, index) => {
    button.addEventListener('click', () => {
      observer.unobserve(demo);
      stop();
      showStep(index);
    });
  });

  play.addEventListener('click', () => {
    observer.unobserve(demo);
    if (timer !== undefined) {
      stop();
      return;
    }

    let phase = 0;
    showStep(phase);
    play.textContent = '暂停演示';

    function advance() {
      phase += 1;
      if (phase === steps.length) {
        stop();
        return;
      }
      showStep(phase);
      timer = setTimeout(advance, 2100);
    }

    timer = setTimeout(advance, 2100);
  });

  observer.observe(demo);
}
