/* ===== Toy Shop Manager — main game ===== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const art = w => /^[aeiou]/i.test(w) ? 'an' : 'a';
const isAre = t => t.plural ? 'are' : 'is';

const CUSTOMERS_PER_DAY = 6;
const SAVE_KEY = 'toyShopManager_v1';

/* ---------- State ---------- */
function defaultState() {
  return {
    coins: 15, day: 1, dayServed: 0, dayHappy: 0, dayCoins: 0, totalHappy: 0,
    unlocked: START_TOYS.slice(),
    upg: { register: 0, chairs: 0, tipjar: 0, hat: 0, cat: 0, sign: 0 },
    decor: {},
    power: { hint: 2, translate: 3, freeze: 1, double: 0 },
    settings: { timer: true, sound: true, voice: false, zh: false, colors: true },
    streak: 0, doubleOn: false, awaitingDay: false,
  };
}
let S = defaultState();
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } }
function hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (d && d.unlocked) {
      const def = defaultState();
      S = Object.assign(def, d);
      S.upg = Object.assign(defaultState().upg, d.upg || {});
      S.settings = Object.assign(defaultState().settings, d.settings || {});
      S.power = Object.assign(defaultState().power, d.power || {});
      S.decor = d.decor || {};
      S.unlocked = S.unlocked.filter(id => TOY[id]);
      return true;
    }
  } catch (e) { }
  return false;
}

let C = null;          // current customer
let selected = null;   // selected toy id
let busy = false;      // during reactions
let started = false;
let lastTarget = null;
let modalOpen = false;

/* ---------- Sound ---------- */
let AC = null;
function beep(freq, dur, type = 'sine', vol = .12, delay = 0) {
  if (!S.settings.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur + .02);
  } catch (e) { }
}
const SFX = {
  click: () => beep(660, .06, 'triangle', .08),
  coin: () => { beep(988, .08, 'square', .05); beep(1319, .16, 'square', .05, .08); },
  good: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .2, 'triangle', .11, i * .09)),
  bad: () => { beep(240, .22, 'sawtooth', .06); beep(180, .3, 'sawtooth', .06, .14); },
  bell: () => { beep(1568, .35, 'sine', .07); beep(2093, .45, 'sine', .05, .06); },
  buy: () => [784, 988, 1175].forEach((f, i) => beep(f, .12, 'square', .05, i * .07)),
};
let voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices(); } catch (e) { } }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text) {
  if (!('speechSynthesis' in window) || !text) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g, ''));
    const v = voices.find(v => /en[-_]GB/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    if (v) u.voice = v;
    u.lang = v ? v.lang : 'en-GB'; u.rate = .85;
    speechSynthesis.speak(u);
  } catch (e) { }
}

/* ---------- Clues & requests ---------- */
function toyHas(t, cl) {
  switch (cl.type) {
    case 'color': return (t.colors || []).includes(cl.val);
    case 'can': return CAN[cl.val].toys.includes(t.id);
    case 'use': return USE[cl.val].toys.includes(t.id);
    case 'adj': return ADJ[cl.val].toys.includes(t.id);
    case 'animal': return ANIMALS.includes(t.id);
    case 'place': return PLACE[cl.val].toys.includes(t.id);
  }
  return false;
}
function cluesFor(t) {
  const c = [];
  (t.colors || []).forEach(v => c.push({ type: 'color', val: v }));
  for (const k in CAN) if (CAN[k].toys.includes(t.id)) c.push({ type: 'can', val: k });
  for (const k in USE) if (USE[k].toys.includes(t.id)) c.push({ type: 'use', val: k });
  for (const k in ADJ) if (ADJ[k].toys.includes(t.id)) c.push({ type: 'adj', val: k });
  for (const k in PLACE) if (PLACE[k].toys.includes(t.id)) c.push({ type: 'place', val: k });
  if (ANIMALS.includes(t.id)) c.push({ type: 'animal' });
  return c;
}
function matchesAll(t, clues) { return clues.every(cl => toyHas(t, cl)); }

function makeRequest() {
  const shelf = S.unlocked.map(id => TOY[id]);
  const target = pick(shelf.filter(t => t.id !== lastTarget)) || pick(shelf);
  let pool = shuffle(cluesFor(target));
  const chosen = [];
  let match = shelf.slice();
  while (match.length > 1 && chosen.length < 3) {
    const scored = pool.map(cl => ({ cl, n: match.filter(t => toyHas(t, cl)).length })).filter(s => s.n < match.length);
    if (!scored.length) break;
    const min = Math.min(...scored.map(s => s.n));
    const from = chosen.length === 2 ? scored.filter(s => s.n === min) : scored;
    const ch = pick(from).cl;
    chosen.push(ch); pool = pool.filter(x => x !== ch);
    match = match.filter(t => toyHas(t, ch));
  }
  if (!chosen.length && pool.length) { chosen.push(pool[0]); pool = pool.slice(1); }
  // Sometimes add an extra (true) detail for more reading practice
  if (chosen.length === 1 && pool.length && Math.random() < .55) chosen.push(pick(pool));
  return { target: target.id, clues: chosen };
}

