try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 9 [最深部・中枢: 神経が集まる背景・すべての真相 & エンド分岐選択]
const S1 = '../stage_1/';
const PARTS = '../parts/';

class AudioController {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmVolume = 0.25;
    this.seVolume = 0.5;
    this.bgm = new Audio('../NOUKANNONAKADE.wav');
    this.bgm.loop = true;
    this.bgm.volume = this.bgmVolume;
    this.se = {
      title: new Audio('../SE/決定ボタンを押す14.mp3'),
      chime: new Audio(S1 + 'SE/Angel08-1(Chime-High-Long).mp3'),
      dialogueNext: new Audio(S1 + 'SE/決定ボタンを押す2.mp3'),
      messageShow: new Audio(S1 + 'SE/メッセージ表示音1.mp3'),
      flashCharge: new Audio('../SE/nc94573_『キュイーン!!』(エネルギーが溜まっていく).mp3'),
      cameraShutter: new Audio('../SE/カメラのシャッター3.mp3')
    };
    this.setSeVolume(this.seVolume);
  }
  init() {
    if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    if (this.bgm.paused && this.enabled) this.bgm.play().catch(() => {});
  }
  setBgmVolume(v) { this.bgmVolume = Math.max(0, Math.min(1, v)); this.bgm.volume = this.bgmVolume; }
  setSeVolume(v) { this.seVolume = Math.max(0, Math.min(1, v)); Object.values(this.se).forEach((a) => { a.volume = this.seVolume; }); }
  play(name) {
    const a = this.se[name]; if (!a || !this.enabled) return;
    try { a.volume = name === 'messageShow' ? this.seVolume * 0.65 : this.seVolume; a.currentTime = 0; a.play().catch(() => {}); } catch (e) {}
  }
  stop(name) { const a = this.se[name]; if (a) { try { a.pause(); a.currentTime = 0; } catch (e) {} } }
  playStep() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(75, now); osc.frequency.exponentialRampToValueAtTime(25, now + 0.08);
      gain.gain.setValueAtTime(0.05 * this.seVolume, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain); gain.connect(this.ctx.destination); osc.start(now); osc.stop(now + 0.09);
    } catch (e) {}
  }
  playChargeTick(progress = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime, freq = 230 + progress * 540, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq, now); osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + 0.08);
      gain.gain.setValueAtTime(0.001, now); gain.gain.linearRampToValueAtTime(0.11 * this.seVolume, now + 0.015); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(gain); gain.connect(this.ctx.destination); osc.start(now); osc.stop(now + 0.1);
    } catch (e) {}
  }
  playFlashBurst() {
    this.play('cameraShutter');
  }
}

