(() => {
  const $ = id => document.getElementById(id);
  const opening = $('opening'), invitation = $('invitation');
  const enter = $('enterButton');
  enter?.addEventListener('click', () => {
    // The Enter button is a deliberate user gesture, so browsers can allow
    // playback here when the invitation (page two) is revealed.
    const music = $('bgMusic'), musicButton = $('musicButton');
    if (music) {
      music.volume = 0.55;
      const startMusic = music.play();
      if (startMusic && typeof startMusic.then === 'function') {
        startMusic.then(() => {
          musicButton?.classList.add('music-playing');
          const label = musicButton?.querySelector('.music-label');
          if (label) label.textContent = 'MUSIC ON';
          musicButton?.setAttribute('aria-label', 'Pause background music');
        }).catch(() => {
          const label = musicButton?.querySelector('.music-label');
          if (label) label.textContent = 'TAP TO PLAY';
        });
      }
    }
    opening.classList.add('opening-away');
    window.setTimeout(() => { opening.hidden = true; invitation.hidden = false; document.body.classList.add('invitation-open'); window.scrollTo({top:0,behavior:'instant'}); }, 650);
  });

  // Reveal elements as they enter the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    }), {threshold:0.12});
    revealItems.forEach(el => revealObserver.observe(el));
  } else revealItems.forEach(el => el.classList.add('is-visible'));

  const progress = $('progress');
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  };
  addEventListener('scroll', updateProgress, {passive:true}); updateProgress();

  const menuToggle = $('menuToggle'), nav = $('nav');
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {nav.classList.remove('nav-open');menuToggle?.setAttribute('aria-expanded','false');}));

  // Image lightbox works for both individual portraits and the three couple photographs.
  const lightbox = $('lightbox'), lightboxImage = $('lightboxImage');
  document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
    const src = button.dataset.image;
    if (!src) return;
    lightboxImage.src = src; lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  }));
  const closeLightbox = () => {lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImage.removeAttribute('src');document.body.style.overflow='';};
  $('lightboxClose')?.addEventListener('click',closeLightbox);
  lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});

  // 09 Jan 2027, 12:30 PM IST = 07:00 UTC.
  const target = Date.UTC(2027,0,9,7,0,0), pad = n => String(n).padStart(2,'0');
  const countdown = () => {
    const left = target - Date.now();
    if (left <= 0) { $('countdown').innerHTML = '<p class="countdown-finished">Alhamdulillah — today begins a beautiful new chapter.</p>'; return; }
    const values = {days:String(Math.floor(left/86400000)).padStart(3,'0'),hours:pad(Math.floor(left%86400000/3600000)),minutes:pad(Math.floor(left%3600000/60000)),seconds:pad(Math.floor(left%60000/1000))};
    Object.entries(values).forEach(([id,value])=>{const el=$(id);if(el.textContent!==value){el.textContent=value;el.classList.remove('digit-change');void el.offsetWidth;el.classList.add('digit-change');}});
  };
  countdown(); setInterval(countdown,1000);
  // Keep the countdown aligned if the page resumes after being in the background.
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)countdown();});

  const music = $('bgMusic'), musicButton = $('musicButton');
  musicButton?.addEventListener('click',async()=>{
    if(music.paused){try{await music.play();musicButton.classList.add('music-playing');musicButton.querySelector('.music-label').textContent='MUSIC ON';musicButton.setAttribute('aria-label','Pause background music');}catch(e){musicButton.querySelector('.music-label').textContent='TAP TO PLAY';}}
    else{music.pause();musicButton.classList.remove('music-playing');musicButton.querySelector('.music-label').textContent='MUSIC OFF';musicButton.setAttribute('aria-label','Play background music');}
  });

  $('calendarButton')?.addEventListener('click',()=>{
    const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Shaheera and Junaid//Wedding//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:shaheera-junaid-20270109@invitation','DTSTAMP:20261204T000000Z','DTSTART:20270109T070000Z','DTEND:20270109T093000Z','SUMMARY:Wedding of Shaheera K.C and Muhammed Junaid','LOCATION:Ambience Auditorium, Kashayapadi, Feroke, Kerala, India','END:VEVENT','END:VCALENDAR'];
    const blob=new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Shaheera-Junaid-Wedding.ics';a.click();URL.revokeObjectURL(url);
  });

  // RSVP opens a pre-filled WhatsApp message; no private data is sent automatically.
  $('rsvpButton')?.addEventListener('click', () => {
    const message = 'Assalamu Alaikum! I would like to RSVP for the wedding of Shaheera K.C & Muhammed Junaid on 9 January 2027 at Ambience Auditorium, Feroke. Please let me know how to confirm my attendance.';
    window.open('https://wa.me/?text=' + encodeURIComponent(message), '_blank', 'noopener');
  });

  // Lightweight local guestbook. For a guestbook shared across visitors, connect a backend.
  const wishForm = $('wishForm'), wishesList = $('wishesList');
  const renderWishes = () => {
    if (!wishesList) return;
    let wishes = [];
    try { wishes = JSON.parse(localStorage.getItem('sj-wedding-wishes') || '[]'); } catch (_) {}
    wishesList.replaceChildren();
    wishes.slice(-8).reverse().forEach(wish => {
      const card = document.createElement('article'); card.className = 'wish-card';
      const name = document.createElement('strong'); name.textContent = wish.name;
      const message = document.createElement('p'); message.textContent = wish.message;
      card.append(name, message); wishesList.append(card);
    });
  };
  wishForm?.addEventListener('submit', event => {
    event.preventDefault();
    const name = $('wishName').value.trim(), message = $('wishMessage').value.trim();
    if (!name || !message) return;
    let wishes = [];
    try { wishes = JSON.parse(localStorage.getItem('sj-wedding-wishes') || '[]'); } catch (_) {}
    wishes.push({name, message, createdAt: Date.now()});
    try { localStorage.setItem('sj-wedding-wishes', JSON.stringify(wishes.slice(-50))); }
    catch (_) { alert('Could not save wishes in this browser.'); return; }
    wishForm.reset(); renderWishes();
  });
  renderWishes();

  // QR code generation is intended for the hosted URL. A file:// URL is not shareable.
  $('qrButton')?.addEventListener('click', () => {
    if (location.protocol === 'file:') {
      alert('First publish the invitation online (for example, with Netlify or GitHub Pages). Then generate its QR code.');
      return;
    }
    const qr = $('inviteQr');
    if (qr) { qr.src = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(location.href); qr.classList.add('qr-visible'); }
  });

  $('shareButton')?.addEventListener('click',async()=>{
    const data={title:'Shaheera K.C & Muhammed Junaid — Wedding',text:'You are warmly invited to the wedding of Shaheera K.C and Muhammed Junaid on Saturday, 9 January 2027, 12:30 PM–3:00 PM at Ambience Auditorium, Kashayapadi, Feroke, Kerala.',url:location.href};
    if(navigator.share){try{await navigator.share(data);}catch(e){if(e.name!=='AbortError'){} }}
    else window.open('https://wa.me/?text='+encodeURIComponent(data.text+' '+data.url),'_blank','noopener');
  });
})();