function clueText(cl, first, who, H) {
  const W = (x, c) => H ? `<b class="w w-${c}">${x}</b>` : x;
  const P = who.p, Pc = cap(P);
  switch (cl.type) {
    case 'can':
      return first ? { en: `${who.en} a toy that can ${W(cl.val, 'v')}.`, zh: `${who.zh}一个会${CAN[cl.val].zh}的玩具。` }
        : { en: `It can ${W(cl.val, 'v')}.`, zh: `它会${CAN[cl.val].zh}。` };
    case 'use': {
      const u = USE[cl.val], V = W(u.V, 'v');
      return first ? { en: `${who.en} a toy ${P} can ${u.r.replace('{V}', V)}.`, zh: `${who.zh}一个${who.pzh}可以${u.zr}的玩具。` }
        : { en: `${Pc} can ${u.s.replace('{V}', V)}.`, zh: u.zs.replace('{p}', who.pzh) };
    }
    case 'adj':
      return first ? { en: `${who.en} ${art(cl.val)} ${W(cl.val, 'a')} toy.`, zh: `${who.zh}一个${ADJ[cl.val].zh}玩具。` }
        : { en: `It is ${W(cl.val, 'a')}.`, zh: `它是${ADJ[cl.val].zh}。` };
    case 'color':
      return first ? { en: `${who.en} ${art(cl.val)} ${W(cl.val, 'a')} toy.`, zh: `${who.zh}一个${COLORS[cl.val]}的玩具。` }
        : { en: `It is ${W(cl.val, 'a')}.`, zh: `它是${COLORS[cl.val]}的。` };
    case 'animal':
      return first ? { en: `${who.en} a toy ${W('animal', 'n')}.`, zh: `${who.zh}一个动物玩具。` }
        : { en: `It is an ${W('animal', 'n')}.`, zh: `它是一种动物。` };
    case 'place': {
      const p = PLACE[cl.val];
      return first ? { en: `${who.en} a toy for ${p.pre}${W(p.word, 'n')}.`, zh: `${who.zh}一个${p.zh}玩的玩具。` }
        : { en: `It is for ${p.pre}${W(p.word, 'n')}.`, zh: `它是${p.zh}玩的。` };
    }
  }
}
function buildSentence(c) {
  const g = c.greet, e = c.ending;
  const partsH = [g.en], partsT = [g.en], zh = [g.zh];
  c.clues.forEach((cl, i) => {
    const h = clueText(cl, i === 0, c.who, true), t = clueText(cl, i === 0, c.who, false);
    partsH.push(h.en); partsT.push(t.en); zh.push(h.zh);
  });
  if (e.en) { partsH.push(e.en); partsT.push(e.en); zh.push(e.zh); }
  return { html: partsH.join(' '), text: partsT.join(' '), zh: zh.join('') };
}

function reasonFor(t) {
  const cl = C.clues.find(c => !toyHas(t, c));
  if (!cl) return { en: '', zh: '' };
  const name = `The ${t.en}`;
  switch (cl.type) {
    case 'can': return { en: `${name} can’t ${cl.val}.`, zh: `${t.zh}不会${CAN[cl.val].zh}。` };
    case 'use': {
      const u = USE[cl.val];
      const s = u.s.replace('{V}', u.V).replace(/\bit\b/, `the ${t.en}`);
      return { en: `${cap(C.who.p)} can’t ${s}.`, zh: u.zs.replace('{p}', C.who.pzh).replace('可以', '不能').replace('它', t.zh) };
    }
    case 'adj': return { en: `${name} ${isAre(t)} not ${cl.val}.`, zh: `${t.zh}不是${ADJ[cl.val].zh}。` };
    case 'color': return { en: `${name} ${isAre(t)} not ${cl.val}.`, zh: `${t.zh}不是${COLORS[cl.val]}的。` };
    case 'animal': return { en: `${name} ${isAre(t)} not ${t.plural ? 'animals' : 'an animal'}.`, zh: `${t.zh}不是动物。` };
    case 'place': { const p = PLACE[cl.val]; return { en: `${name} ${isAre(t)} not for ${p.pre}${p.word}.`, zh: `${t.zh}不是${p.zh}玩的。` }; }
  }
}

function makeLook(type) {
  const girl = Math.random() < .5;
  const styles = type === 'grand' ? (girl ? ['bun', 'short'] : ['bald', 'short', 'cap'])
    : girl ? ['long', 'pigtails', 'bun', 'curly'] : ['short', 'curly', 'cap'];
  return {
    type, girl,
    skin: pick(SKINS),
    hair: type === 'grand' ? pick(GREY_HAIRS) : pick(HAIRS),
    hairStyle: pick(styles),
    shirt: pick(SHIRTS), cap: pick(SHIRTS), pattern: Math.random() < .4,
    glasses: type === 'grand' ? Math.random() < .8 : Math.random() < .2,
    bow: girl && type === 'kid' && Math.random() < .5,
  };
}

