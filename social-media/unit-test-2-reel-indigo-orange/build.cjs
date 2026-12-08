// Generates index.html for the 2nd Unit Test reel (HyperFrames + GSAP).
// Data comes from Al_Sufiaan_2nd_Unit_Test_Timetable_2026-27.pdf.
const fs = require('fs');

const GROUPS = ['LKG & UKG', 'Class I', 'Class II', 'Class III – VI'];
const DAYS = [
  { date: '21', dow: 'Monday', short: 'MON', papers: [['English', 'Rhymes'], ['English Language', 'Conversation'], ['English Language', 'Drawing'], ['English Language', 'Science']] },
  { date: '22', dow: 'Tuesday', short: 'TUE', papers: [['Hindi', 'Drawing'], ['Hindi', 'EVS'], ['Hindi', 'EVS'], ['Hindi', 'SST']] },
  { date: '23', dow: 'Wednesday', short: 'WED', papers: [['Mathematics', 'Conversation'], ['Mathematics', 'English Literature'], ['Mathematics', 'English Literature'], ['Mathematics', 'English Literature']] },
  { date: '24', dow: 'Thursday', short: 'THU', papers: [['G.K.', 'Dictation'], ['G.K.', 'Computer'], ['G.K.', 'Computer'], ['G.K.', 'Computer']] },
  { date: '26', dow: 'Saturday', short: 'SAT', papers: [['Writing', null], ['Drawing', 'Dictation'], ['Dictation', null], ['Dictation', null]] },
];

// ---- timing (seconds) ----
const T = {
  logo: [0, 3.2],
  title: [3.2, 10.2],
  dayLens: [6.6, 4.5, 4.5, 4.5, 4.6],
  holidayLen: 3.6,
  feeLen: 7.0,
};
T.fee = [T.title[1], T.title[1] + T.feeLen];
let t = T.fee[1];
const dayTimes = [];
DAYS.forEach((d, i) => {
  if (d.date === '26') { T.holiday = [t, t + T.holidayLen]; t += T.holidayLen; }
  dayTimes.push([t, t + T.dayLens[i]]); t += T.dayLens[i];
});
T.notes = [t, t + 12.8]; t += 12.8;
T.close = [t, t + 5.6]; t += 5.6;
const TOTAL = +t.toFixed(2);

const icon = {
  cal: '<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="32" rx="6"/><path d="M6 20h36M16 5v10M32 5v10"/></svg>',
  clock: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18"/><path d="M24 13v12l8 5"/></svg>',
  pages: '<svg viewBox="0 0 48 48"><rect x="9" y="6" width="26" height="34" rx="4"/><path d="M15 15h14M15 22h14M15 29h8M39 14v26a4 4 0 0 1-4 4H17"/></svg>',
  pencil: '<svg viewBox="0 0 48 48"><path d="M10 38l4-12L32 8l8 8-18 18z"/><path d="M28 12l8 8M10 38l12-4"/></svg>',
  book: '<svg viewBox="0 0 48 48"><path d="M6 10c7-3 13-3 18 2v28c-5-5-11-5-18-2zM42 10c-7-3-13-3-18 2v28c5-5 11-5 18-2z"/></svg>',
  alert: '<svg viewBox="0 0 48 48"><path d="M24 6l20 36H4z"/><path d="M24 19v11M24 35v1"/></svg>',
  star: '<svg viewBox="0 0 48 48"><path d="M24 5l5.8 12.2 13.2 1.6-9.8 9.1 2.6 13.1L24 34.5 12.2 41l2.6-13.1L5 18.8l13.2-1.6z"/></svg>',
  play: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20"/><path d="M19 15l14 9-14 9z" class="fill"/></svg>',
};

const clip = (id, [s, e], cls = '', inner = '', extra = '') =>
  `<div id="${id}" class="clip ${cls}" data-start="${s}" data-duration="${+(e - s).toFixed(2)}" ${extra}>${inner}</div>`;

