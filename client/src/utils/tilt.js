/** 3D tilt handlers — attach to any element with className "tilt". */
export function onTiltMove(e) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover:hover)').matches) return;
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `perspective(1100px) rotateX(${-py * 9}deg) rotateY(${px * 11}deg) translateY(-2px)`;
}

export function onTiltLeave(e) {
  const card = e.currentTarget;
  card.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
  card.style.transform = '';
  setTimeout(() => { card.style.transition = ''; }, 500);
}

export const tiltProps = { onMouseMove: onTiltMove, onMouseLeave: onTiltLeave };
