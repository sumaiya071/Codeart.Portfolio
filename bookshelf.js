// ============ BOOKSHELF: "My story" section (trial) ============
// To add a photo later: put the file in public/image/ and set photo: './public/image/your-file.jpg'
(function () {
  var shelf = document.getElementById('storyShelf');
  var panel = document.getElementById('storyPanel');
  if (!shelf || !panel) return;

  var books = [
    { t: 'School', y: 'Childhood', c: '#E8A0B4', k: '#3b1d27', h: 62, w: 50,
      kick: 'Chapter 01', head: 'The girl with the drawing book.',
      body: 'Drawing competitions, painting and making things by hand.',
      learn: 'Learned to notice detail', ph: 'Drawing competition photo', photo: '' },
    { t: 'B.Tech', y: 'Petroleum Eng.', c: '#2F6F73', k: '#FAEBD7', h: 82, w: 62,
      kick: 'Chapter 02', head: 'Four years of engineering.',
      body: 'Petroleum Engineering, RTU Kota. It taught me how to think.',
      learn: 'Systems, data, real constraints', ph: 'College photo', photo: '' },
    { t: 'Web dev', y: 'Course', c: '#E0B341', k: '#2a2108', h: 70, w: 48,
      kick: 'Chapter 03', head: 'How products get built.',
      body: 'A full-stack course at Naresh IT showed me I love designing.',
      learn: 'Design that ships as code', ph: 'Photo from the course (optional)', photo: '' },
    { t: 'Jobskart', y: '2024 – 25', c: '#3A5BA0', k: '#FAEBD7', h: 88, w: 54, lean: true,
      kick: 'Chapter 04', head: 'My first design job.',
      body: 'Web and mobile, in a two-person design team.',
      learn: 'Ship fast, iterate on feedback', ph: 'Work photo (optional)', photo: '',
      link: '#work', lt: 'See the Jobskart work' },
    { t: 'French Tweets', y: '2025', c: '#3E7A4F', k: '#FAEBD7', h: 76, w: 50,
      kick: 'Chapter 05', head: 'Design meets brand.',
      body: 'UI, visual design and content for the brand.',
      learn: 'Design for attention', ph: 'Work photo (optional)', photo: '',
      link: 'https://www.behance.net/gallery/259071373/French-Tweets-Visual-Digital-Content-Design', lt: 'See the French Tweets case study' },
    { t: 'Freelance', y: '2026', c: '#ff7700', k: '#1a0d05', h: 84, w: 48,
      kick: 'Chapter 06', head: 'Real projects, end to end.',
      body: 'Fitro’s SaaS design system, the V-Market case study and social content.',
      learn: 'Own it, research to handoff', ph: 'Photo of you at work', photo: '',
      link: '#work', lt: 'See Fitro and V-Market' },
    { t: '2026', y: 'Takeaway', c: '#FAEBD7', k: '#121110', h: 96, w: 68, last: true,
      kick: 'Chapter 07 · The 2026 edition', photo: './public/image/me-2026.webp' }
  ];

  var slides = [
    '<small>02 / 07 · My story</small><s>“You’re a petroleum engineer.”</s><s>“You don’t have a design degree.”</s><h5>And two years of designing anyway.</h5><p class="sl-foot">Kept going, for those who saw the idea before the degree ;)</p>',
    '<small>03 / 07 · Where it started</small><h5>I’ve loved art and craft since school.</h5><p>Drawing · Painting · Art &amp; craft</p><p class="sl-foot">That same creative side now goes into every project I design.</p>',
    '<small>04 / 07 · The unfair advantage</small><h5>Engineering taught me to think. Design let me create.</h5><p class="sl-foot">Like Fitro: a design system built like an engineer, a brand designed like an artist.</p>',
    '<small>05 / 07 · The switch</small><h5>So I followed the creative side.</h5><p class="sl-foot">Best detour I ever took.</p>',
    '<small>06 / 07 · How I work</small><h5>Every idea I work on starts as a question.</h5><p class="sl-foot">Humans first, pixels later.</p>',
    '<small>07 / 07 · The takeaway</small><h5>A degree shows where you started.</h5><h5 class="o">Your work shows where you’re going.</h5><p class="sl-foot has-walker"><span class="walker" aria-hidden="true"><img src="./public/image/notion-face.png" alt=""></span>Now let’s talk about where you’re going.</p>'
  ];

  shelf.innerHTML = books.map(function (b, i) {
    return '<button class="story-book' + (b.lean ? ' lean' : '') + (b.last ? ' glow' : '') + '" type="button" aria-pressed="false" data-i="' + i +
      '" style="background:' + b.c + ';color:' + b.k + ';height:' + b.h + '%;width:' + b.w + 'px">' +
      '<span class="t">' + b.t + '</span><span class="y">' + b.y + '</span></button>';
  }).join('');

  var cur = -1, si = 0;
  var opened = {};
  function lastSlide() {
    var seen = Object.keys(opened).filter(function (k) { return +k < books.length - 1; }).length;
    var others = books.length - 1;
    if (seen >= others) {
      return '<small>01 / 07 · Before we start</small><h5>You opened every single book.</h5><p>You’re my kind of reader. Here’s the last chapter.</p>';
    }
    if (seen > 0) {
      return '<small>01 / 07 · Before we start</small><h5>You read a few chapters first. Nice.</h5><p>Here’s how it ends.</p>';
    }
    return '<small>01 / 07 · Before we start</small><h5>Skipped straight to 2026, didn’t you?</h5><p>It’s okay, most people do. Here’s the short version.</p>';
  }
  function allSlides() { return [lastSlide()].concat(slides); }
  var phone = window.matchMedia('(max-width: 820px)');

  // phones: the chapter opens as a card that slides up over the shelf, so it shows right where you tapped
  var backdrop = document.createElement('div');
  backdrop.className = 'story-backdrop';
  var sheet = document.createElement('div');
  sheet.className = 'story-panel story-sheet';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.setAttribute('aria-label', 'Chapter');
  sheet.innerHTML = '<button class="story-close" type="button" aria-label="Close chapter">×</button><div class="story-sheet-body"></div>';
  document.body.appendChild(backdrop);
  document.body.appendChild(sheet);
  var sheetBody = sheet.querySelector('.story-sheet-body');
  var lastBook = null;
  var lockY = 0;
  function openSheet() {
    backdrop.classList.add('on');
    sheet.classList.add('on');
    sheet.scrollTop = 0;
    // lock the page where it is (iPhone Safari jumps to the top with overflow:hidden alone)
    lockY = window.pageYOffset || document.documentElement.scrollTop || 0;
    document.body.style.top = -lockY + 'px';
    document.documentElement.classList.add('story-sheet-open');
    setTimeout(function () { sheet.querySelector('.story-close').focus({ preventScroll: true }); }, 50);
  }
  function closeSheet() {
    if (!sheet.classList.contains('on')) return;
    backdrop.classList.remove('on');
    sheet.classList.remove('on');
    document.documentElement.classList.remove('story-sheet-open');
    document.body.style.top = '';
    window.scrollTo(0, lockY);
    if (lastBook) lastBook.focus({ preventScroll: true });
  }
  backdrop.addEventListener('click', closeSheet);
  // swipe the chapter down to close it, like a native iPhone sheet (the handle bar on top)
  var dragY = null, dragDy = 0;
  sheet.addEventListener('touchstart', function (e) {
    if (sheet.scrollTop > 0 || e.touches.length !== 1) { dragY = null; return; }
    dragY = e.touches[0].clientY; dragDy = 0;
  }, { passive: true });
  sheet.addEventListener('touchmove', function (e) {
    if (dragY === null) return;
    dragDy = e.touches[0].clientY - dragY;
    if (dragDy <= 0) { sheet.style.transition = ''; sheet.style.transform = ''; return; }
    if (e.cancelable) e.preventDefault();
    sheet.style.transition = 'none';
    sheet.style.transform = 'translateY(' + dragDy + 'px)';
    backdrop.style.opacity = String(Math.max(0, 1 - dragDy / 400));
  }, { passive: false });
  sheet.addEventListener('touchend', function () {
    if (dragY === null) return;
    sheet.style.transition = ''; backdrop.style.opacity = '';
    var far = dragDy > 90;
    dragY = null; dragDy = 0;
    sheet.style.transform = '';
    if (far) closeSheet();
  });
  sheet.querySelector('.story-close').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  // Set to false to show the dashed 'add photo' boxes again while you collect photos
  var HIDE_EMPTY_PHOTOS = true;
  function photoBox(b, cls) {
    if (!b.photo && HIDE_EMPTY_PHOTOS) return '';
    return b.photo ? '<div class="' + cls + ' has-img"><img src="' + b.photo + '" alt="Sumaiya Parvej"></div>' : '<div class="' + cls + '">' + (b.ph || 'Your photo') + '</div>';
  }
  function refreshScroll() {
    if (typeof locoScroll !== 'undefined' && locoScroll.update) locoScroll.update();
  }
  function showSlide() {
    var s = document.getElementById('storySl');
    if (!s) return;
    var list = allSlides();
    s.innerHTML = list[si];
    document.getElementById('storySn').textContent = (si + 1) + ' of ' + list.length;
    // the book stops at its first and last page instead of looping back to the start
    document.getElementById('storyPv').disabled = si === 0;
    document.getElementById('storyNx').disabled = si === list.length - 1;
  }
  function open(i, fromTap) {
    cur = i;
    var b = books[i];
    if (fromTap || i !== 0) opened[i] = true;
    var onPhone = phone.matches;
    var box = onPhone ? sheetBody : panel;
    panel.innerHTML = '';
    sheetBody.innerHTML = '';
    Array.prototype.forEach.call(shelf.children, function (e, j) { e.setAttribute('aria-pressed', j === i); });
    if (b.last) {
      si = 0;
      box.innerHTML = '<div class="ch"><span class="ch-k">' + b.kick + '</span>' +
        '<div class="story-open"><div class="cover"><div class="cover-top">' + photoBox(b, 'cph') + '</div>' +
        '<h4>What 2 years of designing <b>taught me.</b></h4><div class="imprint"><small>Sumaiya Parvej · UI/UX Designer</small><small class="ed">2026 Edition · of my life</small></div></div>' +
        '<div class="page"><div class="sl" id="storySl"></div><div class="nav">' +
        '<button type="button" id="storyPv" aria-label="Previous slide">‹</button><span id="storySn"></span>' +
        '<button type="button" id="storyNx" aria-label="Next slide">›</button></div></div></div></div>';
      showSlide();
      document.getElementById('storyPv').onclick = function () { if (si > 0) { si--; showSlide(); } };
      document.getElementById('storyNx').onclick = function () { if (si < allSlides().length - 1) { si++; showSlide(); } };
    } else {
      box.innerHTML = '<div class="ch" style="--dot:' + b.c + '">' +
        '<span class="ch-k">' + b.kick + ' · ' + b.y + '</span>' +
        '<h3>' + b.head + '</h3><p>' + b.body + '</p>' +
        '<span class="ch-learn">' + b.learn + '</span>' + photoBox(b, 'story-photo') +
        (b.link ? (b.link.charAt(0) === '#'
          ? '<a class="story-go" href="' + b.link + '">' + b.lt + ' →</a>'
          : '<a class="story-go" href="' + b.link + '" target="_blank" rel="noopener">' + b.lt + ' ↗<span class="sr-only"> (opens Behance in a new tab)</span></a>') : '') + '</div>';
      var go = box.querySelector('.story-go');
      if (go && b.link.charAt(0) === '#') go.addEventListener('click', function (e) {
        if (typeof locoScroll !== 'undefined' && locoScroll.scrollTo) {
          e.preventDefault();
          closeSheet();
          locoScroll.scrollTo(document.querySelector(b.link));
        }
      });
    }
    if (onPhone && fromTap) openSheet();
    else refreshScroll();
  }

  shelf.addEventListener('click', function (e) {
    var b = e.target.closest('.story-book');
    if (b) { lastBook = b; open(+b.dataset.i, true); }
  });
  shelf.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var n = Math.max(0, Math.min(books.length - 1, (cur < 0 ? 0 : cur) + (e.key === 'ArrowRight' ? 1 : -1)));
    shelf.children[n].focus();
    if (!phone.matches) open(n);
  });
  // laptop: the first chapter is open from the start; phone: nothing opens until a book is tapped
  if (!phone.matches) open(0);
  phone.addEventListener && phone.addEventListener('change', function () { closeSheet(); if (!phone.matches) open(cur < 0 ? 0 : cur); });
})();