/* ---------- HUD & rendering ---------- */
function decorCount() { return DECORS.filter(d => S.decor[d.id]).length; }
function renderHUD() {
  $('#coins').textContent = S.coins;
  $('#dayLbl').textContent = `Day ${S.day}`;
  $('#dayZh').textContent = `第${S.day}天`;
  $('#happyLbl').textContent = S.totalHappy;
  $('#custLbl').textContent = `${Math.min(S.dayServed + 1, CUSTOMERS_PER_DAY)}/${CUSTOMERS_PER_DAY}`;
  $('#dblChip').classList.toggle('hidden', !S.doubleOn);
  document.body.classList.toggle('nocolors', !S.settings.colors);
}
function addCoins(n, el) {
  S.coins += n; renderHUD(); save();
  const chip = $('#coinChip'); chip.classList.remove('bump'); void chip.offsetWidth; chip.classList.add('bump');
}
function toast(msg) {
  const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = msg;
  $('#toasts').appendChild(d); setTimeout(() => d.remove(), 2700);
}

function renderShelf() {
  const tried = C ? C.tried : [], hidden = C ? C.hidden : [];
  let h = S.unlocked.slice().sort((a, b) => TOYS.indexOf(TOY[a]) - TOYS.indexOf(TOY[b])).map(id => {
    const t = TOY[id];
    const cls = ['toy-card', selected === id ? 'sel' : '', tried.includes(id) ? 'tried' : '', hidden.includes(id) ? 'out' : '', C && C.reveal && matchesAll(t, C.clues) ? 'reveal' : ''].join(' ');
    return `<button class="${cls}" data-id="${id}" title="${t.en}">${toySVG(id)}<div class="tn">${t.en}</div><div class="tz zh">${t.zh}</div></button>`;
  }).join('');
  const left = TOYS.length - S.unlocked.length;
  if (left > 0) h += `<button class="toy-card more" data-more="1"><span class="big">🔒</span>${left} more toys<br><span class="zh">商店里还有${left}个玩具</span></button>`;
  $('#shelf').innerHTML = h;
  $('#shelfCount').textContent = `${S.unlocked.length}/${TOYS.length}`;
}
function renderGiveBox() {
  const b = $('#giveBox');
  if (!selected) {
    b.innerHTML = `<div class="empty">👇 Choose a toy<br><span class="zh">选一个玩具</span></div>`;
    return;
  }
  const t = TOY[selected];
  b.innerHTML = `${toySVG(t.id)}<div class="gname">${t.en}</div><div class="gzh zh">${t.zh}</div>
    <button class="btn green" id="giveBtn">GIVE 🎁 <span class="zh">给顾客</span></button>`;
  $('#giveBtn').onclick = give;
}
function renderPowerbar() {
  const active = C && C.active && !busy;
  $('#powerbar').innerHTML = POWERUPS.map(p => {
    const n = S.power[p.id] || 0;
    const used = C && ((p.id === 'hint' && C.hinted) || (p.id === 'translate' && C.translated && !S.settings.zh) || (p.id === 'freeze' && C.frozen)) || (p.id === 'double' && S.doubleOn);
    return `<button class="btn pw ${used ? 'used' : ''}" data-pw="${p.id}" ${!active ? 'disabled' : ''} title="${p.desc} ${p.descZh}">
      <span class="ico">${p.icon}</span><span>${p.en} <span class="zh">${p.zh}</span></span><span class="cnt">${n}</span></button>`;
  }).join('') + `<div class="legend">Word colours <span class="zh">单词颜色</span>:
      <span class="w w-v">verb 动词</span><span class="w w-a">adjective 形容词</span><span class="w w-n">noun 名词</span></div>`;
}
function renderDecor() {
  const pos = {
    lights: 'left:0;right:0;top:0;height:9%',
    balloons: 'left:1%;top:4%;width:7%;height:42%',
    lamp: 'left:79%;top:0;width:5%;height:28%',
    poster: 'right:3%;top:6%;width:9%;height:34%',
    plant: 'left:0.5%;bottom:21%;width:8%;height:30%',
    fishtank: 'left:8.5%;bottom:22%;width:9%;height:17%',
  };
  let h = '';
  DECORS.forEach(d => { if (S.decor[d.id]) h += `<div class="dec-${d.id}" style="${pos[d.id]}">${DECOR_ART[d.id]}</div>`; });
  if (S.upg.sign) h += `<div style="left:17%;top:1%;width:20%;height:10%">${DECOR_ART.sign}</div>`;
  if (S.upg.cat) h += `<div class="dec-cat" style="left:38%;bottom:19%;width:6.5%;height:20%;z-index:4">${DECOR_ART.cat}</div>`;
  $('#decor').innerHTML = h;
}

