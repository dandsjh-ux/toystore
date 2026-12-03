/* ===== GET MORE COINS: mini word games ===== */
const MG_LIST = [
  { id: 'pic',   icon: '🖼️', en: 'Picture Match',    zh: '看图选词', sub: 'Toy nouns · 名词' },
  { id: 'act',   icon: '🏃', en: 'Action Words',     zh: '动作词',   sub: 'Verbs · 动词' },
  { id: 'desc',  icon: '🎨', en: 'Describing Words', zh: '描述词',   sub: 'Adjectives · 形容词' },
  { id: 'spell', icon: '🔤', en: 'Spell It',         zh: '拼单词',   sub: 'Spelling · 拼写' },
  { id: 'sort',  icon: '📦', en: 'Word Sort',        zh: '词性分类', sub: 'Noun / Verb / Adjective' },
  { id: 'sent',  icon: '🧩', en: 'Sentence Builder', zh: '组句子',   sub: 'Word order · 语序' },
];
const OPPOSITES = [['big', 'small'], ['soft', 'hard'], ['fast', 'slow'], ['loud', 'quiet'], ['long', 'short'], ['light', 'heavy'],
  ['happy', 'sad'], ['hot', 'cold'], ['new', 'old'], ['clean', 'dirty'], ['full', 'empty'], ['open', 'closed'], ['tall', 'short']];
const SORT_WORDS = {
  n: ['ball', 'kite', 'doll', 'robot', 'duck', 'drum', 'train', 'rocket', 'plane', 'guitar', 'dinosaur', 'unicorn', 'blocks', 'crayons', 'shop', 'box', 'teddy bear'],
  v: ['run', 'jump', 'swim', 'hug', 'kick', 'throw', 'build', 'draw', 'sing', 'spin', 'ride', 'read', 'catch', 'bounce', 'roar', 'talk', 'eat', 'sleep'],
  a: ['soft', 'hard', 'big', 'small', 'fast', 'slow', 'loud', 'quiet', 'round', 'cute', 'scary', 'shiny', 'fluffy', 'pretty', 'happy', 'red', 'blue', 'tall'],
};
const ZH = {
  big: '大的', small: '小的', soft: '软的', hard: '硬的', fast: '快的', slow: '慢的', loud: '大声的', quiet: '安静的', long: '长的', short: '短的/矮的',
  light: '轻的', heavy: '重的', happy: '开心的', sad: '难过的', hot: '热的', cold: '冷的', new: '新的', old: '旧的', clean: '干净的', dirty: '脏的',
  full: '满的', empty: '空的', open: '开着的', closed: '关着的', tall: '高的', round: '圆的', cute: '可爱的', scary: '吓人的', shiny: '闪亮的',
  fluffy: '毛茸茸的', pretty: '漂亮的', red: '红色的', blue: '蓝色的', colourful: '五颜六色的', magic: '神奇的', wooden: '木头做的',
  run: '跑', jump: '跳', swim: '游泳', hug: '拥抱', kick: '踢', throw: '扔', build: '搭建', draw: '画画', sing: '唱歌', spin: '旋转', ride: '骑',
  read: '读', catch: '接住', bounce: '弹跳', roar: '吼叫', talk: '说话', eat: '吃', sleep: '睡觉', fly: '飞', roll: '滚动', float: '漂浮', beep: '嘀嘀响',
  shop: '商店', box: '盒子',
};
TOYS.forEach(t => { ZH[t.en] = t.zh; ZH[t.spell] = ZH[t.spell] || t.zh; });

let MG = null;
const mgCoins = () => 3 + (S.upg.hat || 0);

function openCoins() {
  MG = null;
  openModal(`<div class="mhead"><h2>💰 Get more coins! <span class="zh">赚更多金币！</span></h2>
      <div class="chip">🪙 <b id="mgCoins">${S.coins}</b></div><button class="x" onclick="closeModal()">✕</button></div>
    <p style="margin:0 0 12px;font-weight:600;text-align:center">Play a word game. Every right answer = <b>🪙${mgCoins()}</b>. All correct = <b>+5 bonus</b>!
      <br><span class="zh">玩单词游戏。每答对一题得${mgCoins()}个金币，全部答对再奖励5个！</span></p>
    <div class="mg-hub">${MG_LIST.map(g => `<button class="mg-card" onclick="startMG('${g.id}')"><span class="ic">${g.icon}</span>
      <span><b>${g.en}</b><span class="zh">${g.zh}</span><br><small>${g.sub}</small></span></button>`).join('')}</div>`, true);
}

