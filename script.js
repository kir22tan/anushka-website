// (() => {
//   const $ = (selector, root = document) => root.querySelector(selector);
//   const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

//   const openButton = $('#openLetter');
//   const envelope = $('#envelope');
//   const letterCard = $('#letterCard');
//   const heartDialog = $('#heartDialog');
//   const heartDialogTitle = $('#heartDialogTitle');
//   const heartDialogBody = $('#heartDialogBody');
//   const heartDialogDone = $('#heartDialogDone');
//   const heartDialogClose = $('#heartDialogClose');
//   const finalDialog = $('#finalDialog');
//   const finalDialogClose = $('#finalDialogClose');
//   const unlockFinalButton = $('#unlockFinalButton');
//   const heartCount = $('#heartCount');
//   const hudCount = $('#hudCount');
//   const finalProgressText = $('#finalProgressText');
//   const finalProgressBar = $('#finalProgressBar');
//   const lockedHint = $('#lockedHint');
//   const petalLayer = $('#petalLayer');
//   const progressBar = $('#readingProgress');
//   const foundHearts = new Set();

//   const heartNotes = {
//     1: {
//       title: 'Those eyes, bhayii ✨',
//       content: '<p>kya to sundar aakhein hain bhayii tmhri matlab 👀</p><p><strong>दिल को तैरना तो आता था मगर,<br>डुबो ले गईं तेरी नशीली आँखें।</strong></p>'
//     },
//     2: {
//       title: 'Chand bhi sharma jaaye 🌙',
//       content: '<p>kya toh hoo tumm bhaayii ekdm jaise ✨</p><p><strong>चाँद भी फीका सा लगता है तेरे सामने,</strong></p>'
//     },
//     3: {
//       title: 'Tauba taubaaa 💫',
//       content: '<p>aur tmhri hawtnesss??? tauba taubaa mtlb tmhreee 🫠</p><p><strong>हुस्न के समझने को उम्र चाहिए जानाँ,</strong></p>'
//     },
//     4: {
//       title: 'That qatil awaazzz 🎶',
//       content: '<p>aur uspe aisi qatil aawazzzzz yarrrrr tumii kaise batauuu kii 🥹</p><p><strong>नींद भी अब तो तेरी बातों की गुलाम हो गई है,<br>बिना सुने तेरी आवाज़, मेरी कोई रात पूरी नहीं होती।</strong></p>'
//     },
//     5: {
//       title: 'Baebieee, you are my universe 🌌',
//       content: '<p>baebieee, 🫀</p><p><strong>तेरी आँखें, तेरी बातें, तेरा लहजा, तेरा होना—<br>तुझमें कुछ भी अधूरा नहीं, तू मुकम्मल कायनात है मेरी।</strong></p>'
//     }
//   };

//   function updateTreasureProgress() {
//     const total = foundHearts.size;
//     heartCount.textContent = String(total);
//     hudCount.textContent = `${total} / 5`;
//     finalProgressText.textContent = `${total} of 5 little hearts found`;
//     finalProgressBar.style.width = `${(total / 5) * 100}%`;
//     if (total === 5) {
//       unlockFinalButton.disabled = false;
//       lockedHint.textContent = 'You found all five. One last letter, just for you. ♡';
//       unlockFinalButton.innerHTML = '<span>Open your last letter</span><span aria-hidden="true">♥</span>';
//       createPetalBurst(window.innerWidth / 2, window.innerHeight * .68, 22);
//     }
//   }

//   function collectHeart(button) {
//     const id = Number(button.dataset.heart);
//     if (!heartNotes[id]) return;

//     if (!foundHearts.has(id)) {
//       foundHearts.add(id);
//       button.classList.add('found');
//       button.setAttribute('aria-label', `Little heart ${id} found`);
//       button.innerHTML = '♥<span class="heart-glint">✦</span>';
//       updateTreasureProgress();
//       createPetalBurst(button.getBoundingClientRect().left + 18, button.getBoundingClientRect().top + 18, 8);
//     }

//     heartDialogTitle.textContent = heartNotes[id].title;
//     heartDialogBody.innerHTML = heartNotes[id].content;
//     if (typeof heartDialog.showModal === 'function') heartDialog.showModal();
//     else alert(heartNotes[id].content.replace(/<[^>]*>/g, ' '));
//   }