/* ---------- Customer flow ---------- */
function drawCustomer(mood) { $('#custBody').innerHTML = customerSVG(C.look, mood); C.mood = mood; }

function newCustomer() {
  if (S.awaitingDay) { endDay(); return; }
  selected = null; busy = false;
  const type = pick(['kid', 'kid', 'adult', 'adult', 'grand']);
  const look = makeLook(type);
  const req = makeRequest();
  lastTarget = req.target;
  const max = 60 + S.upg.chairs * 10;
  C = {
    type, look, who: pick(WHO[type]), name: pick(NAMES[type][look.girl ? 'g' : 'b']),
    greet: pick(GREET), ending: pick(ENDING), ...req,
    tries: 0, pat: max, max, frozen: false, active: false, translated: false, hinted: false,
    tried: [], hidden: [], reveal: false, msg: null,
  };
  C.sent = buildSentence(C);
  $('#nameTag').textContent = C.name;
  drawCustomer('neutral');
  $('#patience').classList.toggle('hidden', !S.settings.timer);
  $('#patience').classList.remove('frozen');
  updatePatience();
  const w = $('#custWrap');
  w.classList.remove('leave', 'enter'); void w.offsetWidth; w.classList.add('enter');
  $('#bubble').classList.add('hidden');
  renderGiveBox(); renderShelf(); renderPowerbar(); renderHUD();
  SFX.bell();
  setTimeout(() => {
    if (!C) return;
    C.active = true; showBubble(); renderPowerbar();
    if (S.settings.voice) speak(C.sent.text);
  }, 750);
}

function showBubble() {
  const b = $('#bubble');
  b.classList.remove('hidden');
  const msg = C.msg ? `<div id="reqMsg" class="${C.msg.cls}">${C.msg.en}<span class="zh">${C.msg.zh}</span></div>` : '';
  const showZh = C.translated || S.settings.zh;
  b.innerHTML = `${msg}<div id="reqEn">${C.sent.html}</div>
    ${showZh ? `<div id="reqZh" class="zh">${C.sent.zh}</div>` : ''}
    <div id="bubbleBtns">
      <button class="btn" id="listenBtn">🔊 Listen <span class="zh">听</span></button>
      ${!showZh ? `<button class="btn" id="trBtn">译 Translate <span class="zh">翻译</span> (${S.power.translate})</button>` : ''}
    </div>`;
  $('#listenBtn').onclick = () => speak(C.sent.text);
  const tr = $('#trBtn'); if (tr) tr.onclick = () => usePower('translate');
}
function setMsg(en, zh, cls) { C.msg = { en, zh, cls }; showBubble(); }

function updatePatience() {
  if (!C) return;
  const f = Math.max(0, C.pat / C.max), fill = $('#patFill');
  fill.style.width = (f * 100) + '%';
  fill.style.background = f > .5 ? '#40c057' : f > .25 ? '#fab005' : '#fa5252';
  if (C.active && !busy && C.mood === 'neutral' && f < .25) drawCustomer('worried');
}

function selectToy(id) {
  if (!C || !C.active || busy) return;
  if (C.hidden.includes(id)) return;
  selected = id; SFX.click();
  renderShelf(); renderGiveBox();
  if (S.settings.voice) speak(TOY[id].en);
}

function give() {
  if (!C || !C.active || !selected || busy) return;
  const t = TOY[selected];
  if (matchesAll(t, C.clues)) correct(t); else wrong(t);
}

function correct(t) {
  busy = true; C.active = false;
  const first = C.tries === 0;
  let coins = t.price + S.upg.register * 2 + decorCount();
  if (!first) coins = Math.ceil(coins / 2);
  let tip = 0;
  if (first && S.upg.tipjar && Math.random() < S.upg.tipjar * .25) tip = 2 + rnd(4);
  const dbl = S.doubleOn; if (dbl) S.doubleOn = false;
  if (first) S.streak++; else S.streak = 0;
  const streakBonus = (first && S.streak > 0 && S.streak % 3 === 0) ? 5 : 0;
  const total = coins * (dbl ? 2 : 1) + tip + streakBonus;
  S.dayHappy++; S.totalHappy++; S.dayCoins += total;
  addCoins(total);
  drawCustomer('happy');
  const line = pick(HAPPY_LINES);
  setMsg(`${line.en} <span class="coin-line">+${total} 🪙</span>`, line.zh, 'good');
  const svg = $('#giveBox .toy-svg'); if (svg) svg.classList.add('fly');
  floatText(`+${total} 🪙`, $('#custWrap'));
  confetti();
  SFX.good(); setTimeout(SFX.coin, 350);
  if (dbl) toast('✨ Double coins! 双倍金币！');
  if (tip) setTimeout(() => toast(`🫙 Tip +${tip} <span class="zh">小费</span>`), 400);
  if (streakBonus) setTimeout(() => toast(`🔥 ${S.streak} in a row! Super seller! +5 <span class="zh">连续答对！</span>`), 800);
  renderPowerbar(); renderHUD();
  setTimeout(leave, 2300);
}

