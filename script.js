/* =====================================================================
   PAGE LOGIC - you normally do NOT need to edit this file.
   All text comes from wedding.js.
   ===================================================================== */
const W = window.WEDDING;
const $ = s => document.querySelector(s);

/* ---- Cover seal: the design is chosen with sealDesign in wedding.js (or preview one with ?seal=name in the link) ---- */
const initial = name => (name || '').trim().charAt(0).toUpperCase();
const SR = initial(W.bride), SM = initial(W.groom);                 // the two initials, bride first
const sealAr = (W.sealArabic || '').trim().split(/\s+/);
const SEALS = {                                                      // html = what is written inside the seal; google/font = extra font to load
  interlaced: { html: `${SR}<b>${SM}</b>` },                                                                   // design no. 2
  wax:        { html: `${SR}<i>&amp;</i>${SM}` },                                                                // no. 1
  stacked:    { html: `<span>${SR}</span><i>&amp;</i><span>${SM}</span>` },                                      // no. 3
  foil:       { html: `${SR}<i>·</i>${SM}`, google: 'Cinzel:wght@500', font: '500 1em Cinzel' },                 // no. 4
  crescent:   { html: `${SR}<em></em>${SM}` },                                                                  // no. 5
  arabic:     { html: `${sealAr[0] || ''}<em></em>${sealAr[1] || ''}` },                                         // no. 6
  ornate:     { html: `${SR}<em></em>${SM}`, google: 'Cinzel+Decorative:wght@700', font: '700 1em "Cinzel Decorative"' },   // no. 25
  half:       { html: `<span>${SR}</span><span>${SM}</span>`, google: 'Abril+Fatface', font: '1em "Abril Fatface"' },      // no. 27
  calm:       { html: `${SR}&nbsp;&nbsp;${SM}<em></em>`, google: 'Marcellus', font: '1em Marcellus' },                      // no. 32
  patch:      { html: `${SR}<i>&amp;</i>${SM}`, google: 'Rozha+One', font: '1em "Rozha One"' },                            // no. 41
  diamond:    { html: `${SR} ${SM}`, google: 'Spectral:ital,wght@1,600', font: 'italic 600 1em Spectral' }                  // no. 46
};
let sealFontReady = Promise.resolve();
function applySeal(name) {
  const d = SEALS[name] ? name : 'interlaced';
  $('.seal').className = 'seal seal-' + d;
  $('#mono').innerHTML = SEALS[d].html;
  if (SEALS[d].google) {                                             // load the extra font only for the design that needs it
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = 'https://fonts.googleapis.com/css2?family=' + SEALS[d].google + '&display=swap';
    sealFontReady = new Promise(done => { link.onload = () => document.fonts.load(SEALS[d].font).then(done, done); link.onerror = done; });
    document.head.appendChild(link);
  }
  return d;
}
applySeal(new URLSearchParams(location.search).get('seal') || W.sealDesign);
window.applySeal = applySeal;

/* Cover picture: wait until it is decoded too, so the cover never pops in half-drawn */
const coverImgReady = W.coverImage
  ? new Promise(done => { const im = new Image(); im.onload = im.onerror = done; im.src = W.coverImage; if (im.decode) im.decode().then(done, done); })
  : Promise.resolve();

/* ---- 0a. Start the cover animation only once the fonts are ready (or after 1.5 s), so text never jumps while it fades in ---- */
Promise.race([
  Promise.all(['"Pinyon Script"', 'Amiri', 'Jost'].map(f => document.fonts.load('1em ' + f)).concat(sealFontReady, coverImgReady)),
  new Promise(done => setTimeout(done, 1500))
]).catch(() => {}).then(() => requestAnimationFrame(() => document.body.classList.add('ready')));

/* ---- 0. Pictures on/off - set in wedding.js (false = plain design without that picture) ---- */
if (W.coverArt !== false)     document.body.classList.add('img-cover');
if (W.coverImage) {                                              // picture cover (see coverImage in wedding.js)
  document.body.classList.add('cover-photo');
  $('#cover').style.setProperty('--cover-img', 'url("' + W.coverImage + '")');
}
if (W.photoBand !== false)    document.body.classList.add('img-band');
if (W.footerPhoto !== false)  document.body.classList.add('img-footer');