//   $$('.treasure-heart').forEach((button) => {
//     button.addEventListener('click', () => collectHeart(button));
//   });

//   heartDialogDone.addEventListener('click', () => heartDialog.close());
//   heartDialogClose.addEventListener('click', () => heartDialog.close());
//   heartDialog.addEventListener('click', (event) => {
//     const rect = heartDialog.getBoundingClientRect();
//     const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
//     if (!inside) heartDialog.close();
//   });

//   unlockFinalButton.addEventListener('click', () => {
//     if (foundHearts.size !== 5) return;
//     if (typeof finalDialog.showModal === 'function') finalDialog.showModal();
//     else alert('I love you, Anushka. ❤️ — Siddharth');
//     createPetalBurst(window.innerWidth / 2, window.innerHeight * .72, 35);
//   });
//   finalDialogClose.addEventListener('click', () => finalDialog.close());
//   finalDialog.addEventListener('click', (event) => {
//     const rect = finalDialog.getBoundingClientRect();
//     const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
//     if (!inside) finalDialog.close();
//   });

//   openButton.addEventListener('click', () => {
//     envelope.classList.add('is-open');
//     letterCard.classList.add('is-revealed');
//     openButton.innerHTML = '<span>Go on, meri jaan</span><span class="button-arrow" aria-hidden="true">♥</span>';
//     openButton.setAttribute('aria-pressed', 'true');
//     window.setTimeout(() => {
//       $('#letter').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
//     }, 280);
//   });

//   if ('IntersectionObserver' in window) {
//     const revealObserver = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) entry.target.classList.add('is-revealed');
//       });
//     }, { threshold: 0.12 });
//     revealObserver.observe(letterCard);
//   } else {
//     letterCard.classList.add('is-revealed');
//   }

//   // Soft cursor magic: tiny petals and stars follow a mouse, and taps bloom on touch screens.
//   const trailGlyphs = ['✦', '✧', '·', '♡', '✿'];
//   let lastTrailAt = 0;
//   function createPetal(x, y) {
//     const petal = document.createElement('span');
//     petal.className = 'cursor-petal';
//     petal.textContent = trailGlyphs[Math.floor(Math.random() * trailGlyphs.length)];
//     petal.style.left = `${x}px`;
//     petal.style.top = `${y}px`;
//     petal.style.setProperty('--dx', `${Math.round((Math.random() - .5) * 48)}px`);
//     petal.style.fontSize = `${10 + Math.random() * 9}px`;
//     petalLayer.appendChild(petal);
//     petal.addEventListener('animationend', () => petal.remove(), { once: true });
//   }
//   function createPetalBurst(x, y, amount = 12) {
//     for (let i = 0; i < amount; i += 1) {
//       window.setTimeout(() => createPetal(x + (Math.random() - .5) * 100, y + (Math.random() - .5) * 80), i * 22);
//     }
//   }
//   window.addEventListener('pointermove', (event) => {
//     if (event.pointerType === 'touch') return;
//     const now = performance.now();
//     if (now - lastTrailAt < 65) return;
//     lastTrailAt = now;
//     createPetal(event.clientX, event.clientY);
//   }, { passive: true });
//   window.addEventListener('pointerdown', (event) => {
//     if (event.pointerType !== 'touch') return;
//     if (event.target.closest('button, a, input, dialog')) return;
//     createPetalBurst(event.clientX, event.clientY, 5);
//   }, { passive: true });

//   // Reading progress is a quiet visual thread that stays with her throughout the page.
//   function updateReadingProgress() {
//     const scrollable = document.documentElement.scrollHeight - window.innerHeight;
//     const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
//     progressBar.style.width = `${Math.min(100, Math.max(0, amount))}%`;
//   }
//   window.addEventListener('scroll', updateReadingProgress, { passive: true });
//   window.addEventListener('resize', updateReadingProgress);
//   updateReadingProgress();