// ---------- scenes ----------
const logoScene = clip('s-logo', T.logo, 'scene center', `
  <div class="logo-disc"><img src="assets/logo_teal.png" alt=""></div>
  <div class="logo-name serif">Al Sufiaan School</div>
  <div class="logo-motto">KNOWLEDGE · WISDOM · SUCCESS</div>`);

const header = clip('hdr', [T.title[0], T.close[0]], 'hdr', `
  <img src="assets/logo_white.png" alt=""><div><b>Al Sufiaan School</b><span>2nd Unit Test · 2026–27</span></div>`);

const titleScene = clip('s-title', T.title, 'scene', `
  <div class="card main-card">
    <div class="eyebrow">TIME TABLE · LKG TO CLASS VI</div>
    <div class="big serif">2nd Unit<br>Test</div>
    <div class="year serif">2026–27</div>
    <div class="chip gold">${icon.cal}<span>21 – 26 December</span></div>
  </div>
  <div class="mini-row">
    <div class="card mini"><div class="mi">${icon.cal}</div><b>5</b><span>exam days</span></div>
    <div class="card mini"><div class="mi">${icon.pages}</div><b>2</b><span>papers a day</span></div>
    <div class="card mini"><div class="mi">${icon.clock}</div><b>8:30</b><span>AM to 1 PM</span></div>
  </div>
  <div class="card nursery"><div class="nx">✕</div><b>No exam for Nursery class</b></div>`);

const feeScene = clip('s-fee', T.fee, 'scene center', `
  <div class="card fee-card">
    <div class="fee-badge serif">₹</div>
    <div class="eyebrow fee-eyebrow">IMPORTANT NOTICE FOR PARENTS</div>
    <div class="fee-title serif">Fee Reminder</div>
    <div class="fee-body">Please pay the school fee <b>up to November</b> before the exam starts.</div>
    <div class="fee-hi">टेस्ट से पहले नवंबर तक की पूरी फ़ीस जमा करें</div>
    <div class="chip gold fee-chip">${icon.cal}<span>Before 21 December</span></div>
  </div>`);

const dayScenes = DAYS.map((d, i) => clip(`s-day${i}`, dayTimes[i], 'scene', `
  <div class="card date-card">
    <div class="dnum serif">${d.date}</div>
    <div class="dmeta"><div class="dmonth serif">December</div><div class="ddow">${d.dow}</div></div>
    <div class="dtag">DAY ${i + 1} / 5</div>
  </div>
  <div class="grid">
    ${GROUPS.map((g, k) => `
    <div class="card panel">
      <div class="pill">${g}</div>
      <div class="paper"><span class="pn">1st paper</span><b>${d.papers[k][0]}</b></div>
      <div class="paper ${d.papers[k][1] ? '' : 'none'}"><span class="pn">2nd paper</span><b>${d.papers[k][1] || 'No paper'}</b></div>
    </div>`).join('')}
  </div>`)).join('\n');

const holiday = clip('s-hol', T.holiday, 'scene center', `
  <div class="card hol-card">
    <div class="hol-star">${icon.star}</div>
    <div class="dnum serif">25</div>
    <div class="ddow">December · Friday</div>
    <div class="hol-title serif">Christmas Holiday</div>
    <div class="hol-sub">No exam today</div>
  </div>`);

const NOTES = [
  ['clock', 'School timing', '8:30 AM to 1:00 PM'],
  ['pages', 'Two papers every day', '1 hour 30 minutes each'],
  ['pencil', 'Bring your own stationery', 'Pencil, eraser, sharpener, scale, colours, sketch pens'],
  ['book', 'Syllabus', 'Shared by the class teacher'],
  ['alert', 'No re-test', 'for students absent on a test day'],
];
const notes = clip('s-notes', T.notes, 'scene', `
  <div class="notes-title serif">Important notes</div>
  ${NOTES.map(([ic, a, b], k) => `
  <div class="card note ${ic === 'alert' ? 'warn' : ''}"><div class="ni">${icon[ic]}</div><div><b>${a}</b><span>${b}</span></div></div>`).join('')}`);

