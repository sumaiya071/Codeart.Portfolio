/* Intro: the CODE⍺RT hero shows for a moment, then hands over to About with a smooth transition:
   1. the letters of "codeart" rise and fade one by one, the wavy image softly fades away
   2. the page moves to About while the screen is dark (no visible jump)
   3. your photo and intro fade up into place
   - Plays once per visit (a reload in the same tab goes straight to About).
   - Any scroll, tap, click or key press before it starts cancels it, so nobody waits.
   - Skipped on small phones, where the hero is hidden anyway. */
(function () {
  var HOLD = 2500;   // how long the intro stays before the transition, in ms

  var hero = document.getElementById('Home');
  var about = document.getElementById('about');
  if (!hero || !about) return;
  if (location.hash && location.hash !== '#Home') return;     // someone linked to a section
  if (getComputedStyle(hero).display === 'none') return;     // hero hidden on small phones

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  try { seen = sessionStorage.getItem('codeartIntroSeen') === '1'; } catch (e) {}

  var cancelled = false, started = false;
  function cancel() { if (!started) cancelled = true; }
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) {
    window.addEventListener(ev, cancel, { once: true, passive: true });
  });

  function jumpToAbout() {
    var ls = window.locoScroll;
    if (ls && ls.scrollTo) {
      if (ls.update) ls.update();
      ls.scrollTo(about, 0, 0);
    } else {
      about.scrollIntoView({ behavior: 'auto' });
    }
  }

  // the parts of About that fade up after the switch
  function aboutParts() {
    return about.querySelectorAll('.about-top, .about-stickers, .about-intro, .about-statement, .about-trio, .about-together');
  }

  function transition() {
    if (cancelled) return;
    started = true;
    try { sessionStorage.setItem('codeartIntroSeen', '1'); } catch (e) {}

    if (reduce || typeof gsap === 'undefined') { jumpToAbout(); return; }

    var letters = hero.querySelectorAll('.page1-content h1 span');
    var others = hero.querySelectorAll('.hero-bg-shapes, .page1-content nav');
    var parts = aboutParts();

    var tl = gsap.timeline({
      onComplete: function () {
        // put the hero back the way it was, for anyone who scrolls up later
        gsap.set(letters, { clearProps: 'all' });
        gsap.set(others, { clearProps: 'all' });
      }
    });
    // 1. codeart rises and fades letter by letter, the wavy image dims away
    tl.to(letters, { y: -60, opacity: 0, duration: 0.6, ease: 'power3.in', stagger: 0.05 }, 0)
      .to(others, { opacity: 0, duration: 0.8, ease: 'power2.inOut' }, 0.1)
      // 2. move to About while nothing is on screen
      .add(function () {
        gsap.set(parts, { opacity: 0, y: 40 });
        jumpToAbout();
      })
      // 3. About fades up, piece by piece
      .to(parts, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1, clearProps: 'opacity,transform' }, '+=0.15');
  }

  if (seen) setTimeout(function () { if (!cancelled) jumpToAbout(); }, 150);
  else setTimeout(transition, HOLD);
})();
