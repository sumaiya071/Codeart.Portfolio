/* About: drag the orange circle over the line art to see the real photo.
   After REVEAL_AFTER ms of dragging, the whole photo opens and the circle
   flies back to its corner saying "hi, I'm Sumaiya!". */
(function () {
  var REVEAL_AFTER = 6000;   // try 5000–8000 and keep what feels right

  var box = document.getElementById('aboutReveal');
  var lens = document.getElementById('revealLens');
  if (!box || !lens) return;
  var wrap = box.closest('.about-stickers');
  var line = box.querySelector('.reveal-line');
  var photo = box.querySelector('.reveal-photo');
  var dragging = false, startX = 0, startY = 0, dx = 0, dy = 0;
  var explored = 0, lastT = 0, found = false;
  var downX = 0, downY = 0, downT = 0;

  // a quick tap (not a drag) on the circle jumps to "The Plot Twist" section
  function goToStory() {
    var target = document.getElementById('story');
    if (!target) return;
    if (typeof locoScroll !== 'undefined' && locoScroll.scrollTo) locoScroll.scrollTo(target);
    else target.scrollIntoView({ behavior: 'smooth' });
  }
  lens.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToStory(); }
  });

  function enable() { box.classList.add('has-reveal'); wrap.classList.add('reveal-on'); }
  if (line.complete && line.naturalWidth) enable();
  else { line.addEventListener('load', enable); line.addEventListener('error', function () { line.remove(); }); }

  function moveLens() {
    lens.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    var l = lens.getBoundingClientRect(), b = box.getBoundingClientRect();
    photo.style.setProperty('--x', (l.left + l.width / 2 - b.left) + 'px');
    photo.style.setProperty('--y', (l.top + l.height / 2 - b.top) + 'px');
    photo.style.setProperty('--r', (l.width / 2 - 2) + 'px');
  }
  function openPhoto() {
    found = true; dragging = false;
    wrap.classList.remove('dragging');
    wrap.classList.add('found');
    box.classList.add('is-open');
    photo.style.setProperty('--r', '150%');
    dx = dy = 0;
    lens.style.transform = '';          // eases back to its corner
  }

  lens.addEventListener('pointerdown', function (e) {
    if (!wrap.classList.contains('reveal-on')) return;
    e.preventDefault();
    if (found) {                         // start a new round
      found = false; explored = 0;
      wrap.classList.remove('found');
      box.classList.remove('is-open');
    }
    downX = e.clientX; downY = e.clientY; downT = performance.now();
    lens.setPointerCapture(e.pointerId);
    dragging = true; lastT = performance.now();
    startX = e.clientX - dx; startY = e.clientY - dy;
    wrap.classList.add('dragging');
    moveLens();
  });
  lens.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    dx = e.clientX - startX; dy = e.clientY - startY;
    moveLens();
    var now = performance.now();
    explored += Math.min(now - lastT, 100); lastT = now;
    if (explored >= REVEAL_AFTER) openPhoto();
  });
  function drop(e) {
    if (!dragging) return;
    var tapped = e && e.type === 'pointerup' && Math.abs(e.clientX - downX) < 6 &&
      Math.abs(e.clientY - downY) < 6 && performance.now() - downT < 350;
    dragging = false;
    wrap.classList.remove('dragging');
    photo.style.setProperty('--r', '0px');
    dx = dy = 0; lens.style.transform = '';  // back to the corner, keeps time explored so far
    if (tapped) goToStory();
  }
  lens.addEventListener('pointerup', drop);
  lens.addEventListener('pointercancel', drop);
})();