function startMG(id) {
  SFX.click();
  MG = { id, q: 0, total: id === 'sort' ? 8 : 6, score: 0, earned: 0, res: [], lock: false };
  nextQ();
}
function nextQ() {
  if (!MG) return;
  if (MG.q >= MG.total) return endMG();
  MG.lock = false;
  const g = GEN[MG.id]();
  const info = MG_LIST.find(x => x.id === MG.id);
  const dots = Array.from({ length: MG.total }, (_, i) => `<i class="${MG.res[i] === true ? 'ok' : MG.res[i] === false ? 'no' : i === MG.q ? 'cur' : ''}"></i>`).join('');
  openModal(`<div class="mg-top"><button class="btn" onclick="openCoins()">← <span class="zh">返回</span></button>
      <b style="font-size:20px">${info.icon} ${info.en} <span class="zh">${info.zh}</span></b>
      <div class="dots">${dots}</div><div class="chip">🪙 +<b>${MG.earned}</b></div><button class="x" onclick="closeModal()">✕</button></div>
    <div id="mgBody">${g.html}</div><div class="mg-fb" id="mgFb"></div>`, true);
  g.bind($('#mgBody'));
}
function answer(ok, fbEn, fbZh) {
  if (!MG || MG.lock) return;
  MG.lock = true;
  MG.res[MG.q] = ok;
  if (ok) { MG.score++; MG.earned += mgCoins(); addCoins(mgCoins()); SFX.good(); setTimeout(SFX.coin, 250); }
  else SFX.bad();
  const fb = $('#mgFb');
  fb.className = 'mg-fb ' + (ok ? 'good' : 'bad');
  fb.innerHTML = (ok ? `✅ ${pick(['Great!', 'Well done!', 'Super!', 'Correct!', 'Brilliant!'])} +🪙${mgCoins()} ` : '❌ ') + (fbEn || '') + (fbZh ? ` <span class="zh">${fbZh}</span>` : '');
  const myMG = MG;
  setTimeout(() => { if (MG === myMG) { MG.q++; nextQ(); } }, ok ? 1100 : 2300);
}
function endMG() {
  const perfect = MG.score === MG.total;
  if (perfect) { MG.earned += 5; addCoins(5); }
  SFX.buy();
  const id = MG.id;
  openModal(`<div class="mg-end"><div class="trophy">${perfect ? '🏆' : MG.score >= MG.total / 2 ? '🌟' : '💪'}</div>
    <h2>${perfect ? 'Perfect!' : MG.score >= MG.total / 2 ? 'Good job!' : 'Keep practising!'} <span class="zh">${perfect ? '全对！' : MG.score >= MG.total / 2 ? '做得好！' : '继续加油！'}</span></h2>
    <p style="font-size:22px">You got <b>${MG.score} / ${MG.total}</b> <span class="zh">答对</span></p>
    <p style="font-size:26px;font-weight:700;color:#e67700">+${MG.earned} 🪙 ${perfect ? '<small>(+5 bonus 奖励)</small>' : ''}</p>
    <div class="row"><button class="btn green big" onclick="startMG('${id}')">🔁 Play again <span class="zh">再玩一次</span></button>
    <button class="btn purple big" onclick="openCoins()">🎮 Other games <span class="zh">其他游戏</span></button>
    <button class="btn big" onclick="closeModal()">🧸 Back to shop <span class="zh">回到玩具店</span></button></div></div>`, true);
  MG = null;
}