function wrong(t) {
  C.tries++; S.streak = 0;
  C.tried.push(t.id);
  const reason = reasonFor(t);
  SFX.bad();
  selected = null; renderGiveBox();
  if (C.tries < 2) {
    drawCustomer('sad');
    const l = pick(NO_LINES);
    setMsg(`${l.en} ${reason.en} <b>Try again!</b>`, `${l.zh}${reason.zh}再试一次！`, 'bad');
    C.pat = Math.max(6, C.pat - 8);
    renderShelf();
    busy = true;
    setTimeout(() => { busy = false; if (C && C.active) { drawCustomer('neutral'); renderPowerbar(); } }, 1200);
    renderPowerbar();
  } else {
    fail('wrong', reason);
  }
}

function fail(kind, reason) {
  busy = true; C.active = false; S.streak = 0;
  const ans = TOY[C.target];
  drawCustomer('sad');
  if (kind === 'time') { setMsg(`Sorry, I have to go now. I wanted the <b>${ans.en}</b>. Bye!`, `对不起，我要走了。我想要的是${ans.zh}。再见！`, 'bad'); SFX.bad(); }
  else setMsg(`${reason.en} Oh no… I wanted the <b>${ans.en}</b>.`, `${reason.zh}哎呀……我想要的是${ans.zh}。`, 'bad');
  C.reveal = true; renderShelf(); renderPowerbar();
  setTimeout(leave, 3600);
}

function leave() {
  const w = $('#custWrap');
  w.classList.remove('enter'); void w.offsetWidth; w.classList.add('leave');
  $('#bubble').classList.add('hidden');
  setTimeout(() => {
    S.dayServed++;
    C = null; selected = null; renderGiveBox();
    if (S.dayServed >= CUSTOMERS_PER_DAY) { S.awaitingDay = true; save(); endDay(); }
    else { save(); newCustomer(); }
  }, 750);
}

function endDay() {
  const stars = S.dayHappy >= 5 ? 3 : S.dayHappy >= 3 ? 2 : 1;
  let bonus = stars * 5; if (S.upg.sign) bonus *= 2;
  const catBonus = S.upg.cat ? 10 : 0;
  if (!S.bonusGiven) { addCoins(bonus + catBonus); S.bonusGiven = true; save(); }
  SFX.buy();
  openModal(`<div class="mhead"><h2>🌙 Day ${S.day} finished! <span class="zh">第${S.day}天结束！</span></h2></div>
    <div style="text-align:center;font-size:54px;letter-spacing:6px">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <div class="set-row">😊 Happy customers <span class="zh">开心的顾客</span><b>${S.dayHappy} / ${CUSTOMERS_PER_DAY}</b></div>
    <div class="set-row">🪙 Coins from sales <span class="zh">卖玩具赚的金币</span><b>${S.dayCoins}</b></div>
    <div class="set-row">🎁 Day bonus <span class="zh">每日奖励</span><b>+${bonus}${S.upg.sign ? ' (x2)' : ''}</b></div>
    ${catBonus ? `<div class="set-row">🐱 Shop cat bonus <span class="zh">店猫奖励</span><b>+${catBonus}</b></div>` : ''}
    <div class="row"><button class="btn purple big" onclick="openShop()">🛒 Shop <span class="zh">商店</span></button>
    <button class="btn green big" onclick="closeModal()">☀️ Next day <span class="zh">下一天</span></button></div>`);
}
function startNextDay() {
  S.day++; S.dayServed = 0; S.dayHappy = 0; S.dayCoins = 0; S.awaitingDay = false; S.bonusGiven = false;
  save(); renderHUD();
  toast(`☀️ Day ${S.day} <span class="zh">第${S.day}天</span>`);
  newCustomer();
}

/* ---------- Power-ups ---------- */
function usePower(id) {
  const p = POWERUPS.find(x => x.id === id);
  if (!C || !C.active || busy) return;
  if ((S.power[id] || 0) <= 0) { toast(`${p.icon} No ${p.en} left — buy more in the Shop! <span class="zh">去商店购买</span>`); openShop('power'); return; }
  if (id === 'hint') {
    if (C.hinted) return;
    const wrongs = shuffle(S.unlocked.filter(x => !matchesAll(TOY[x], C.clues)));
    if (wrongs.length <= 1) { toast('Only a few toys left! 玩具已经很少了！'); return; }
    C.hidden = wrongs.slice(1); C.hinted = true;
    if (C.hidden.includes(selected)) { selected = null; renderGiveBox(); }
  } else if (id === 'translate') {
    if (C.translated || S.settings.zh) return;
    C.translated = true; showBubble();
  } else if (id === 'freeze') {
    if (C.frozen || !S.settings.timer) { if (!S.settings.timer) toast('The timer is off. 计时器已关闭。'); return; }
    C.frozen = true; $('#patience').classList.add('frozen');
  } else if (id === 'double') {
    if (S.doubleOn) return;
    S.doubleOn = true;
  }
  S.power[id]--; SFX.buy(); save();
  renderShelf(); renderPowerbar(); renderHUD();
}