/* ---- 1. Work out date / time text from wedding.js ---- */
const start = new Date(`${W.date}T${W.time}:00${W.timezone}`);        // exact moment
const end   = new Date(+start + W.durationHours * 3600e3);
const [hh, mm] = W.time.split(':').map(Number);
W.timeText = `${hh % 12 || 12}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}`;
W.dateText = new Date(`${W.date}T12:00:00`).toLocaleDateString('en-IN',
  { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/* Full names fall back to the short names when left empty in wedding.js */
W.groomFull = W.groomFull || W.groom;
W.brideFull = W.brideFull || W.bride;
W.complimentsTitle = W.complimentsTitle || 'Best Compliments From';
W.dayMessage = W.dayMessage || 'Alhamdulillah, our special day is here.';
W.dayDua = W.dayDua === undefined ? 'Please keep us in your duas.' : W.dayDua;

/* ---- 2. Put the text into the page (every data-k="name" element) ---- */
document.querySelectorAll('[data-k]').forEach(el => el.textContent = W[el.dataset.k] || '');
document.title = `${W.brideFull} & ${W.groomFull} · Wedding Invitation`;
// Long names get a slightly smaller size so they never overflow
document.querySelectorAll('.names').forEach(n => { if (n.textContent.length > 22) n.classList.add('long'); });


/* Optional family details: post office, PIN and phone (hidden when empty in wedding.js) */
const moreLines = (post, pin, phone) => [
  [post && 'P.O: ' + post, pin && 'PIN: ' + pin].filter(Boolean).join(' · '),
  phone && 'Phone: ' + phone
].filter(Boolean);
function fillMore(el, post, pin, phone) {
  const place = moreLines(post, pin, '')[0];
  if (place) { const p = document.createElement('span'); p.textContent = place; el.appendChild(p); }
  if (phone) {                                                   // phone numbers become tap-to-call links
    const p = document.createElement('span'); p.append('Phone: ');
    phone.split(',').forEach((n, i) => {
      if (i) p.append(', ');
      const a = document.createElement('a'); a.href = 'tel:' + n.replace(/[^\d+]/g, ''); a.textContent = n.trim(); p.append(a);
    });
    el.appendChild(p);
  }
}
fillMore($('#brideMore'), W.bridePostOffice, W.bridePin, W.bridePhone);
fillMore($('#groomMore'), W.groomPostOffice, W.groomPin, W.groomPhone);

/* "Best compliments from": the section appears only when names are added in wedding.js */
if (Array.isArray(W.compliments) && W.compliments.length) {
  $('#compliments').hidden = false;
  W.compliments.forEach(t => { const p = document.createElement('p'); p.className = 'comp'; p.innerHTML = t; $('#complimentsList').appendChild(p); });
}

/* Opening page: its parts glide in one after another once the cover opens */
document.querySelectorAll('.hero > *').forEach((el, i) => el.style.transitionDelay = (0.35 + i * 0.11) + 's');

/* ---- 3. Cover: tap to open (this also starts the music) ---- */
$('#open').onclick = () => {
  $('#cover').classList.add('open');
  document.body.classList.remove('lock');
  playMusic();
  opened = true;
  if (phase !== 'before' || location.search.includes('popper')) popper();   // wedding day (or later): party popper as the cover opens
  if (phase === 'zero') setTimeout(() => $('#today').classList.add('show'), 700);   // celebration panel effects start with the page
};

/* ---- 4. Fade-in when scrolling ---- */
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}), { threshold: 0.15 });
document.querySelectorAll('.rv').forEach(el => seen.observe(el));

/* ---- 5. Countdown + wedding-day states ----
   before : normal countdown
   day    : the wedding date has started -> the countdown shows the "Alhamdulillah" message
   zero   : the time has come -> the countdown is REPLACED by a celebration panel (+ double party popper)
   PREVIEW (add to the link):  ?preview=day   ?preview=zero (watch it reach zero live)   ?preview=now   ?preview=before   */
const PREVIEW = new URLSearchParams(location.search).get('preview');
const dayStart = Date.parse(W.date + 'T00:00:00' + W.timezone);
const previewNow = { before: +start - 5 * 864e5,
                     day: Math.min(Math.max(+start - 3 * 36e5, dayStart + 36e5), +start - 6e4),
                     zero: +start - 8e3, now: +start + 12e4 }[PREVIEW];
const clock = (offset => () => Date.now() + offset)(previewNow ? previewNow - Date.now() : 0);   // "now" (shifted when previewing)
const tzm = /([+-])(\d\d):?(\d\d)/.exec(W.timezone) || ['', '+', '05', '30'];
const tzMs = (tzm[1] === '-' ? -1 : 1) * (tzm[2] * 60 + +tzm[3]) * 6e4;
const phaseNow = () => clock() >= +start ? 'zero' : (new Date(clock() + tzMs).toISOString().slice(0, 10) === W.date ? 'day' : 'before');