const close = clip('s-close', T.close, 'scene center', `
  <div class="logo-disc sm"><img src="assets/logo_teal.png" alt=""></div>
  <div class="close-title serif">All the best,<br>students!</div>
  <div class="close-sub">Small Steps, Bright Futures</div>
  <div class="close-fee">₹ Please pay fees up to November before 21 Dec</div>
  <div class="card contact"><span>Call / WhatsApp</span><b>+91 90652 36666</b><span class="ig">@alsufiaanschool</span></div>`);

// progress bar (like a video player), visible through the exam days
const progress = clip('prog', [T.fee[1] - 1.2, T.notes[0]], 'prog-wrap', `
  <div class="card prog">
    <div class="pplay">${icon.play}</div>
    <div class="segs">${DAYS.map((d, i) => `<div class="seg" id="seg${i}"><div class="fill" id="fill${i}"></div><span id="lab${i}">${d.short} ${d.date}</span></div>`).join('')}</div>
  </div>`);

// ---------- animation ----------
const A = [];
const add = s => A.push(s);
const enterScene = (id, at) => add(`tl.fromTo('#${id}', {opacity:0}, {opacity:1, duration:0.25, ease:'none'}, ${at});`);
const exitScene = (id, at, x = -80) => add(`tl.to('#${id} > *', {x:${x}, opacity:0, duration:0.35, ease:'power2.in', stagger:0.03}, ${at});`);

// logo
add(`tl.fromTo('#s-logo .logo-disc', {scale:0.2, opacity:0, rotation:-25}, {scale:1, opacity:1, rotation:0, duration:0.9, ease:'back.out(1.6)'}, 0.25);`);
add(`tl.fromTo('#s-logo .logo-name', {y:40, opacity:0}, {y:0, opacity:1, duration:0.6, ease:'power3.out'}, 0.95);`);
add(`tl.fromTo('#s-logo .logo-motto', {y:30, opacity:0}, {y:0, opacity:1, duration:0.6, ease:'power3.out'}, 1.15);`);
add(`tl.to('#s-logo > *', {scale:0.85, opacity:0, duration:0.4, ease:'power2.in', stagger:0.04}, ${T.logo[1] - 0.45});`);

// header
add(`tl.fromTo('#hdr', {y:-60, opacity:0}, {y:0, opacity:1, duration:0.6, ease:'power3.out'}, ${T.title[0] + 0.1});`);
add(`tl.to('#hdr', {y:-60, opacity:0, duration:0.4, ease:'power2.in'}, ${T.close[0] - 0.45});`);

// title
const ts = T.title[0];
add(`tl.fromTo('#s-title .main-card', {y:120, opacity:0, scale:0.92}, {y:0, opacity:1, scale:1, duration:0.8, ease:'power3.out'}, ${ts + 0.15});`);
add(`tl.fromTo('#s-title .eyebrow', {opacity:0, y:20}, {opacity:1, y:0, duration:0.5}, ${ts + 0.55});`);
add(`tl.fromTo('#s-title .big', {opacity:0, y:50}, {opacity:1, y:0, duration:0.7, ease:'power3.out'}, ${ts + 0.65});`);
add(`tl.fromTo('#s-title .year', {opacity:0, y:30}, {opacity:1, y:0, duration:0.6, ease:'power3.out'}, ${ts + 0.95});`);
add(`tl.fromTo('#s-title .chip', {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.6, ease:'back.out(2)'}, ${ts + 1.25});`);
add(`tl.fromTo('#s-title .mini', {opacity:0, y:80}, {opacity:1, y:0, duration:0.6, ease:'back.out(1.4)', stagger:0.14}, ${ts + 1.6});`);
add(`tl.fromTo('#s-title .nursery', {opacity:0, y:60, scale:0.9}, {opacity:1, y:0, scale:1, duration:0.55, ease:'back.out(1.8)'}, ${ts + 4.7});`);
exitScene('s-title', T.title[1] - 0.4);

