// Reusable click-through stepper for .flow-stepper SVG diagrams.
document.querySelectorAll('.flow-stepper').forEach((root) => {
  const btns = [...root.querySelectorAll('[data-step-btn]')];
  const nodes = [...root.querySelectorAll('[data-step]')];
  const caps = [...root.querySelectorAll('[data-step-caption]')];
  if (!btns.length) return;

  function show(target) {
    btns.forEach((b) => {
      const on = b.dataset.stepBtn === target;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    caps.forEach((c) => {
      c.classList.toggle('is-active', c.dataset.stepCaption === target);
    });
    nodes.forEach((n) => {
      if (target === 'all') {
        n.classList.remove('is-dim', 'is-active');
        return;
      }
      const steps = n.dataset.step.split(/\s+/);
      const hit = steps.includes(target);
      n.classList.toggle('is-active', hit);
      n.classList.toggle('is-dim', !hit);
    });
  }

  btns.forEach((b) => b.addEventListener('click', () => show(b.dataset.stepBtn)));
  show(btns[0].dataset.stepBtn);
});