//   // Poetry carousel: swipe, keyboard, or use the little arrows.
//   const poetryTrack = $('#poetryTrack');
//   const poetryCards = $$('.poetry-card', poetryTrack);
//   const poetryDots = $$('#poetryDots span');
//   function scrollPoetry(direction) {
//     const firstCard = poetryCards[0];
//     if (!firstCard) return;
//     const distance = firstCard.getBoundingClientRect().width + 17;
//     poetryTrack.scrollBy({ left: direction * distance, behavior: 'smooth' });
//   }
//   $('.poetry-prev').addEventListener('click', () => scrollPoetry(-1));
//   $('.poetry-next').addEventListener('click', () => scrollPoetry(1));
//   poetryTrack.addEventListener('scroll', () => {
//     const step = poetryCards[0]?.getBoundingClientRect().width + 17 || 1;
//     const index = Math.max(0, Math.min(poetryDots.length - 1, Math.round(poetryTrack.scrollLeft / step)));
//     poetryDots.forEach((dot, i) => dot.classList.toggle('active', i === index));
//   }, { passive: true });
//   poetryTrack.addEventListener('keydown', (event) => {
//     if (event.key === 'ArrowRight') scrollPoetry(1);
//     if (event.key === 'ArrowLeft') scrollPoetry(-1);
//   });

//   // Optional photo carousel. It stays out of the way until photos.js contains actual photos.
//   const photos = Array.isArray(window.ANUSHKA_PHOTOS) ? window.ANUSHKA_PHOTOS : [];
//   const photoSection = $('#little-moments');
//   const photoTrack = $('#photoTrack');
//   if (photos.length > 0) {
//     photoSection.hidden = false;
//     photos.forEach((photo, index) => {
//       if (!photo || !photo.src) return;
//       const figure = document.createElement('figure');
//       figure.className = 'photo-card';
//       figure.style.setProperty('--tilt', `${[-1.5, 1.1, -.6, 1.6, -.9][index % 5]}deg`);
//       const img = document.createElement('img');
//       img.src = photo.src;
//       img.alt = photo.alt || photo.caption || `A memory ${index + 1}`;
//       img.loading = 'lazy';
//       const caption = document.createElement('figcaption');
//       caption.textContent = photo.caption || 'a little moment ♡';
//       figure.append(img, caption);
//       photoTrack.appendChild(figure);
//     });

//     const movePhotos = (direction) => {
//       const card = photoTrack.querySelector('.photo-card');
//       if (!card) return;
//       const gap = Number.parseFloat(getComputedStyle(photoTrack).gap) || 15;
//       photoTrack.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
//     };
//     $('.photo-prev').addEventListener('click', () => movePhotos(-1));
//     $('.photo-next').addEventListener('click', () => movePhotos(1));

//     let autoTimer;
//     const stopAuto = () => window.clearInterval(autoTimer);
//     const startAuto = () => {
//       stopAuto();
//       if (photos.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
//       autoTimer = window.setInterval(() => {
//         const maxScroll = photoTrack.scrollWidth - photoTrack.clientWidth;
//         if (photoTrack.scrollLeft >= maxScroll - 8) photoTrack.scrollTo({ left: 0, behavior: 'smooth' });
//         else movePhotos(1);
//       }, 4300);
//     };
//     photoTrack.addEventListener('mouseenter', stopAuto);
//     photoTrack.addEventListener('mouseleave', startAuto);
//     photoTrack.addEventListener('touchstart', stopAuto, { passive: true });
//     photoTrack.addEventListener('touchend', () => window.setTimeout(startAuto, 1800), { passive: true });
//     startAuto();
//   }
// })();