/* ---------- Effects ---------- */
function floatText(txt, anchor) {
  const sc = $('#scene'), r = anchor.getBoundingClientRect(), sr = sc.getBoundingClientRect();
  const d = document.createElement('div'); d.className = 'float-txt'; d.textContent = txt;
  d.style.left = (r.left - sr.left + r.width / 2 - 40) + 'px'; d.style.top = (r.top - sr.top + 40) + 'px';
  sc.appendChild(d); setTimeout(() => d.remove(), 1500);
}
function confetti() {
  const sc = $('#scene'), cols = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#da77f2', '#ff922b'];
  for (let i = 0; i < 26; i++) {
    const d = document.createElement('div'); d.className = 'confetti';
    d.style.left = (25 + Math.random() * 20) + '%'; d.style.top = '35%';
    d.style.background = pick(cols);
    d.style.setProperty('--dx', (Math.random() * 300 - 150) + 'px');
    d.style.setProperty('--dy', (Math.random() * -200 + 60) + 'px');
    sc.appendChild(d); setTimeout(() => d.remove(), 1500);
  }
}

/* ---------- Modal ---------- */
function openModal(html, wide) {
  modalOpen = true;
  const box = $('#modalBox'); box.className = wide ? 'wide' : ''; box.innerHTML = html;
  $('#modal').classList.remove('hidden');
  box.scrollTop = 0;
}
function closeModal() {
  modalOpen = false; $('#modal').classList.add('hidden'); $('#modalBox').innerHTML = '';
  if (typeof MG !== 'undefined') MG = null;
  if (S.awaitingDay) startNextDay();
}