/* Generic multiple-choice builder. opts: [{html, ok}] */
function choice(qHtml, qZh, picHtml, opts, fbEn, fbZh, picMode) {
  return {
    html: `<div class="mg-q">${qHtml}</div>${qZh ? `<div class="mg-qz zh">${qZh}</div>` : ''}${picHtml ? `<div class="mg-pic">${picHtml}</div>` : ''}
      <div class="mg-opts">${opts.map((o, i) => `<button class="mg-opt ${picMode ? 'pic' : ''}" data-i="${i}">${o.html}</button>`).join('')}</div>`,
    bind(root) {
      root.querySelectorAll('.mg-opt').forEach(b => b.onclick = () => {
        if (!MG || MG.lock) return;
        const o = opts[+b.dataset.i];
        root.querySelectorAll('.mg-opt').forEach((x, i) => { if (opts[i].ok) x.classList.add('right'); });
        if (!o.ok) b.classList.add('wrong');
        answer(o.ok, fbEn, fbZh);
      });
    },
  };
}
const toyOpt = (t, ok, showName = true) => ({ html: `${toySVG(t.id)}${showName ? `<span>${t.en}</span>` : ''}`, ok });
const sayBtn = txt => `<button class="btn" style="font-size:16px;padding:4px 10px;vertical-align:middle" onclick="speak('${txt.replace(/'/g, '')}')">🔊</button>`;
const others = (exclude, n) => shuffle(TOYS.filter(t => !exclude.includes(t.id))).slice(0, n);