class Stage9Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.width = 1920;
    this.height = 1080;
    this.audio = new AudioController();

    this.assets = {
      floor: this.loadImage(PARTS + 'floor.png'),
      doorEntrance: this.loadImage(PARTS + 'door_entrance.png'),
      flashText: this.loadImage(S1 + 'stage_1/flash.png')
    };

    this.walkSprites = [];
    for (let i = 1; i <= 8; i++) this.walkSprites.push(this.loadImage(`${S1}flash_walk/flash_${i}.png`));

    this.frameBounds = [
      { ringX: 503.3, ringY: 196.0 }, { ringX: 489.8, ringY: 242.0 },
      { ringX: 485.3, ringY: 210.0 }, { ringX: 495.4, ringY: 182.6 },
      { ringX: 499.9, ringY: 201.0 }, { ringX: 489.8, ringY: 242.0 },
      { ringX: 489.8, ringY: 242.0 }, { ringX: 491.4, ringY: 208.6 }
    ];
    this.bulbOffsetX = 40;
    this.bulbOffsetY = 55;

    this.stageWidth = 3600;
    this.stageOffsetY = 70;
    this.floorY = 965;
    this.charScale = 0.38;

    this.keys = { w: false, a: false };
    this.dialogue = { active: false, queue: [], index: -1, onComplete: null, isTyping: false, typingTimer: null, jpSpans: [], enSpans: [] };

    this.initState();
    this.setupInputs();
    this.setupFlashChargeUI();
    this.setupBranchButtons();
    this.setupMenu();
    this.setupHelp();
    this.setupItem();

    this.lastTime = performance.now();
    this.startStage();
    requestAnimationFrame((t) => this.loop(t));
  }

  loadImage(src) { const img = new Image(); img.src = src; return img; }

  initState() {
    this.player = { x: 260, speed: 6.2, facing: 1, isMoving: false, wasMoving: false, bulbWorldX: 0, bulbWorldY: 0, glowPulse: 0 };
    this.anim = { fps: 9, timer: 0, frame: 0 };
    this.cameraX = 0;
    this.honeImg = this.loadImage('../hone.png');
    this.honeTimer = 0;

    this.flashCharge = { holding: false, keyLocked: false, value: 0, lastSound: 0, whiteAlpha: 0, textTimer: 0, shake: 0 };

    // Dense 360-degree branching neural network (sides + top!) converging into the Central Core (x = 1850, y = 470)
    this.coreX = 1850;
    this.coreY = 470;
    const sideNerves = Array.from({ length: 72 }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const startX = this.coreX + side * (500 + Math.random() * 1450);
      const startY = 120 + Math.random() * 820;
      return {
        x1: startX, y1: startY,
        cx: this.coreX + side * (220 + Math.random() * 520),
        cy: 180 + Math.random() * 700,
        branchX: startX + (Math.random() - 0.5) * 180,
        branchY: startY + (Math.random() - 0.5) * 160,
        pulseT: Math.random(),
        speed: 0.28 + Math.random() * 0.55,
        width: i % 5 === 0 ? 4 : 2.2,
        color: i % 3 === 0 ? '#e2c340' : '#38bdf8'
      };
    });
    const topNerves = Array.from({ length: 28 }, (_, i) => {
      const startX = this.coreX + (Math.random() - 0.5) * 1500;
      const startY = 70 + Math.random() * 90;
      return {
        x1: startX, y1: startY,
        cx: this.coreX + (startX - this.coreX) * 0.45 + (Math.random() - 0.5) * 180,
        cy: 210 + Math.random() * 150,
        branchX: startX + (Math.random() - 0.5) * 160,
        branchY: startY + 60 + Math.random() * 80,
        pulseT: Math.random(),
        speed: 0.3 + Math.random() * 0.5,
        width: i % 4 === 0 ? 3.5 : 2.0,
        color: i % 3 === 0 ? '#e2c340' : '#38bdf8'
      };
    });
    this.nerves = [...sideNerves, ...topNerves];

    // Step-by-step inner conflict monologues as Flash approaches the Core
    this.conflictTriggers = [
      {
        x: 680, fired: false,
        lines: [{ text: 'この<ruby>先<rt>さき</rt></ruby>に<ruby>行<rt>い</rt></ruby>けば、すべてがわかる……でも、それが<ruby>正<rt>ただ</rt></ruby>しいことなのか？', en: 'If I go ahead, I will know everything... But is that truly the right thing?', tachie: 'komari' }]
      },
      {
        x: 1120, fired: false,
        lines: [{ text: 'ワシは……ワシは、ワシだ！ しかし……', en: 'I am... I am myself! Yet...', tachie: 'aseri' }]
      },
      {
        x: 1520, fired: false,
        lines: [{ text: 'ここは……<ruby>実験所<rt>じっけんじょ</rt></ruby>、なんかじゃないのか……？', en: 'Is this place... not a laboratory at all...?', tachie: 'kanasi' }]
      }
    ];

    this.truthTriggered = false;
    this.branchOpen = false;
    this.routeMode = null; // 'return_entrance' | 'know_all'
    this.blackoutAlpha = 0;
    this.whiteTransitionAlpha = 0;
    this.stageReady = false;
  }

  startStage() {
    const overlay = document.getElementById('stageTitleOverlay');
    this.audio.play('title');
    if (overlay) overlay.classList.add('show');

    let skipped = false;
    const proceed = () => {
      if (skipped) return;
      skipped = true;
      if (overlay) overlay.classList.remove('show');
      setTimeout(() => {
        this.stageReady = true;
        this.startDialogue([
          { text: '……なんだ、この<ruby>光<rt>ひかり</rt></ruby>の<ruby>線<rt>せん</rt></ruby>は。まるで<ruby>無数<rt>むすう</rt></ruby>の<ruby>神経<rt>しんけい</rt></ruby>が<ruby>中心<rt>ちゅうしん</rt></ruby>に<ruby>集<rt>あつ</rt></ruby>まっているようだ……', en: '...What are these glowing filaments? Like countless nerves converging at the center...', tachie: 'komari' }
        ]);
      }, 350);
    };

    if (overlay) overlay.addEventListener('click', proceed, { once: true });
    window.addEventListener('keydown', (e) => {
      if (overlay && overlay.classList.contains('show') && (e.code === 'Space' || e.code === 'Enter')) proceed();
    }, { once: true });
    setTimeout(proceed, 2100);
  }

  resetStage() { location.reload(); }

  setupBranchButtons() {
    const ov = document.getElementById('branchModalOverlay');
    // 1. すべてを知る -> white flash fadeout -> black screen -> heartfelt monologue -> Route B!
    document.getElementById('btnKnowAll').addEventListener('click', () => {
      ov.classList.remove('active');
      this.branchOpen = false;
      this.routeMode = 'know_all';
      this.audio.playFlashBurst();
    this.honeTimer = 0.65;
      this.whiteTransitionAlpha = 1.0;
      this.blackoutAlpha = 1.0;
      setTimeout(() => {
        this.startDialogue([
          { text: 'ワシは…………', en: 'I am...', tachie: 'kanasi' },
          { text: 'ワシは、<ruby>博士<rt>はかせ</rt></ruby>なんかじゃない', en: 'I am not a doctor at all.', tachie: 'kanasi' },
          { text: '<ruby>細胞<rt>さいぼう</rt></ruby>なのだ', en: 'I am a cell.', tachie: 'metumuri' },
          { text: 'このからだに<ruby>電気信号<rt>でんきしんごう</rt></ruby>を<ruby>送<rt>おく</rt></ruby>るニューロンなのだ……', en: 'A neuron sending electrical signals through this body...', tachie: 'metumuri' },
          { text: 'だから、ワシはワシの<ruby>役割<rt>やくわり</rt></ruby>を<ruby>全<rt>まっと</rt></ruby>うしなきゃならない', en: 'So I must fulfill my role.', tachie: 'tujou' },
          { text: '<ruby>主<rt>あるじ</rt></ruby>よ……', en: 'My host...', tachie: 'metumuri' },
          { text: 'お<ruby>前<rt>まえ</rt></ruby>を<ruby>待<rt>ま</rt></ruby>つ<ruby>者<rt>もの</rt></ruby>たちがいる<ruby>場所<rt>ばしょ</rt></ruby>へ<ruby>戻<rt>もど</rt></ruby>るんじゃ', en: 'Return to the place where those who wait for you are.', tachie: 'tujou' },
          { text: 'ルーシー、エリオ、レイによろしく<ruby>頼<rt>たの</rt></ruby>むぞ。<ruby>二度<rt>にど</rt></ruby>と<ruby>忘<rt>わす</rt></ruby>れるんじゃあない', en: 'Give my regards to Lucy, Elio, and Ray. Never forget them again.', tachie: 'niyari' },
          { text: 'さあ、<ruby>目<rt>め</rt></ruby>を<ruby>覚<rt>さ</rt></ruby>ませ', en: 'Now... wake up.', tachie: 'ikari1' }
        ], () => {
          this.audio.playFlashBurst();
    this.honeTimer = 0.65;
          this.whiteTransitionAlpha = 1.0;
          setTimeout(() => { window.location.href = '../stage_10/index.html?route=B'; }, 650);
        });
      }, 950);
    });

    // 2. なにもしらないままでいる -> "すべてまがい物だ！" -> Mission: "入り口に戻ろう！" -> Route A!
    document.getElementById('btnStayBlind').addEventListener('click', () => {
      ov.classList.remove('active');
      this.branchOpen = false;
      this.routeMode = 'return_entrance';
      this.audio.play('dialogueNext');
      const goalEl = document.getElementById('stageGoalText');
      if (goalEl) goalEl.textContent = '入り口に戻ろう！';
      this.startDialogue([
        { text: 'すべてまがい<ruby>物<rt>もの</rt></ruby>だ！ こんなところいられるか！', en: 'It is all fake! I refuse to stay in a place like this!', tachie: 'ikari1' }
      ]);
    });

    // 3. もうすこしかんがえる -> close modal and step slightly left so player can walk back anytime
    document.getElementById('btnThinkMore').addEventListener('click', () => {
      ov.classList.remove('active');
      this.branchOpen = false;
      this.truthTriggered = false;
      this.player.x = this.coreX - 180;
      this.audio.play('dialogueNext');
    });
  }

  triggerTruthSequence() {
    if (this.truthTriggered || this.routeMode) return;
    this.truthTriggered = true;
    this.branchOpen = true;
    document.getElementById('branchModalOverlay').classList.add('active');
  }

  // ===================== Shared FLASH Charge =====================
  setupFlashChargeUI() {
    const btn = document.getElementById('flashChargeBtn');
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this.startFlashCharge(); });
    window.addEventListener('pointerup', () => this.stopFlashCharge());
    window.addEventListener('pointercancel', () => this.stopFlashCharge());
  }
  startFlashCharge() {
    if (!this.stageReady || this.dialogue.active || this.truthTriggered) return;
    if (this.flashCharge.keyLocked || this.flashCharge.holding) return;
    this.audio.init(); this.flashCharge.holding = true; this.audio.play('flashCharge');
    const btn = document.getElementById('flashChargeBtn'); if (btn) btn.classList.add('charging');
  }
  stopFlashCharge() {
    this.flashCharge.keyLocked = false;
    if (!this.flashCharge.holding) return;
    this.flashCharge.holding = false; this.audio.stop('flashCharge');
    const btn = document.getElementById('flashChargeBtn'); if (btn) btn.classList.remove('charging');
    if (this.flashCharge.value >= 0.45) this.releaseFlash(false);
    else { this.flashCharge.value = 0; const f = document.getElementById('flashChargeFill'); if (f) f.style.width = '0%'; }
  }
  releaseFlash(fromHold = false) {
    const fc = this.flashCharge;
    fc.holding = false; this.audio.stop('flashCharge'); fc.keyLocked = fromHold; fc.value = 0;
    fc.whiteAlpha = 0.72; fc.textTimer = 1.1; fc.shake = 12;
    const btn = document.getElementById('flashChargeBtn'); if (btn) btn.classList.remove('charging');
    const f = document.getElementById('flashChargeFill'); if (f) f.style.width = '0%';
    this.audio.playFlashBurst();
    this.honeTimer = 0.65;
  }

  // ===================== Dialogue =====================
  startDialogue(lines, onComplete = null) {
    this.stopTypewriter();
    this.dialogue = { active: true, queue: lines, index: -1, onComplete, isTyping: false, typingTimer: null, jpSpans: [], enSpans: [] };
    this.keys.w = this.keys.a = false;
    document.getElementById('dialogueContainer').classList.remove('hidden');
    this.advanceDialogue(false);
  }
  buildTypewriterSpans(html, containerEl) {
    containerEl.innerHTML = '';
    const temp = document.createElement('div'); temp.innerHTML = html || '';
    const spans = [];
    const walk = (node, parent) => {
      if (node.nodeType === Node.TEXT_NODE) {
        for (const ch of Array.from(node.textContent || '')) {
          const span = document.createElement('span'); span.className = 'tw-char'; span.textContent = ch;
          parent.appendChild(span); spans.push({ el: span, char: ch });
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === 'RUBY') {
          const span = document.createElement('span'); span.className = 'tw-char'; span.appendChild(node.cloneNode(true));
          parent.appendChild(span); spans.push({ el: span, char: node.textContent || '漢' });
        } else {
          const clone = document.createElement(node.tagName);
          for (const attr of node.attributes) clone.setAttribute(attr.name, attr.value);
          parent.appendChild(clone);
          for (const child of Array.from(node.childNodes)) walk(child, clone);
        }
      }
    };
    for (const child of Array.from(temp.childNodes)) walk(child, containerEl);
    return spans;
  }
  stopTypewriter() {
    if (this.dialogue && this.dialogue.typingTimer) { clearInterval(this.dialogue.typingTimer); this.dialogue.typingTimer = null; }
    if (this.dialogue) this.dialogue.isTyping = false;
    this.audio.stop('messageShow');
  }
  finishTypewriter() {
    this.stopTypewriter();
    if (this.dialogue && this.dialogue.jpSpans) this.dialogue.jpSpans.forEach((s) => s.el.classList.add('shown'));
    if (this.dialogue && this.dialogue.enSpans) this.dialogue.enSpans.forEach((s) => s.el.classList.add('shown'));
    const hintEl = document.querySelector('#dialogueBox .dialogue-hint'); if (hintEl) hintEl.style.opacity = '';
  }
  advanceDialogue(fromUser = true) {
    if (!this.dialogue.active) return;
    if (fromUser) {
      this.audio.init();
      if (this.dialogue.isTyping) { this.audio.play('dialogueNext'); this.finishTypewriter(); return; }
      this.audio.play('dialogueNext');
    }
    this.dialogue.index++;
    if (this.dialogue.index < this.dialogue.queue.length) {
      const item = this.dialogue.queue[this.dialogue.index];
      document.getElementById('dialogueSpeaker').textContent = item.speaker || 'フラッシュ';
      const jpEl = document.getElementById('dialogueText'), enEl = document.getElementById('dialogueEnText');
      document.getElementById('tachieImg').src = `${S1}tachie/${item.tachie || 'tujou'}.png`;
      const jpSpans = this.buildTypewriterSpans(item.text || '', jpEl);
      const enSpans = this.buildTypewriterSpans(item.en || '', enEl);
      this.dialogue.jpSpans = jpSpans; this.dialogue.enSpans = enSpans; this.dialogue.isTyping = true;
      const hintEl = document.querySelector('#dialogueBox .dialogue-hint'); if (hintEl) hintEl.style.opacity = '0';
      let idx = 0, enIdx = 0; const total = jpSpans.length, totalEn = enSpans.length;
      if (total === 0) { this.finishTypewriter(); return; }
      this.dialogue.typingTimer = setInterval(() => {
        if (!this.dialogue.active) { this.stopTypewriter(); return; }
        const cur = jpSpans[idx];
        if (cur) { cur.el.classList.add('shown'); if (idx % 2 === 0 && !/[\s、。！？…・「」]/.test(cur.char)) this.audio.play('messageShow'); }
        idx++;
        const targetEn = Math.ceil((idx / total) * totalEn);
        while (enIdx < targetEn && enIdx < totalEn) { enSpans[enIdx].el.classList.add('shown'); enIdx++; }
        if (idx >= total) this.finishTypewriter();
      }, 38);
    } else {
      this.stopTypewriter(); this.dialogue.active = false;
      document.getElementById('dialogueContainer').classList.add('hidden');
      if (this.dialogue.onComplete) this.dialogue.onComplete();
    }
  }

  // ===================== Inputs & Modals =====================
  setupInputs() {
    window.addEventListener('keydown', (e) => {
      const helpOv = document.getElementById('helpModalOverlay');
      if (helpOv && helpOv.classList.contains('active')) {
        if (e.code === 'Escape') helpOv.classList.remove('active');
        else if (e.code === 'ArrowRight' || e.key.toLowerCase() === 'd') this.changeHelpPage(1);
        else if (e.code === 'ArrowLeft' || e.key.toLowerCase() === 'a') this.changeHelpPage(-1);
        return;
      }
      if (this.dialogue.active) { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); this.advanceDialogue(); } return; }
      if (!this.stageReady || this.branchOpen || this.routeMode === 'know_all') return;
      this.audio.init();
      const k = e.key.toLowerCase();
      if (k === 'f') { e.preventDefault(); if (!e.repeat && !this.flashCharge.holding && !this.flashCharge.keyLocked) this.startFlashCharge(); return; }
      if (k === 'w' || k === 'd' || k === 'arrowright') this.keys.w = true;
      if (k === 'a' || k === 'arrowleft') this.keys.a = true;
    });
    window.addEventListener('keyup', (e) => {
      const k = e.key.toLowerCase();
      if (k === 'f') this.stopFlashCharge();
      if (k === 'w' || k === 'd' || k === 'arrowright') this.keys.w = false;
      if (k === 'a' || k === 'arrowleft') this.keys.a = false;
    });
    window.addEventListener('click', (e) => {
      if (e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #flashChargeBtn, #branchModalOverlay, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay')) return;
      if (this.dialogue.active) this.advanceDialogue();
    });
  }

  setupHelp() {
    const btn = document.getElementById('headerBtnHelp'), ov = document.getElementById('helpModalOverlay');
    const card = document.getElementById('helpModalCard'), img = document.getElementById('helpModalImg');
    const prev = document.getElementById('helpBtnPrev'), next = document.getElementById('helpBtnNext');
    const close = document.getElementById('helpBtnClose'), ind = document.getElementById('helpPageIndicator');
    const pages = [S1 + 'stage_1/help1.png', S1 + 'stage_1/help2.png', S1 + 'stage_1/help3.png'];
    let idx = 0;
    const render = () => { if (img) img.src = pages[idx]; if (ind) ind.textContent = `${idx + 1} / ${pages.length}`; };
    this.changeHelpPage = (d) => { idx = (idx + d + pages.length) % pages.length; render(); this.audio.play('dialogueNext'); };
    if (btn) btn.addEventListener('click', (e) => { e.stopPropagation(); this.audio.init(); this.audio.play('dialogueNext'); idx = 0; render(); ov.classList.add('active'); });
    if (prev) prev.addEventListener('click', (e) => { e.stopPropagation(); this.changeHelpPage(-1); });
    if (next) next.addEventListener('click', (e) => { e.stopPropagation(); this.changeHelpPage(1); });
    if (close) close.addEventListener('click', (e) => { e.stopPropagation(); ov.classList.remove('active'); });
    if (ov) ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('active'); });
    if (card) card.addEventListener('click', (e) => e.stopPropagation());
  }

  setupMenu() {
    const ov = document.getElementById('menuModalOverlay'), close = () => ov.classList.remove('active');
    document.getElementById('headerBtnMenu').addEventListener('click', () => { this.audio.init(); ov.classList.add('active'); });
    document.getElementById('menuBtnBack').addEventListener('click', (e) => { e.stopPropagation(); close(); });
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
    document.getElementById('menuBtnReset').addEventListener('click', () => this.resetStage());
    const mh = document.getElementById('menuBtnHome'); if (mh) mh.addEventListener('click', () => { window.location.href = '../stage_1/index.html'; });
    const bind = (id, label, fn) => {
      const s = document.getElementById(id), l = document.getElementById(label);
      s.addEventListener('input', (e) => { const v = parseInt(e.target.value, 10); l.textContent = v + '%'; fn(v); });
    };
    bind('menuSliderBgm', 'menuLabelBgm', (v) => this.audio.setBgmVolume(v / 100));
    bind('menuSliderSe', 'menuLabelSe', (v) => this.audio.setSeVolume(v / 100));
    bind('menuSliderBrightness', 'menuLabelBrightness', (v) => { this.canvas.style.filter = `brightness(${v / 100})`; });
    const on = document.getElementById('menuBtnFsOn'), off = document.getElementById('menuBtnFsOff');
    const upd = () => { const fs = !!document.fullscreenElement; on.classList.toggle('active', fs); off.classList.toggle('active', !fs); };
    on.addEventListener('click', () => { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); });
    off.addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
    document.addEventListener('fullscreenchange', upd);
  }

  setupItem() {
    const ov = document.getElementById('itemModalOverlay');
    document.getElementById('headerBtnItem').addEventListener('click', () => ov.classList.add('active'));
    document.getElementById('itemBtnBack').addEventListener('click', () => ov.classList.remove('active'));
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('active'); });
  }

  // ===================== Update =====================
  update(dt) {
    this.player.glowPulse += dt * 3.8;
    for (const n of this.nerves) {
      n.pulseT = (n.pulseT + dt * n.speed) % 1;
    }

    const fc = this.flashCharge;
    if (fc.holding && !this.dialogue.active && !this.truthTriggered) {
      fc.value = Math.min(1, fc.value + dt * 0.78);
      const fill = document.getElementById('flashChargeFill'); if (fill) fill.style.width = `${fc.value * 100}%`;
      const now = performance.now();
      
      if (fc.value >= 1) this.releaseFlash(true);
    }
    if (this.honeTimer > 0) this.honeTimer = Math.max(0, this.honeTimer - dt);
    if (fc.whiteAlpha > 0) fc.whiteAlpha = Math.max(0, fc.whiteAlpha - dt * 2.2);
    if (fc.textTimer > 0) fc.textTimer = Math.max(0, fc.textTimer - dt);
    if (fc.shake > 0) fc.shake = Math.max(0, fc.shake - dt * 45);
    if (this.whiteTransitionAlpha > 0) this.whiteTransitionAlpha = Math.max(0, this.whiteTransitionAlpha - dt * 1.15);

    const blocked = !this.stageReady || this.dialogue.active || this.branchOpen || this.routeMode === 'know_all';
    if (!blocked) {
      let dir = 0;
      if (this.keys.w) dir += 1;
      if (this.keys.a) dir -= 1;
      this.player.isMoving = dir !== 0;
      if (dir) {
        this.player.x = Math.max(80, Math.min(this.stageWidth - 200, this.player.x + dir * this.player.speed));
        this.player.facing = dir;
      }
      // Step-by-step inner conflict monologues
      for (const ct of this.conflictTriggers) {
        if (!ct.fired && this.player.x >= ct.x) {
          ct.fired = true;
          this.startDialogue(ct.lines);
          break;
        }
      }
      if (this.routeMode === 'return_entrance' && this.player.x <= 240) {
        this.routeMode = 'know_all'; // lock movement while transitioning to Route A
        this.blackoutAlpha = 1.0;
        setTimeout(() => { window.location.href = '../stage_10/index.html?route=A'; }, 750);
      } else if (!this.dialogue.active && !this.routeMode && Math.abs(this.player.x - this.coreX) < 120) {
        this.triggerTruthSequence();
      }
    } else {
      this.player.isMoving = false;
    }

    if (this.player.isMoving) {
      this.anim.timer += dt;
      if (this.anim.timer >= 1 / this.anim.fps) {
        this.anim.timer -= 1 / this.anim.fps;
        this.anim.frame = (this.anim.frame + 1) % 8;
        if (this.anim.frame === 1 || this.anim.frame === 5) this.audio.playStep();
      }
    } else if (this.player.wasMoving) { this.anim.frame = 0; this.anim.timer = 0; }
    this.player.wasMoving = this.player.isMoving;

    const s = this.charScale, fb = this.frameBounds[this.anim.frame];
    this.player.bulbWorldX = this.player.x + (fb.ringX + this.bulbOffsetX - 480) * s * this.player.facing;
    this.player.bulbWorldY = this.floorY - (1250 - (fb.ringY + this.bulbOffsetY)) * s;

    const targetCam = Math.max(0, Math.min(this.stageWidth - this.width, this.player.x - 960));
    this.cameraX += (targetCam - this.cameraX) * 0.12;
  }

  // ===================== Draw =====================
  drawImgByHeight(img, x, bottomY, targetH) {
    if (!img || !img.complete || img.naturalWidth <= 0) return;
    const w = targetH * (img.naturalWidth / img.naturalHeight);
    this.ctx.drawImage(img, x - this.cameraX, bottomY - targetH, w, targetH);
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const sx = this.flashCharge.shake > 0 ? (Math.random() - 0.5) * this.flashCharge.shake : 0;
    const sy = this.flashCharge.shake > 0 ? (Math.random() - 0.5) * this.flashCharge.shake : 0;
    ctx.save();
    ctx.translate(sx, sy);

    const ceilY = 148, floorTopY = this.floorY - 22;

    // 1. Deep Cosmic Neural Background
    const bg = ctx.createRadialGradient(this.coreX - this.cameraX, this.coreY, 60, this.coreX - this.cameraX, this.coreY, 1200);
    bg.addColorStop(0, '#1e3a5f');
    bg.addColorStop(0.5, '#0f172a');
    bg.addColorStop(1, '#060a14');
    ctx.fillStyle = bg;
    ctx.fillRect(0, this.stageOffsetY, this.width, this.floorY - this.stageOffsetY);

    // Dense branching neural pathways + synapse nodes + electrical impulses flowing into the core
    const cxCore = this.coreX - this.cameraX;
    for (const n of this.nerves) {
      const x1 = n.x1 - this.cameraX, cx = n.cx - this.cameraX, bx = n.branchX - this.cameraX;
      ctx.save();
      ctx.strokeStyle = n.color === '#e2c340' ? 'rgba(226, 195, 64, 0.26)' : 'rgba(125, 211, 252, 0.26)';
      ctx.lineWidth = n.width;
      ctx.beginPath();
      ctx.moveTo(x1, n.y1);
      ctx.quadraticCurveTo(cx, n.cy, cxCore, this.coreY);
      ctx.stroke();

      // Secondary dendrite branch + glowing synapse node
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x1, n.y1);
      ctx.lineTo(bx, n.branchY);
      ctx.stroke();
      ctx.fillStyle = n.color;
      ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.arc(x1, n.y1, 4, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1.0;

      // Traveling electrical pulse dot along quadratic Bezier
      const t = n.pulseT, mt = 1 - t;
      const px = mt * mt * x1 + 2 * mt * t * cx + t * t * cxCore;
      const py = mt * mt * n.y1 + 2 * mt * t * n.cy + t * t * this.coreY;
      ctx.fillStyle = n.color;
      ctx.shadowColor = n.color;
      ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Pulsing Central Core (where truth & ending choice happen!)
    const corePulse = 1 + 0.08 * Math.sin(performance.now() * 0.004);
    ctx.save();
    const cg = ctx.createRadialGradient(cxCore, this.coreY, 18, cxCore, this.coreY, 210 * corePulse);
    cg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
    cg.addColorStop(0.35, 'rgba(254, 240, 138, 0.72)');
    cg.addColorStop(0.7, 'rgba(56, 189, 248, 0.28)');
    cg.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.arc(cxCore, this.coreY, 210 * corePulse, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    this.drawImgByHeight(this.assets.doorEntrance, 80, floorTopY + 14, 583);

    // 2. Floor Layer
    const fl = this.assets.floor;
    if (fl && fl.complete && fl.naturalWidth > 0) ctx.drawImage(fl, -this.cameraX, floorTopY, this.stageWidth + 200, 220);
    else { ctx.fillStyle = '#141923'; ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY); }

    // 3. Player & FLASH Overlay
    this.drawPlayer();
    this.drawFlashOverlay();

    // Blackout background for "すべてを知る" monologue & Route A transition
    if (this.blackoutAlpha > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(0, 0, 0, ${this.blackoutAlpha})`;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }
    if (this.whiteTransitionAlpha > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 255, 255, ${this.whiteTransitionAlpha})`;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    ctx.restore();
  }

  drawPlayer() {
    const baseImg = this.walkSprites[this.anim.frame];
    if (!baseImg || !baseImg.complete || !baseImg.naturalWidth) return;
    const hasHone = this.honeTimer > 0 && this.honeImg && this.honeImg.complete && this.honeImg.naturalWidth > 0;
    const honeAlpha = hasHone ? Math.min(1, this.honeTimer / 0.25) : 0;
    const s = this.charScale, h = baseImg.naturalHeight * s, w = baseImg.naturalWidth * s;
    const jitterX = (hasHone && this.honeTimer > 0.35) ? (Math.random() - 0.5) * 10 : 0;
    const jitterY = (hasHone && this.honeTimer > 0.35) ? (Math.random() - 0.5) * 6 : 0;
    const sx = this.player.x - this.cameraX + jitterX;
    this.ctx.save();
    this.ctx.translate(sx, this.floorY + jitterY);
    if (this.player.facing === -1) this.ctx.scale(-1, 1);
    if (honeAlpha < 1) {
      this.ctx.drawImage(baseImg, -w / 2, -h + 4, w, h);
    }
    if (hasHone && honeAlpha > 0) {
      const hW = h * (this.honeImg.naturalWidth / this.honeImg.naturalHeight);
      this.ctx.globalAlpha = honeAlpha;
      this.ctx.drawImage(this.honeImg, -hW / 2, -h + 4, hW, h);
      this.ctx.globalAlpha = 1;
    }
    this.ctx.restore();
  }

  drawFlashOverlay() {
    const fc = this.flashCharge, ctx = this.ctx;
    if (fc.whiteAlpha > 0.01) { ctx.save(); ctx.fillStyle = `rgba(255,255,255,${fc.whiteAlpha})`; ctx.fillRect(0, 0, this.width, this.height); ctx.restore(); }
    const img = this.assets.flashText;
    if (fc.textTimer > 0 && img && img.complete && img.naturalWidth > 0) {
      const elapsed = 1.1 - fc.textTimer;
      let popScale = 1.0;
      if (elapsed < 0.14) popScale = 0.35 + (elapsed / 0.14) * 0.72;
      else if (elapsed < 0.24) popScale = 1.07 - ((elapsed - 0.14) / 0.10) * 0.07;
      const fade = Math.min(1, fc.textTimer / 0.32);
      const drawW = 540, drawH = drawW * (img.naturalHeight / img.naturalWidth);
      const hx = this.player.bulbWorldX - this.cameraX;
      const textX = Math.max(drawW / 2 + 24, Math.min(this.width - drawW / 2 - 24, hx + 185));
      const textY = Math.max(160 + drawH / 2, this.floorY - 565);
      ctx.save(); ctx.globalAlpha = fade; ctx.translate(textX, textY); ctx.scale(popScale, popScale);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH); ctx.restore();
    }
  }

  loop(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.update(dt);
    this.draw();
    requestAnimationFrame((t) => this.loop(t));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.stage9Game = new Stage9Game();
});