const hero = $('.hero'), today = $('#today');
let phase = null, opened = false;
function setPhase(p, live) {
  phase = p; hero.dataset.phase = p;
  if (p === 'day') {
    $('#cdLabel').textContent = 'Today is the day, Insha Allah';
    $('#done').textContent = W.dayMessage;
  }
  if (p === 'zero') {
    const [title, ...rest] = W.dayMessage.split(',');
    $('#todayLabel').textContent = 'Today · ' + W.timeText;
    $('#todayTitle').textContent = title.trim();
    $('#todayLine').textContent = rest.join(',').trim();
    $('#todayDua').textContent = W.dayDua || '';
    $('#todayDir').href = $('#dir').href;
    today.hidden = false;
    if (live && opened) { today.classList.add('show'); popper(); setTimeout(popper, 1400); }   // reached zero while the page is open
  }
}
const shown = {};
function setNum(id, n) {
  const text = String(n).padStart(2, '0');
  if (shown[id] !== text) { $('#' + id).textContent = text; shown[id] = text; }
}
function tick() {
  const t = Math.max(0, +start - clock());
  setNum('d', Math.floor(t / 864e5));
  setNum('h', Math.floor(t / 36e5) % 24);
  setNum('m', Math.floor(t / 6e4) % 60);
  setNum('s', Math.floor(t / 1e3) % 60);
  const p = phaseNow();
  if (p !== phase) setPhase(p, true);
}
setPhase(phaseNow(), false);
tick(); setInterval(tick, 1000);

/* Preview bar (only when the link has ?preview=...) */
if (PREVIEW) {
  $('#pv').hidden = false;
  document.querySelectorAll('#pv a').forEach(a => a.classList.toggle('on', a.search === '?preview=' + PREVIEW));
}

/* ---- 5b. Party popper: a short confetti burst from both bottom corners, then it removes itself ---- */
function popper() {
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:60;pointer-events:none';
  document.body.appendChild(cv);
  const colors = ['#e9a3ac', '#f4c6ba', '#d9788a', '#e6c46c', '#a98a4a', '#9fbfae', '#4d6b5d', '#ffffff'];
  const bits = [];
  for (const fromRight of [false, true]) {
    for (let i = 0; i < 80; i++) {
      const angle = (fromRight ? 1.25 : 1.75) * Math.PI + (Math.random() - .5) * .9;   // shoot up and inward
      const speed = 11 + Math.random() * 12;
      bits.push({ x: fromRight ? cv.width : 0, y: cv.height, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
        c: colors[Math.random() * colors.length | 0] });
    }
  }
  const t0 = performance.now();
  (function frame(now) {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const b of bits) {
      b.vy += .35; b.vx *= .985; b.x += b.vx; b.y += b.vy; b.r += b.vr;   // gravity + air drag + spin
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r);
      ctx.fillStyle = b.c; ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore();
    }
    if (now - t0 < 4500) requestAnimationFrame(frame); else cv.remove();   // stops after 4.5 seconds
  })(t0);
}

/* ---- 6. Directions (Google Maps) ---- */
$('#dir').href = W.mapsUrl ||
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(W.mapsQuery);

/* ---- 7. Save the date ---- */
const stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');       // 20261227T050000Z
const title = `${W.eventName} of ${W.brideFull} & ${W.groomFull}`;
const place = `${W.venueName}, ${W.venueAddress}`;

// Google Calendar (opens the Google Calendar app/site with everything filled in)
$('#gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
  + '&text=' + encodeURIComponent(title)
  + '&dates=' + stamp(start) + '/' + stamp(end)
  + '&location=' + encodeURIComponent(place)
  + '&details=' + encodeURIComponent('Bismillah. You are warmly invited.');

// .ics file (works with iPhone / Android calendars) with reminders
$('#ics').onclick = () => {
  const alarm = (trigger, text) => ['BEGIN:VALARM', 'TRIGGER:' + trigger, 'ACTION:DISPLAY', 'DESCRIPTION:' + text, 'END:VALARM'];
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Invitation//EN', 'BEGIN:VEVENT',
    'UID:' + start.getTime() + '@invitation', 'DTSTAMP:' + stamp(new Date()),
    'DTSTART:' + stamp(start), 'DTEND:' + stamp(end),
    'SUMMARY:' + title, 'LOCATION:' + place,
    ...alarm('-P1D', 'Tomorrow: ' + title), ...alarm('-PT2H', 'In 2 hours: ' + title),
    'END:VEVENT', 'END:VCALENDAR'];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' }));
  a.download = 'Save-the-date.ics';
  a.click();
};