const GEN = {
  /* 1. Picture Match */
  pic() {
    const t = pick(TOYS), wrongs = others([t.id], 3);
    if (MG.q % 2 === 0) {
      return choice('What is this? <span class="zh">这是什么？</span>', '', toySVG(t.id),
        shuffle([{ html: t.en, ok: true }, ...wrongs.map(w => ({ html: w.en, ok: false }))]),
        `It is a ${t.en}.`, `${t.en} = ${t.zh}`);
    }
    return choice(`Find the <b class="w w-n">${t.en}</b>. ${sayBtn(t.en)}`, '找出这个玩具。', '',
      shuffle([toyOpt(t, true, false), ...wrongs.map(w => toyOpt(w, false, false))]),
      `This is the ${t.en}.`, `${t.en} = ${t.zh}`, true);
  },

  /* 2. Action Words (verbs) */
  act() {
    const r = MG.q % 3;
    if (r === 0) {
      const v = pick(Object.keys(CAN)), yes = CAN[v].toys, t = TOY[pick(yes)];
      return choice(`Which toy can <b class="w w-v">${v}</b>? ${sayBtn('Which toy can ' + v)}`, `哪个玩具会${CAN[v].zh}？`, '',
        shuffle([toyOpt(t, true), ...others(yes, 2).map(w => toyOpt(w, false))]),
        `The ${t.en} can ${v}.`, `${t.zh}会${CAN[v].zh}。`, true);
    }
    if (r === 1) {
      const k = pick(Object.keys(USE)), u = USE[k], yes = u.toys, t = TOY[pick(yes)];
      const phrase = u.r.replace('{V}', `<b class="w w-v">${u.V}</b>`);
      return choice(`Which toy can you ${phrase}?`, `哪个玩具可以${u.zr}？`, '',
        shuffle([toyOpt(t, true), ...others(yes, 2).map(w => toyOpt(w, false))]),
        `You can ${u.s.replace('{V}', u.V).replace(/\bit\b/, 'the ' + t.en)}.`, u.zs.replace('{p}', '你').replace('它', t.zh), true);
    }
    const v = pick(SIMPLE_CAN), t = TOY[pick(CAN[v].toys)];
    const wrongV = shuffle(SIMPLE_CAN.filter(x => x !== v && !CAN[x].toys.includes(t.id))).slice(0, 2);
    return choice(`The ${t.en} can <b>______</b> .`, `${t.zh}会……？`, toySVG(t.id),
      shuffle([{ html: `${v}<small class="zh">${ZH[v] || ''}</small>`, ok: true }, ...wrongV.map(w => ({ html: `${w}<small class="zh">${ZH[w] || ''}</small>`, ok: false }))]),
      `The ${t.en} can ${v}.`, `${t.zh}会${CAN[v].zh}。`);
  },

  /* 3. Describing Words (adjectives) */
  desc() {
    const r = MG.q % 3;
    if (r === 0) {
      let [a, b] = pick(OPPOSITES); if (Math.random() < .5) [a, b] = [b, a];
      const pool = shuffle([...new Set(OPPOSITES.flat())].filter(w => w !== a && w !== b && !OPPOSITES.some(p => p.includes(a) && p.includes(w)))).slice(0, 2);
      return choice(`What is the opposite of <b class="w w-a">${a}</b>?`, `${a}（${ZH[a]}）的反义词是什么？`, '',
        shuffle([{ html: b, ok: true }, ...pool.map(w => ({ html: w, ok: false }))]),
        `${cap(a)} ↔ ${b}`, `${ZH[a]} ↔ ${ZH[b]}`);
    }
    if (r === 1) {
      const adj = pick(Object.keys(ADJ)), t = TOY[pick(ADJ[adj].toys)];
      const words = ['I', 'have', t.plural ? 'some' : art(adj), adj, ...t.en.split(' ')];
      words[words.length - 1] += '.';
      const opts = words.map(w => ({ html: w, ok: w === adj }));
      return {
        html: `<div class="mg-q">Click the <b class="w w-a">describing word</b> (adjective).</div><div class="mg-qz zh">点击形容词（描述词）。</div>
          <div class="mg-pic">${toySVG(t.id)}</div><div class="tokens">${opts.map((o, i) => `<button class="tok" data-i="${i}">${o.html}</button>`).join('')}</div>`,
        bind(root) {
          root.querySelectorAll('.tok').forEach(b => b.onclick = () => {
            if (!MG || MG.lock) return;
            const o = opts[+b.dataset.i];
            root.querySelectorAll('.tok').forEach((x, i) => { if (opts[i].ok) x.classList.add('right'); });
            if (!o.ok) b.classList.add('wrong');
            answer(o.ok, `“${adj}” describes the ${t.en}.`, `${adj} = ${ADJ[adj].zh}`);
          });
        },
      };
    }
    const adj = pick(Object.keys(ADJ).filter(k => k !== 'hard')), yes = ADJ[adj].toys, t = TOY[pick(yes)];
    return choice(`Which toy is <b class="w w-a">${adj}</b>?`, `哪个玩具是${ADJ[adj].zh}？`, '',
      shuffle([toyOpt(t, true), ...others(yes, 2).map(w => toyOpt(w, false))]),
      `The ${t.en} ${isAre(t)} ${adj}.`, `${t.zh}是${ADJ[adj].zh}。`, true);
  },

  /* 4. Spell It */
  spell() {
    const t = pick(TOYS), word = t.spell;
    let letters = word.split('');
    do { letters = shuffle(letters); } while (letters.join('') === word && word.length > 1);
    return {
      html: `<div class="mg-q">Spell the word! ${sayBtn(word)}</div><div class="mg-qz zh">拼出这个单词：${ZH[word] || t.zh}</div>
        <div class="mg-pic">${toySVG(t.id)}</div>
        <div class="slots">${word.split('').map(() => '<div class="slot"></div>').join('')}</div>
        <div class="letters">${letters.map((l, i) => `<button class="letter" data-l="${l}">${l}</button>`).join('')}</div>`,
      bind(root) {
        let idx = 0, mistakes = 0;
        const slots = root.querySelectorAll('.slot');
        root.querySelectorAll('.letter').forEach(b => b.onclick = () => {
          if (!MG || MG.lock || b.disabled) return;
          if (b.dataset.l === word[idx]) {
            slots[idx].textContent = word[idx]; slots[idx].classList.add('filled');
            b.disabled = true; idx++; SFX.click();
            root.querySelectorAll('.letter.hint').forEach(x => x.classList.remove('hint'));
            if (idx === word.length) answer(mistakes <= 1, mistakes <= 1 ? `${word} = ${ZH[word] || t.zh}` : `Too many mistakes. The word is “${word}”.`, mistakes <= 1 ? '' : `错太多次了。单词是 ${word}。`);
          } else {
            mistakes++; b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); beep(200, .12, 'sawtooth', .05);
            if (mistakes >= 2) { const h = [...root.querySelectorAll('.letter')].find(x => !x.disabled && x.dataset.l === word[idx]); if (h) h.classList.add('hint'); }
          }
        });
      },
    };
  },

  /* 5. Word Sort */
  sort() {
    const kind = pick(['n', 'v', 'a']), word = pick(SORT_WORDS[kind]);
    const names = { n: ['Noun', '名词', 'a thing 东西'], v: ['Verb', '动词', 'an action 动作'], a: ['Adjective', '形容词', 'describing 描述'] };
    return {
      html: `<div class="mg-q">Is this word a <b>noun</b>, a <b>verb</b> or an <b>adjective</b>?</div><div class="mg-qz zh">这个词是名词、动词还是形容词？</div>
        <div class="sortword">${word} ${sayBtn(word)}</div>
        <div class="bins">${['n', 'v', 'a'].map(k => `<button class="bin ${k}" data-k="${k}">${names[k][0]}<small>${names[k][1]} · ${names[k][2]}</small></button>`).join('')}</div>`,
      bind(root) {
        root.querySelectorAll('.bin').forEach(b => b.onclick = () => {
          if (!MG || MG.lock) return;
          const ok = b.dataset.k === kind;
          root.querySelector(`.bin.${kind}`).classList.add('right');
          answer(ok, `“${word}” is ${kind === 'a' ? 'an' : 'a'} ${names[kind][0].toLowerCase()}.`, `${word} = ${ZH[word] || ''}（${names[kind][1]}）`);
        });
      },
    };
  },

  /* 6. Sentence Builder */
  sent() {
    const r = rnd(4); let words, t, zh;
    if (r === 0) { const v = pick(SIMPLE_CAN); t = TOY[pick(CAN[v].toys)]; words = ['The', t.en, 'can', v]; zh = `${t.zh}会${CAN[v].zh}。`; }
    else if (r === 1) { const k = pick(['hug', 'kick', 'throw', 'ride', 'fly']); t = TOY[pick(USE[k].toys)]; words = ['I', 'can', USE[k].V, 'the', t.en]; zh = USE[k].zs.replace('{p}', '我').replace('它', t.zh); }
    else if (r === 2) { const a = pick(Object.keys(ADJ)); t = TOY[pick(ADJ[a].toys)]; words = ['The', t.en, isAre(t), a]; zh = `${t.zh}是${ADJ[a].zh}。`; }
    else { t = pick(TOYS.filter(x => x.colors.length)); const c = t.colors[0]; words = ['I', 'want', art(c), c, t.en]; zh = `我想要一个${COLORS[c]}的${t.zh}。`; }
    words[words.length - 1] += '.';
    const target = words.join(' ');
    let tiles = words.map((w, i) => ({ w, i }));
    do { tiles = shuffle(tiles); } while (tiles.map(x => x.w).join(' ') === target);
    return {
      html: `<div class="mg-q">Put the words in order. ${sayBtn(target)}</div><div class="mg-qz zh">把单词排成正确的句子：${zh}</div>
        <div class="mg-pic">${toySVG(t.id)}</div>
        <div class="answer-row" id="ansRow"></div>
        <div class="tokens" id="tilePool">${tiles.map(x => `<button class="tok" data-i="${x.i}">${x.w}</button>`).join('')}</div>
        <div class="row"><button class="btn" id="clrBtn">↺ Clear <span class="zh">清除</span></button>
        <button class="btn green" id="chkBtn" disabled>✓ Check <span class="zh">检查</span></button></div>`,
      bind(root) {
        const ans = root.querySelector('#ansRow'), pool = root.querySelector('#tilePool'), chk = root.querySelector('#chkBtn');
        const upd = () => { chk.disabled = pool.querySelectorAll('.tok').length > 0; };
        root.addEventListener('click', e => {
          const b = e.target.closest('.tok'); if (!b || !MG || MG.lock) return;
          (b.parentElement === pool ? ans : pool).appendChild(b); SFX.click(); upd();
        });
        root.querySelector('#clrBtn').onclick = () => { if (MG && !MG.lock) { [...ans.children].forEach(x => pool.appendChild(x)); upd(); } };
        chk.onclick = () => {
          const said = [...ans.querySelectorAll('.tok')].map(x => x.textContent).join(' ');
          const ok = said === target;
          ans.querySelectorAll('.tok').forEach(x => x.classList.add(ok ? 'right' : 'wrong'));
          answer(ok, ok ? `“${target}”` : `The answer is: “${target}”`, zh);
        };
      },
    };
  },
};
