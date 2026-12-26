// The wall and the collections row are ordinary sideways scrollers; this only adds their arrows.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
for (const box of document.querySelectorAll('.scroller')) {
  const track = box.querySelector('.track');
  const walk = box.querySelector('.walk');
  const [back, on] = walk.querySelectorAll('button');
  const update = () => {
    const room = track.scrollWidth - track.clientWidth;
    walk.hidden = room < 8;
    back.disabled = track.scrollLeft < 4;
    on.disabled = track.scrollLeft > room - 4;
  };
  const go = (step) => track.scrollBy({ left: step * track.clientWidth * 0.7, behavior: calm.matches ? 'auto' : 'smooth' });
  back.addEventListener('click', () => go(-1));
  on.addEventListener('click', () => go(1));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  addEventListener('load', update);
  update();
}