// fee reminder
const fs0 = T.fee[0];
add(`tl.fromTo('#s-fee .fee-card', {y:160, opacity:0, scale:0.9}, {y:0, opacity:1, scale:1, duration:0.7, ease:'back.out(1.4)'}, ${fs0 + 0.1});`);
add(`tl.fromTo('#s-fee .fee-badge', {scale:0, rotation:-120}, {scale:1, rotation:0, duration:0.7, ease:'back.out(2.2)'}, ${fs0 + 0.4});`);
add(`tl.fromTo('#s-fee .fee-title', {opacity:0, y:40}, {opacity:1, y:0, duration:0.6, ease:'power3.out'}, ${fs0 + 0.55});`);
add(`tl.fromTo('#s-fee .fee-body', {opacity:0, y:30}, {opacity:1, y:0, duration:0.6, ease:'power3.out'}, ${fs0 + 0.85});`);
add(`tl.fromTo('#s-fee .fee-hi', {opacity:0, y:30}, {opacity:1, y:0, duration:0.6, ease:'power3.out'}, ${fs0 + 1.15});`);
add(`tl.fromTo('#s-fee .fee-chip', {opacity:0, scale:0.5}, {opacity:1, scale:1, duration:0.6, ease:'back.out(2)'}, ${fs0 + 1.5});`);
add(`tl.to('#s-fee .fee-body b', {backgroundColor:'#F5B70A', duration:0.3}, ${fs0 + 2.6});`);
[0, 1, 2].forEach(k => add(`tl.to('#s-fee .fee-chip', {scale:1.08, duration:0.25, yoyo:true, repeat:1, ease:'sine.inOut'}, ${(fs0 + 3.0 + k * 1.1).toFixed(2)});`));
exitScene('s-fee', T.fee[1] - 0.4);

// progress bar
const ps = T.fee[1] - 1.2;
add(`tl.fromTo('#prog .prog', {y:160, opacity:0}, {y:0, opacity:1, duration:0.6, ease:'power3.out'}, ${ps + 0.1});`);
add(`tl.to('#prog .prog', {y:160, opacity:0, duration:0.4, ease:'power2.in'}, ${T.notes[0] - 0.45});`);

// days
DAYS.forEach((d, i) => {
  const [s, e] = dayTimes[i];
  add(`tl.fromTo('#s-day${i} .date-card', {x:140, opacity:0}, {x:0, opacity:1, duration:0.55, ease:'power3.out'}, ${s + 0.05});`);
  add(`tl.fromTo('#s-day${i} .dnum', {scale:0.5}, {scale:1, duration:0.6, ease:'back.out(2)'}, ${s + 0.12});`);
  add(`tl.fromTo('#s-day${i} .panel', {y:70, opacity:0, scale:0.92}, {y:0, opacity:1, scale:1, duration:0.5, ease:'back.out(1.5)', stagger:0.1}, ${s + 0.35});`);
  add(`tl.fromTo('#fill${i}', {scaleX:0}, {scaleX:1, duration:0.6, ease:'power2.inOut'}, ${s + 0.1});`);
  add(`tl.fromTo('#lab${i}', {color:'#00394F'}, {color:'#FFFFFF', duration:0.2}, ${s + 0.4});`);
  exitScene(`s-day${i}`, e - 0.38);
});

// holiday
const hs = T.holiday[0];
add(`tl.fromTo('#s-hol .hol-card', {scale:0.7, opacity:0, rotation:-4}, {scale:1, opacity:1, rotation:0, duration:0.6, ease:'back.out(1.7)'}, ${hs + 0.05});`);
add(`tl.fromTo('#s-hol .hol-star', {rotation:-90, scale:0}, {rotation:0, scale:1, duration:0.7, ease:'back.out(2)'}, ${hs + 0.3});`);
exitScene('s-hol', T.holiday[1] - 0.35);

// notes
const ns = T.notes[0];
add(`tl.fromTo('#s-notes .notes-title', {opacity:0, y:40}, {opacity:1, y:0, duration:0.6, ease:'power3.out'}, ${ns + 0.1});`);
// note cards land on the matching spoken phrase (syllabus card is not voiced)
[0.4, 3.6, 5.2, 7.4, 8.9].forEach((o, k) => add(`tl.fromTo('#s-notes .note:nth-of-type(${k + 2})', {opacity:0, x:120}, {opacity:1, x:0, duration:0.55, ease:'power3.out'}, ${(ns + o).toFixed(2)});`));
exitScene('s-notes', T.notes[1] - 0.4);