(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const openButton = $('#openLetter');
  const envelope = $('#envelope');
  const letterCard = $('#letterCard');
  const heartDialog = $('#heartDialog');
  const heartDialogTitle = $('#heartDialogTitle');
  const heartDialogBody = $('#heartDialogBody');
  const heartDialogDone = $('#heartDialogDone');
  const heartDialogClose = $('#heartDialogClose');
  const finalDialog = $('#finalDialog');
  const finalDialogClose = $('#finalDialogClose');
  const unlockFinalButton = $('#unlockFinalButton');
  const heartCount = $('#heartCount');
  const hudCount = $('#hudCount');
  const finalProgressText = $('#finalProgressText');
  const finalProgressBar = $('#finalProgressBar');
  const lockedHint = $('#lockedHint');
  const petalLayer = $('#petalLayer');
  const progressBar = $('#readingProgress');
  const foundHearts = new Set();

  const heartNotes = {
    1: {
      title: 'Those eyes, bhayii ✨',
      content: '<p>kya to sundar aakhein hain bhayii tmhri matlab 👀</p><p><strong>दिल को तैरना तो आता था मगर,<br>डुबो ले गईं तेरी नशीली आँखें।</strong></p>'
    },
    2: {
      title: 'Chand bhi sharma jaaye 🌙',
      content: '<p>kya toh hoo tumm bhaayii ekdm jaise ✨</p><p><strong>चाँद भी फीका सा लगता है तेरे सामने,</strong></p>'
    },
    3: {
      title: 'Tauba taubaaa 💫',
      content: '<p>aur tmhri hawtnesss??? tauba taubaa mtlb tmhreee 🫠</p><p><strong>हुस्न के समझने को उम्र चाहिए जानाँ,</strong></p>'
    },
    4: {
      title: 'That qatil awaazzz 🎶',
      content: '<p>aur uspe aisi qatil aawazzzzz yarrrrr tumii kaise batauuu kii 🥹</p><p><strong>नींद भी अब तो तेरी बातों की गुलाम हो गई है,<br>बिना सुने तेरी आवाज़, मेरी कोई रात पूरी नहीं होती।</strong></p>'
    },
    5: {
      title: 'Baebieee, you are my universe 🌌',
      content: '<p>baebieee, 🫀</p><p><strong>तेरी आँखें, तेरी बातें, तेरा लहजा, तेरा होना—<br>तुझमें कुछ भी अधूरा नहीं, तू मुकम्मल कायनात है मेरी।</strong></p>'
    }
  };

  function updateTreasureProgress() {
    const total = foundHearts.size;
    heartCount.textContent = String(total);
    hudCount.textContent = `${total} / 5`;
    finalProgressText.textContent = `${total} of 5 little hearts found`;
    finalProgressBar.style.width = `${(total / 5) * 100}%`;
    if (total === 5) {
      unlockFinalButton.disabled = false;
      lockedHint.textContent = 'You found all five. One last letter, just for you. ♡';
      unlockFinalButton.innerHTML = '<span>Open your last letter</span><span aria-hidden="true">♥</span>';
      createPetalBurst(window.innerWidth / 2, window.innerHeight * .68, 22);
    }
  }

  function collectHeart(button) {
    const id = Number(button.dataset.heart);
    if (!heartNotes[id]) return;

    if (!foundHearts.has(id)) {
      foundHearts.add(id);
      button.classList.add('found');
      button.setAttribute('aria-label', `Little heart ${id} found`);
      button.innerHTML = '♥<span class="heart-glint">✦</span>';
      updateTreasureProgress();
      createPetalBurst(button.getBoundingClientRect().left + 18, button.getBoundingClientRect().top + 18, 8);
    }

    heartDialogTitle.textContent = heartNotes[id].title;
    heartDialogBody.innerHTML = heartNotes[id].content;
    if (typeof heartDialog.showModal === 'function') heartDialog.showModal();
    else alert(heartNotes[id].content.replace(/<[^>]*>/g, ' '));
  }

  $$('.treasure-heart').forEach((button) => {
    button.addEventListener('click', () => collectHeart(button));
  });

  heartDialogDone.addEventListener('click', () => heartDialog.close());
  heartDialogClose.addEventListener('click', () => heartDialog.close());
  heartDialog.addEventListener('click', (event) => {
    const rect = heartDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) heartDialog.close();
  });

  unlockFinalButton.addEventListener('click', () => {
    if (foundHearts.size !== 5) return;
    if (typeof finalDialog.showModal === 'function') finalDialog.showModal();
    else alert('I love you, Anushka. ❤️ — Siddharth');
    createPetalBurst(window.innerWidth / 2, window.innerHeight * .72, 35);
  });
  finalDialogClose.addEventListener('click', () => finalDialog.close());
  finalDialog.addEventListener('click', (event) => {
    const rect = finalDialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside) finalDialog.close();
  });

  openButton.addEventListener('click', () => {
    envelope.classList.add('is-open');
    letterCard.classList.add('is-revealed');
    openButton.innerHTML = '<span>Go on, meri jaan</span><span class="button-arrow" aria-hidden="true">♥</span>';
    openButton.setAttribute('aria-pressed', 'true');
    window.setTimeout(() => {
      $('#letter').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }, 280);
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-revealed');
      });
    }, { threshold: 0.12 });
    revealObserver.observe(letterCard);
  } else {
    letterCard.classList.add('is-revealed');
  }

  // Soft cursor magic: tiny petals and stars follow a mouse, and taps bloom on touch screens.
  const trailGlyphs = ['✦', '✧', '·', '♡', '✿'];
  let lastTrailAt = 0;
  function createPetal(x, y) {
    const petal = document.createElement('span');
    petal.className = 'cursor-petal';
    petal.textContent = trailGlyphs[Math.floor(Math.random() * trailGlyphs.length)];
    petal.style.left = `${x}px`;
    petal.style.top = `${y}px`;
    petal.style.setProperty('--dx', `${Math.round((Math.random() - .5) * 48)}px`);
    petal.style.fontSize = `${10 + Math.random() * 9}px`;
    petalLayer.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove(), { once: true });
  }
  function createPetalBurst(x, y, amount = 12) {
    for (let i = 0; i < amount; i += 1) {
      window.setTimeout(() => createPetal(x + (Math.random() - .5) * 100, y + (Math.random() - .5) * 80), i * 22);
    }
  }
  window.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const now = performance.now();
    if (now - lastTrailAt < 65) return;
    lastTrailAt = now;
    createPetal(event.clientX, event.clientY);
  }, { passive: true });
  window.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'touch') return;
    if (event.target.closest('button, a, input, dialog')) return;
    createPetalBurst(event.clientX, event.clientY, 5);
  }, { passive: true });

  // Reading progress is a quiet visual thread that stays with her throughout the page.
  function updateReadingProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, amount))}%`;
  }
  window.addEventListener('scroll', updateReadingProgress, { passive: true });
  window.addEventListener('resize', updateReadingProgress);
  updateReadingProgress();

  // Poetry carousel: swipe, keyboard, or use the little arrows.
  const poetryTrack = $('#poetryTrack');
  const poetryCards = $$('.poetry-card', poetryTrack);
  const poetryDots = $$('#poetryDots span');
  function scrollPoetry(direction) {
    const firstCard = poetryCards[0];
    if (!firstCard) return;
    const distance = firstCard.getBoundingClientRect().width + 17;
    poetryTrack.scrollBy({ left: direction * distance, behavior: 'smooth' });
  }
  $('.poetry-prev').addEventListener('click', () => scrollPoetry(-1));
  $('.poetry-next').addEventListener('click', () => scrollPoetry(1));
  poetryTrack.addEventListener('scroll', () => {
    const step = poetryCards[0]?.getBoundingClientRect().width + 17 || 1;
    const index = Math.max(0, Math.min(poetryDots.length - 1, Math.round(poetryTrack.scrollLeft / step)));
    poetryDots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  }, { passive: true });
  poetryTrack.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') scrollPoetry(1);
    if (event.key === 'ArrowLeft') scrollPoetry(-1);
  });

  // Photo gallery: captions stay paired with their original photo index.
  // A duplicate set makes the right-to-left motion loop seamlessly.
  const photos = Array.isArray(window.ANUSHKA_PHOTOS) ? window.ANUSHKA_PHOTOS : [];
  const captions = Array.isArray(window.ANUSHKA_CAPTIONS) ? window.ANUSHKA_CAPTIONS : [];
  const photoSection = $('#little-moments');
  const photoTrack = $('#photoTrack');

  if (photos.length > 0 && photoSection && photoTrack) {
    photoSection.hidden = false;

    photos.forEach((photo, index) => {
      if (!photo || !photo.src) return;

      const figure = document.createElement('figure');
      figure.className = 'photo-card';
      figure.style.setProperty('--tilt', `${[-1.5, 1.1, -.6, 1.6, -.9][index % 5]}deg`);

      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt || (captions.length ? captions[index % captions.length] : '');
      img.loading = 'lazy';

      const caption = document.createElement('figcaption');
      caption.textContent = captions.length ? captions[index % captions.length] : '';

      figure.append(img, caption);
      photoTrack.appendChild(figure);
    });

    const originalCards = [...photoTrack.querySelectorAll('.photo-card')];
    if (originalCards.length > 1) {
      // Duplicate the exact same sequence; the second half is only for looping.
      originalCards.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        const clonedImage = clone.querySelector('img');
        if (clonedImage) clonedImage.alt = '';
        photoTrack.appendChild(clone);
      });

      photoTrack.style.scrollSnapType = 'none';
      photoTrack.style.scrollBehavior = 'auto';

      const pixelsPerSecond = 28;
      let previousFrame = 0;
      let loopWidth = 0;

      const measureLoop = () => {
        loopWidth = originalCards.reduce((width, card) => {
          const style = getComputedStyle(card);
          return width + card.getBoundingClientRect().width
            + (Number.parseFloat(style.marginLeft) || 0)
            + (Number.parseFloat(style.marginRight) || 0);
        }, 0);
        const trackStyle = getComputedStyle(photoTrack);
        const gap = Number.parseFloat(trackStyle.columnGap || trackStyle.gap) || 0;
        loopWidth += gap * originalCards.length;
      };

      const movePhotos = (direction) => {
        const card = originalCards[0];
        if (!card) return;
        const gap = Number.parseFloat(getComputedStyle(photoTrack).gap) || 15;
        const distance = card.getBoundingClientRect().width + gap;
        photoTrack.scrollLeft += direction * distance;
        if (loopWidth > 0) {
          if (photoTrack.scrollLeft < 0) photoTrack.scrollLeft += loopWidth;
          if (photoTrack.scrollLeft >= loopWidth) photoTrack.scrollLeft -= loopWidth;
        }
      };

      $('.photo-prev')?.addEventListener('click', () => movePhotos(-1));
      $('.photo-next')?.addEventListener('click', () => movePhotos(1));

      const animatePhotos = (timestamp) => {
        if (!previousFrame) previousFrame = timestamp;
        const elapsed = (timestamp - previousFrame) / 1000;
        previousFrame = timestamp;

        if (loopWidth > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          photoTrack.scrollLeft += pixelsPerSecond * elapsed;
          if (photoTrack.scrollLeft >= loopWidth) {
            photoTrack.scrollLeft -= loopWidth;
          }
        }

        window.requestAnimationFrame(animatePhotos);
      };

      measureLoop();
      window.addEventListener('resize', measureLoop, { passive: true });
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.requestAnimationFrame(animatePhotos);
      }
    } else {
      $('.photo-prev')?.setAttribute('hidden', '');
      $('.photo-next')?.setAttribute('hidden', '');
    }
  }

  // Nazm brush: Urdu remains underneath; the cursor reveals Hinglish in a circle.
  const nazmUrdu = $('.nazm-urdu');
  const nazmRoman = $('.nazm-roman');

  if (nazmUrdu && nazmRoman && nazmUrdu.parentElement === nazmRoman.parentElement) {
    const brushLayer = document.createElement('div');
    brushLayer.className = 'nazm-brush-layer';

    nazmUrdu.parentElement.insertBefore(brushLayer, nazmUrdu);
    brushLayer.append(nazmUrdu, nazmRoman);
    nazmRoman.classList.add('nazm-hinglish-layer');

    const hideBrush = () => {
      brushLayer.style.setProperty('--brush-x', '-1000px');
      brushLayer.style.setProperty('--brush-y', '-1000px');
    };

    brushLayer.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = brushLayer.getBoundingClientRect();
      brushLayer.style.setProperty('--brush-x', `${event.clientX - rect.left}px`);
      brushLayer.style.setProperty('--brush-y', `${event.clientY - rect.top}px`);
    });

    brushLayer.addEventListener('pointerleave', hideBrush);
    hideBrush();
  }
})();

// ==========================================
// BACKGROUND MUSIC ❤️
// Alfaaz → Rakhlo → Aarzu → Repeat
// ==========================================

const bgMusic = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicPopup = document.getElementById("music-start-popup");
const musicStartButton = document.getElementById("music-start-button");

if (bgMusic && musicToggle && musicPopup && musicStartButton) {

  const playlist = [
    "music/alfaaz.mp3",
    "music/aarzu.mp3",
    "music/rakhlo.mp3"
  ];

  let currentSong = 0;

  bgMusic.volume = 0.45;
  bgMusic.src = playlist[currentSong];

  async function startMusic() {
    try {
      await bgMusic.play();

      musicPopup.classList.add("hidden");

      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-label", "Pause background music");
      musicToggle.title = "Pause music";

    } catch (error) {
      console.log("Music could not start:", error);
    }
  }

  // Start music when she clicks the popup button
  musicStartButton.addEventListener("click", startMusic);

  // Automatically play the next song
  bgMusic.addEventListener("ended", () => {
    currentSong = (currentSong + 1) % playlist.length;
    bgMusic.src = playlist[currentSong];
    startMusic();
  });

  // Music play / pause control
  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      startMusic();
    } else {
      bgMusic.pause();
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-label", "Play background music");
      musicToggle.title = "Play music";
    }
  });

}