/* ---- 8. Music (plays only the file named in wedding.js, from the assets folder) ---- */
const aud = $('#aud');
aud.volume = W.musicVolume === undefined ? 1 : Math.min(1, Math.max(0, W.musicVolume));   // was fixed at 0.4 (too quiet)
aud.preload = 'none';   // do not download the music while the cover is animating
function hideMusic() { $('#music').style.display = 'none'; }   // no file / cannot play -> hide the button
if (W.music) { aud.src = W.music; aud.onerror = hideMusic; } else { hideMusic(); }
function playMusic() { if (aud.src) aud.play().catch(() => {}); }
// a few seconds after the cover has finished, fetch only the music's info (not the whole file) so it can start quickly
setTimeout(() => { if (aud.src && aud.paused) { aud.preload = 'metadata'; aud.load(); } }, 5000);

// Bottom-right button: speaker = sound on (green), crossed speaker = muted / not playing
function showState() {
  const sound = !aud.paused && !aud.muted;
  $('#play').classList.toggle('on', sound);
  $('#play use').setAttribute('href', sound ? '#i-vol' : '#i-mute');
}
aud.onplay = aud.onpause = aud.onvolumechange = showState;
$('#play').onclick = () => {
  if (aud.paused) { aud.muted = false; playMusic(); }   // not playing yet -> start it
  else aud.muted = !aud.muted;                          // playing -> mute / unmute
};


/* ---- 9. PDF download (libraries load only when the button is pressed) ---- */
const loadScript = src => new Promise((ok, fail) => {
  const s = document.createElement('script');
  s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s);
});
$('#pdf').onclick = async e => {
  const btn = e.currentTarget, label = btn.textContent;
  btn.textContent = 'Preparing…';
  try {
    if (!window.html2canvas) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
    if (!window.jspdf) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    const card = document.createElement('div');
    card.id = 'pdfCard';
    card.innerHTML = `<div class="pdf-in">
      <p class="ar gold">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
      <p class="small">Wedding Invitation</p>
      <p class="ar pdf-verse">${W.verseArabic.split(' ').slice(0, 8).join(' ')} …</p>
      <p class="ref">${W.verseRef}</p>
      <p class="note">${W.invitationIntro}</p>
      <h1 class="names"><span>${W.brideFull}</span><i>&amp;</i><span>${W.groomFull}</span></h1>
      <div class="pdf-par">
        <div><b>Bride’s family</b>${W.brideParents}<em>${W.brideAddress || ''}</em><em>${moreLines(W.bridePostOffice, W.bridePin, W.bridePhone).join('<br>')}</em></div>
        <div><b>Groom’s family</b>${W.groomParents}<em>${W.groomAddress || ''}</em><em>${moreLines(W.groomPostOffice, W.groomPin, W.groomPhone).join('<br>')}</em></div>
      </div>
      <p class="small">${W.dateText}</p>
      <p>${W.eventName} · ${W.timeText}</p>
      <p class="big-text">${W.venueName}</p>
      <p class="note">${W.venueAddress}</p>
      <span id="pdfDir" class="pdf-btn">Get directions</span>
      <p class="script">${W.closing}</p></div>`;
    document.body.appendChild(card);
    await document.fonts.ready;

    // Keep everything on ONE A4 page: if the text is too long, shrink the font a little at a time
    const inner = card.querySelector('.pdf-in');
    let size = 22;
    while (inner.offsetHeight > card.clientHeight - 128 && size > 12) card.style.fontSize = (--size) + 'px';

    // Find where the "Get directions" button sits so it can be a tappable link inside the PDF
    const box = card.getBoundingClientRect(), btnBox = $('#pdfDir').getBoundingClientRect();
    const mm = 210 / box.width;                                  // pixels -> millimetres (A4 is 210 mm wide)
    const link = { x: (btnBox.left - box.left) * mm, y: (btnBox.top - box.top) * mm,
                   w: btnBox.width * mm, h: btnBox.height * mm };

    const canvas = await html2canvas(card, { scale: 2, backgroundColor: '#f7f4ec' });
    card.remove();
    const pdf = new jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });   // A4 = 210 x 297 mm
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, 210, 297);
    pdf.link(link.x, link.y, link.w, link.h, { url: $('#dir').href });   // tap in the PDF -> Google Maps directions
    pdf.save('Wedding-Invitation.pdf');
  } catch (err) {
    alert('Sorry, the PDF could not be created. Please try again.');
  }
  btn.textContent = label;
};