/* ---------- Shop ---------- */
let shopTab = 'toys';
function openShop(tab) {
  if (tab) shopTab = tab;
  openModal(`<div class="mhead"><h2>🛒 Shop <span class="zh">商店</span></h2>
      <div class="chip">🪙 <b id="shopCoins">${S.coins}</b></div><button class="x" onclick="closeModal()">✕</button></div>
    <div class="tabs">
      ${[['toys', '🧸 Toys', '玩具'], ['upg', '⬆️ Upgrades', '升级'], ['power', '⚡ Power-ups', '道具'], ['decor', '🎈 Decorations', '装饰']]
      .map(([id, en, zh]) => `<button class="tab ${shopTab === id ? 'on' : ''}" onclick="openShop('${id}')">${en} <span class="zh">${zh}</span></button>`).join('')}
    </div><div id="shopBody">${shopBody()}</div>`, true);
}
function exampleSentence(t) {
  const the = `The ${t.en}`;
  const can = Object.keys(CAN).find(k => CAN[k].toys.includes(t.id));
  if (can) return { en: `${the} can <b class="w w-v">${can}</b>.`, zh: `${t.zh}会${CAN[can].zh}。` };
  const use = Object.keys(USE).find(k => USE[k].toys.includes(t.id));
  if (use) { const u = USE[use]; return { en: `You can ${u.s.replace('{V}', `<b class="w w-v">${u.V}</b>`).replace(/\bit\b/, `the ${t.en}`)}.`, zh: u.zs.replace('{p}', '你').replace('它', t.zh) }; }
  const adj = Object.keys(ADJ).find(k => ADJ[k].toys.includes(t.id));
  return { en: `${the} ${isAre(t)} <b class="w w-a">${adj}</b>.`, zh: `${t.zh}是${ADJ[adj].zh}。` };
}
function shopBody() {
  if (shopTab === 'toys') {
    return `<div class="grid">${TOYS.map(t => {
      const own = S.unlocked.includes(t.id);
      return `<div class="card ${own ? 'owned' : 'locked'}">${toySVG(t.id)}<div class="nm">${t.en}</div><div class="nz zh">${t.zh}</div>
        <div class="ds">Sells for 🪙${t.price} <span class="zh">售价</span></div>
        ${own ? `<button class="btn" disabled>✓ On the shelf <span class="zh">已上架</span></button>`
          : `<button class="btn gold" ${S.coins < t.cost ? 'disabled' : ''} onclick="unlockToy('${t.id}')">🔓 Unlock <span class="zh">解锁</span> 🪙${t.cost}</button>`}
      </div>`;
    }).join('')}</div>`;
  }
  if (shopTab === 'upg') {
    return `<div class="grid">${UPGRADES.map(u => {
      const lv = S.upg[u.id] || 0, maxed = lv >= u.max, cost = u.cost[lv];
      return `<div class="card ${maxed ? 'owned' : ''}"><div class="ico">${u.icon}</div><div class="nm">${u.en}</div><div class="nz zh">${u.zh}</div>
        <div class="ds">${u.desc}<br><span class="zh">${u.descZh}</span></div>
        <div class="pips">${Array.from({ length: u.max }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</div>
        ${maxed ? `<button class="btn" disabled>⭐ MAX</button>` : `<button class="btn gold" ${S.coins < cost ? 'disabled' : ''} onclick="buyUpgrade('${u.id}')">Buy <span class="zh">购买</span> 🪙${cost}</button>`}
      </div>`;
    }).join('')}</div>`;
  }
  if (shopTab === 'power') {
    return `<div class="grid">${POWERUPS.map(p => `<div class="card"><div class="ico">${p.icon}</div><div class="nm">${p.en}</div><div class="nz zh">${p.zh}</div>
      <div class="ds">${p.desc}<br><span class="zh">${p.descZh}</span></div><div>You have <b>${S.power[p.id] || 0}</b> <span class="zh">拥有</span></div>
      <button class="btn gold" ${S.coins < p.cost ? 'disabled' : ''} onclick="buyPower('${p.id}')">Buy 1 <span class="zh">购买</span> 🪙${p.cost}</button></div>`).join('')}</div>`;
  }
  return `<p style="margin:0 0 10px;text-align:center;font-weight:600">Every decoration = <b>+1 coin</b> for every sale! <span class="zh">每个装饰：每卖出一个玩具多得1个金币！</span></p>
    <div class="grid">${DECORS.map(d => {
    const own = S.decor[d.id];
    return `<div class="card ${own ? 'owned' : ''}"><div class="ico">${d.icon}</div><div class="nm">${d.en}</div><div class="nz zh">${d.zh}</div>
      ${own ? `<button class="btn" disabled>✓ In your shop <span class="zh">已拥有</span></button>` : `<button class="btn gold" ${S.coins < d.cost ? 'disabled' : ''} onclick="buyDecor('${d.id}')">Buy <span class="zh">购买</span> 🪙${d.cost}</button>`}</div>`;
  }).join('')}</div>`;
}
function refreshShop() { const b = $('#shopBody'); if (b) b.innerHTML = shopBody(); const c = $('#shopCoins'); if (c) c.textContent = S.coins; }
function spend(n) { if (S.coins < n) return false; S.coins -= n; renderHUD(); save(); SFX.buy(); return true; }
function unlockToy(id) {
  const t = TOY[id]; if (S.unlocked.includes(id) || !spend(t.cost)) return;
  S.unlocked.push(id); save(); renderShelf();
  const ex = exampleSentence(t);
  openModal(`<div class="newtoy"><div style="font-size:22px;font-weight:700;color:#f06595">🎉 New toy! <span class="zh">新玩具！</span></div>
    ${toySVG(id)}<h3>${t.en}</h3><div class="zh" style="font-size:22px">${t.zh}</div>
    <div class="ex">${ex.en}<br><span class="zh" style="font-size:15px;color:#7048e8">${ex.zh}</span></div>
    <div class="row"><button class="btn blue" onclick="speak('${t.en}. ${ex.en.replace(/<[^>]+>/g, '').replace(/'/g, '')}')">🔊 Listen <span class="zh">听</span></button>
    <button class="btn green" onclick="openShop('toys')">OK 👍</button></div></div>`);
  setTimeout(() => speak(`${t.en}`), 300);
}
function buyUpgrade(id) {
  const u = UPGRADES.find(x => x.id === id), lv = S.upg[id] || 0;
  if (lv >= u.max || !spend(u.cost[lv])) return;
  S.upg[id] = lv + 1; save();
  toast(`${u.icon} ${u.en} ${u.max > 1 ? 'Level ' + (lv + 1) : ''}! <span class="zh">${u.zh}</span>`);
  if (id === 'chairs' && C) { C.max += 10; C.pat += 10; }
  renderDecor(); refreshShop();
}
function buyPower(id) { const p = POWERUPS.find(x => x.id === id); if (!spend(p.cost)) return; S.power[id] = (S.power[id] || 0) + 1; save(); refreshShop(); renderPowerbar(); }
function buyDecor(id) { const d = DECORS.find(x => x.id === id); if (S.decor[id] || !spend(d.cost)) return; S.decor[id] = true; save(); toast(`${d.icon} ${d.en}! <span class="zh">${d.zh}</span>`); renderDecor(); refreshShop(); }

/* ---------- Settings & help ---------- */
const HOW_HTML = `<div class="how"><ol>
  <li>Read what the customer wants. 🔊 = listen.<span class="zh">读一读顾客想要什么。点🔊可以听。</span></li>
  <li>Click a toy on the shelf.<span class="zh">点击货架上的玩具。</span></li>
  <li>Click <b>GIVE</b>. The right toy = coins! 🪙<span class="zh">点击“给顾客”。选对了就能赚金币！</span></li>
  <li>Use coins in the 🛒 <b>Shop</b>: new toys, upgrades, power-ups and decorations.<span class="zh">在商店用金币解锁新玩具、升级、道具和装饰。</span></li>
  <li>Need more coins? Click <b>💰 GET MORE COINS</b> and play word games!<span class="zh">金币不够？点“赚金币”玩单词游戏！</span></li>
  </ol>
  <div>Word colours <span class="zh">单词颜色</span>: <span class="w w-v">verb 动词 (action)</span> <span class="w w-a">adjective 形容词 (describing)</span> <span class="w w-n">noun 名词 (thing)</span></div></div>`;
function openSettings() {
  const row = (k, en, zh) => `<div class="set-row"><span>${en} <span class="zh">${zh}</span></span><button class="switch ${S.settings[k] ? 'on' : ''}" onclick="toggleSet('${k}')"></button></div>`;
  openModal(`<div class="mhead"><h2>⚙️ Settings <span class="zh">设置</span></h2><button class="x" onclick="closeModal()">✕</button></div>
    ${row('timer', '⏱️ Customer timer', '顾客计时器')}
    ${row('sound', '🔈 Sound effects', '音效')}
    ${row('voice', '🗣️ Read words aloud', '自动朗读')}
    ${row('zh', '🀄 Always show Chinese', '总是显示中文')}
    ${row('colors', '🌈 Word colours', '单词颜色')}
    <h3 style="margin:14px 0 6px">❓ How to play <span class="zh">怎么玩</span></h3>${HOW_HTML}
    <div class="row"><button class="btn pink" id="resetBtn" onclick="resetGame(this)">🔄 Reset game <span class="zh">重新开始</span></button></div>`);
}
function toggleSet(k) {
  S.settings[k] = !S.settings[k]; save(); renderHUD();
  if (k === 'timer') $('#patience').classList.toggle('hidden', !S.settings.timer);
  openSettings();
}
function resetGame(btn) {
  if (!btn.dataset.sure) { btn.dataset.sure = 1; btn.innerHTML = '⚠️ Are you sure? <span class="zh">确定吗？</span> Click again'; return; }
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { }
  location.reload();
}

/* ---------- Loop ---------- */
let lastT = performance.now();
function tick(now) {
  const dt = Math.min(.25, (now - lastT) / 1000); lastT = now;
  if (started && C && C.active && !busy && !modalOpen && S.settings.timer && !C.frozen) {
    C.pat -= dt;
    if (C.pat <= 0) { C.pat = 0; fail('time'); }
    updatePatience();
  }
  requestAnimationFrame(tick);
}

/* ---------- Start ---------- */
function showStart() {
  const saved = hasSave();
  let saveInfo = '';
  if (saved) { try { const d = JSON.parse(localStorage.getItem(SAVE_KEY)); saveInfo = `Day ${d.day} · 🪙${d.coins} · 🧸${d.unlocked.length}`; } catch (e) { } }
  $('#start').innerHTML = `<div class="start-box">
    <h1>🧸 Toy Shop Manager<small class="zh">玩具店经理</small></h1>
    <div class="parade">${shuffle(TOYS.map(t => t.id)).slice(0, 10).map((id, i) => toySVG(id).replace('<svg', `<svg style="animation-delay:${i * .15}s"`)).join('')}</div>
    <div class="row">
      ${saved ? `<button class="btn green big" onclick="beginGame(false)">▶ Continue <span class="zh">继续</span><small>${saveInfo}</small></button>` : ''}
      <button class="btn ${saved ? '' : 'green'} big" onclick="beginGame(true)">${saved ? '🆕 New game <span class="zh">新游戏</span>' : '▶ Start <span class="zh">开始</span>'}</button>
    </div>
    <h3 style="margin:18px 0 6px">❓ How to play <span class="zh">怎么玩</span></h3>${HOW_HTML}
  </div>`;
}
function beginGame(fresh) {
  if (fresh) { S = defaultState(); try { localStorage.removeItem(SAVE_KEY); } catch (e) { } }
  else load();
  save();
  $('#start').classList.add('hidden');
  started = true;
  renderHUD(); renderDecor(); renderShelf(); renderGiveBox(); renderPowerbar();
  if (fresh) toast('Welcome to your toy shop! 欢迎来到你的玩具店！');
  if (S.awaitingDay) { endDay(); return; }
  newCustomer();
}

function init() {
  $('#bg').innerHTML = shopBG();
  $('#shelf').addEventListener('click', e => {
    const b = e.target.closest('.toy-card'); if (!b) return;
    if (b.dataset.more) { openShop('toys'); return; }
    selectToy(b.dataset.id);
  });
  $('#powerbar').addEventListener('click', e => { const b = e.target.closest('[data-pw]'); if (b && !b.disabled) usePower(b.dataset.pw); });
  $('#shopBtn').onclick = () => { SFX.click(); openShop(); };
  $('#coinsBtn').onclick = () => { SFX.click(); openCoins(); };
  $('#setBtn').onclick = () => { SFX.click(); openSettings(); };
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal' && !S.awaitingDay) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalOpen && !S.awaitingDay) closeModal();
    if (e.key === 'Enter' && !modalOpen && selected) give();
  });
  showStart();
  requestAnimationFrame(tick);
}
window.addEventListener('DOMContentLoaded', init);
