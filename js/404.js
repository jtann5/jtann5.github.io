document.addEventListener('DOMContentLoaded', () => {
  const image = document.querySelector('.status-image');
  const canTrackPointer = window.matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
  );

  if (!image || !canTrackPointer.matches) return;

  let animationFrame;

  function updateGlow(event) {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = window.requestAnimationFrame(() => {
      const bounds = image.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width) * 100;
      const y = ((event.clientY - bounds.top) / bounds.height) * 100;

      image.style.setProperty('--glow-x', `${x.toFixed(2)}%`);
      image.style.setProperty('--glow-y', `${y.toFixed(2)}%`);
    });
  }

  image.addEventListener('pointerenter', () => {
    image.classList.add('is-pointer-active');
  });

  image.addEventListener('pointermove', updateGlow);

  image.addEventListener('pointerleave', () => {
    window.cancelAnimationFrame(animationFrame);
    image.classList.remove('is-pointer-active');
    image.style.setProperty('--glow-x', '50%');
    image.style.setProperty('--glow-y', '50%');
  });
});