// close
const cs = T.close[0];
add(`tl.fromTo('#s-close .logo-disc', {scale:0.3, opacity:0}, {scale:1, opacity:1, duration:0.7, ease:'back.out(1.7)'}, ${cs + 0.1});`);
add(`tl.fromTo('#s-close .close-title', {opacity:0, y:50}, {opacity:1, y:0, duration:0.7, ease:'power3.out'}, ${cs + 0.45});`);
add(`tl.fromTo('#s-close .close-sub', {opacity:0, y:30}, {opacity:1, y:0, duration:0.6, ease:'power3.out'}, ${cs + 0.8});`);
add(`tl.fromTo('#s-close .close-fee', {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.5, ease:'back.out(2)'}, ${cs + 0.9});`);
add(`tl.fromTo('#s-close .contact', {opacity:0, y:60}, {opacity:1, y:0, duration:0.6, ease:'back.out(1.5)'}, ${cs + 1.1});`);

// ---- Hindi voiceover (ElevenLabs, assets/audio/vo/<key>.mp3) ----
// greeting over the logo; never voice the school name (Adil 2026-12-08)
const VO = [['logo', T.logo[0] + 0.9], ['title', T.title[0] + 0.5], ['fee', T.fee[0] + 0.5],
  ...DAYS.map((d, i) => ['d' + d.date, dayTimes[i][0] + 0.35]),
  ['hol', T.holiday[0] + 0.3], ['notes', T.notes[0] + 0.5], ['close', T.close[0] + 0.9]];
const voDur = JSON.parse(fs.readFileSync(__dirname + '/assets/audio/vo/durations.json', 'utf8'));
const voTags = VO.map(([k, at]) => `<audio id="vo-${k}" class="clip" src="assets/audio/vo/${k}.mp3" data-start="${at.toFixed(2)}" data-duration="${voDur[k].toFixed(2)}" data-volume="0.78"></audio>`).join('\n');
const sfxEvents = {
  whoosh: [T.title[0] + 0.05, T.fee[0], T.fee[1] - 0.4, ...dayTimes.map(d => d[0]), T.holiday[0], T.notes[0], T.close[0]].map(x => +x.toFixed(2)),
  pop: [0.3, T.title[0] + 4.7, T.fee[0] + 0.45, T.fee[0] + 1.5, T.title[0] + 1.6, T.title[0] + 1.74, T.title[0] + 1.88, T.holiday[0] + 0.35,
    ...dayTimes.flatMap(([s0]) => [0, 1, 2, 3].map(k => s0 + 0.35 + 0.1 * k)),
    ...[0.4, 3.6, 5.2, 7.4, 8.9].map(o => T.notes[0] + o), T.close[0] + 1.1].map(x => +x.toFixed(2)),
  chime: [0.3, T.close[0] + 0.15],
};
fs.writeFileSync(__dirname + '/events.json', JSON.stringify(sfxEvents));

const css = fs.readFileSync(__dirname + '/style.css', 'utf8');
const html = `<!doctype html>
<html lang="en" data-resolution="portrait">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<script src="assets/gsap.min.js"></script>
<style>
${css}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
<div class="bg-dots"></div>
${logoScene}
${header}
${titleScene}
${feeScene}
${dayScenes}
${holiday}
${notes}
${close}
${progress}
<audio id="sfx" class="clip" src="assets/audio/sfx.wav" data-start="0" data-duration="${TOTAL}" data-volume="0.55"></audio>
${voTags}
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
${A.join('\n')}
tl.set({}, {}, ${TOTAL});
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body>
</html>`;
fs.writeFileSync(__dirname + '/index.html', html);
console.log('TOTAL', TOTAL, JSON.stringify({ dayTimes, holiday: T.holiday, notes: T.notes, close: T.close }));
