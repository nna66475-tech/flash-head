try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 8 [投影アーカイブ区画: 4つのホログラム情景・ストーリー重視ステージ]
const S1 = '../stage_1/';
const PARTS = '../parts/';

class AudioController {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmVolume = 0.24;
    this.seVolume = 0.5;
    this.bgm = null;
    this.se = {
      title: new Audio('../SE/決定ボタンを押す14.mp3'),
      shutter: new Audio(S1 + 'SE/カーソル移動5.mp3'),
      cameraShutter: new Audio('../SE/カメラのシャッター3.mp3'),
      chime: new Audio(S1 + 'SE/Angel08-1(Chime-High-Long).mp3'),
      dialogueNext: new Audio(S1 + 'SE/決定ボタンを押す2.mp3'),
      messageShow: new Audio(S1 + 'SE/メッセージ表示音1.mp3'),
      flashCharge: new Audio('../SE/nc94573_『キュイーン!!』(エネルギーが溜まっていく).mp3')
    };
    this.setSeVolume(this.seVolume);
  }
  init() {
    if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  setBgmVolume(v) { this.bgmVolume = Math.max(0, Math.min(1, v)); if (this.bgm) this.bgm.volume = this.bgmVolume; }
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
  playHoloChime() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [440, 554.37, 659.25, 880].forEach((f, i) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = 'sine'; const st = now + i * 0.07;
        osc.frequency.setValueAtTime(f, st);
        gain.gain.setValueAtTime(0.001, st); gain.gain.linearRampToValueAtTime(0.13 * this.seVolume, st + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, st + 0.55);
        osc.connect(gain); gain.connect(this.ctx.destination); osc.start(st); osc.stop(st + 0.58);
      });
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
  playNoiseBurst() {
    if (!this.enabled || !this.ctx) return;
    try {
      const len = Math.floor(this.ctx.sampleRate * 0.45);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const gain = this.ctx.createGain();
      gain.gain.value = 0.22 * this.seVolume;
      src.connect(gain); gain.connect(this.ctx.destination);
      src.start();
    } catch (e) {}
  }
  playClearFanfare() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = 'triangle'; const st = now + idx * 0.085;
        osc.frequency.setValueAtTime(freq, st);
        gain.gain.setValueAtTime(0.001, st); gain.gain.linearRampToValueAtTime(0.2 * this.seVolume, st + 0.02); gain.gain.exponentialRampToValueAtTime(0.001, st + 0.42);
        osc.connect(gain); gain.connect(this.ctx.destination); osc.start(st); osc.stop(st + 0.45);
      });
    } catch (e) {}
  }
}

class Stage8Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.width = 1920;
    this.height = 1080;
    this.audio = new AudioController();

    this.assets = {
      floor: this.loadImage(PARTS + 'floor.png'),
      doorEntrance: this.loadImage(PARTS + 'door_entrance.png'),
      exit1: this.loadImage(PARTS + 'exit1.png'),
      exit2: this.loadImage(PARTS + 'exit2.png'),
      ceilingLightOn: this.loadImage(PARTS + 'ceiling_light_on.png'),
      kiken: this.loadImage(S1 + 'stage_1/kiken.png'),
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

    this.stageWidth = 5800;
    this.stageOffsetY = 70;
    this.floorY = 965;
    this.charScale = 0.38;
    this.exitScale = 0.82;

    this.keys = { w: false, a: false };
    this.dialogue = { active: false, queue: [], index: -1, onComplete: null, isTyping: false, typingTimer: null, jpSpans: [], enSpans: [] };

    this.initState();
    this.setupInputs();
    this.setupFlashChargeUI();
    this.setupMenu();
    this.setupHelp();
    this.setupItem();
    this.setupClear();
    this.updateGoalHud();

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

    // Floating memory light motes
    this.motes = Array.from({ length: 48 }, () => ({
      x: Math.random() * this.stageWidth,
      y: 200 + Math.random() * 700,
      r: 2 + Math.random() * 4,
      vy: -8 - Math.random() * 14,
      phase: Math.random() * Math.PI * 2
    }));

    // Countless faint, unreadable drifting photos in the background
    this.bgPhotos = Array.from({ length: 58 }, () => ({
      x: Math.random() * this.stageWidth,
      y: 190 + Math.random() * 680,
      w: 58 + Math.random() * 54,
      h: 70 + Math.random() * 64,
      rot: (Math.random() - 0.5) * 0.55,
      vy: -3 - Math.random() * 6,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.06 + Math.random() * 0.09
    }));

    // 4 Memory Projectors (photo2 -> photo4 -> photo3 -> photo6/photo5 + noise)
    this.holograms = [
      {
        id: 'holo1', x: 1120, y: 540, radius: 220, completed: false,
        title: '記憶Ⅰ', scene: 'lab',
        lines: [
          { speaker: '記憶', text: '「おじいちゃ～ん！」', en: '', tachie: 'komari', box: 'info', photo: 'photo2.png' },
          { speaker: '記憶', text: '「ほら撮るぞ～～」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「まって～！」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「こら、ルーシーも入りなさい」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「私はいいよ、子供たちと撮って」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「いいんだワシは娘とも孫とも撮りたいんじゃ」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「も～、頑固だなぁ...、はいはい」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '非常に仲睦まじい様子がうかがえる', en: '', tachie: 'komari', box: 'info' },
          { speaker: 'フラッシュ', text: '「この男。ワシとよく似ている...」', en: '', tachie: 'komari', box: 'info' }
        ]
      },
      {
        id: 'holo2', x: 2260, y: 540, radius: 220, completed: false,
        title: '記憶Ⅱ', scene: 'family',
        lines: [
          { speaker: '記憶', text: '「おじいちゃ～ん！」', en: '', tachie: 'komari', box: 'info', photo: 'photo4.png' },
          { speaker: '記憶', text: '「なんだい」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「このはっぱ、おじいちゃんに似合うよ～かわいいねぇ～」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「そうかそうか、かわいいかぁ～...」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「これは、なんだったか...、いちょう、ぎんなん...」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「も～もみじだよ！おじいちゃんのくせにわかんないの～」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「最近ものわすれがひどくてなぁ、そのもみじはレイのほうがよくにあっとるぞ」', en: '', tachie: 'komari', box: 'info' },
          { speaker: '記憶', text: '「えへへ、そうかな～♪」', en: '', tachie: 'komari', box: 'info' }
        ]
      },
      {
        id: 'holo3', x: 3400, y: 540, radius: 220, completed: false,
        title: '記憶Ⅲ', scene: 'fading',
        lines: [
          { speaker: '記憶', text: '「メリークリスマース！」', en: '', tachie: 'kanasi', box: 'info', photo: 'photo3.png' },
          { speaker: '記憶', text: '「くりすます？今日はまだ1日じゃなかったかい」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「やだあ、父さん。今日は25日だって昨日も言ったじゃない」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「そうかぁ、すまんすまん。エリオ」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「やだ、エリオじゃなくってルーシーよ。あなたの娘の、ルーシー」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「また間違えてしまったか。......すまん」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「あやまらないで。...いいのよ、アタシ父さんが元気でいてくれるだけでいいの」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「...すまん」', en: '', tachie: 'kanasi', box: 'info' }
        ]
      },
      {
        id: 'holo4', x: 4540, y: 540, radius: 220, completed: false,
        title: '記憶Ⅳ', scene: 'collapse',
        lines: [
          { speaker: '記憶', text: '「入院！？なんで！？いやだよぉ！」', en: '', tachie: 'kanasi', box: 'info', photo: 'photo6.png' },
          { speaker: '記憶', text: '「しょうがないのよ。おじいちゃんは病気なの」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「なおるの？なおるよね、母さん」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「......わからない、私も....わからないわ......」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「るー...しぃ......、え、り...お......、......れい...」', en: '', tachie: 'kanasi', box: 'info', photo: 'photo5.png' },
          { speaker: '記憶', text: '「忘れるな、わすれるな。」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「これだけは忘れちゃいかん」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: '記憶', text: '「ワシの大事な、宝物たち」', en: '', tachie: 'kanasi', box: 'info' },
          { speaker: 'フラッシュ', text: '「なんじゃ、この老いぼれジジイは」', en: '', tachie: 'aseri', photo: null, noise: true },
          { speaker: 'フラッシュ', text: '「なんなんじゃ、いったい......」', en: '', tachie: 'aseri' },
          { speaker: 'フラッシュ', text: '「ワシであるはずがない！」', en: '', tachie: 'ikari2' },
          { speaker: 'フラッシュ', text: '「だって、ワシは」', en: '', tachie: 'aseri' },
          { speaker: 'フラッシュ', text: '「ワシは超天才マッドサイエンティストなのだ」', en: '', tachie: 'ikari2' },
          { speaker: 'フラッシュ', text: '「この実験所だってワシが建てたんじゃ」', en: '', tachie: 'ikari1' },
          { speaker: 'フラッシュ', text: '「こんな、こんなの......」', en: '', tachie: 'kanasi' },
          { speaker: 'フラッシュ', text: '「......こんなのは...」', en: '', tachie: 'kanasi' }
        ]
      }
    ];

    this.exit = { x: 5220, width: 488 * this.exitScale, height: 805 * this.exitScale, shutterProgress: 0, wasNear: false };
    this.isStageClear = false;
    this.stageReady = false;
    this.activeInspectTarget = null;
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
          { text: '……<ruby>静<rt>しず</rt></ruby>かだ。さっきまでの<ruby>恐怖<rt>きょうふ</rt></ruby>が<ruby>嘘<rt>うそ</rt></ruby>のように、<ruby>光<rt>ひかり</rt></ruby>の<ruby>粒<rt>つぶ</rt></ruby>が<ruby>漂<rt>ただよ</rt></ruby>っている……', en: '...It is so quiet. Motes of light are drifting as if that terror never happened...', tachie: 'komari' },
          { text: '<ruby>空間<rt>くうかん</rt></ruby>に<ruby>浮<rt>う</rt></ruby>かぶホログラムを<ruby>調<rt>しら</rt></ruby>べながら、<ruby>奥<rt>おく</rt></ruby>へ<ruby>進<rt>すす</rt></ruby>んでみよう。', en: 'Let us inspect the floating holograms as we walk forward.', tachie: 'tujou' }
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

  allHologramsViewed() { return this.holograms.every((h) => h.completed); }

  updateGoalHud() {
    const el = document.getElementById('stageGoalText');
    if (!el) return;
    const done = this.holograms.filter((h) => h.completed).length;
    if (done >= this.holograms.length) {
      el.textContent = 'すべての情景を見届けた！右端の出口から最深部へ進め';
    } else {
      el.textContent = `投影機の前で FLASH! (F長押し) を撃って記憶の写真を現像しよう（${done} / ${this.holograms.length}）`;
    }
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
    if (!this.stageReady || this.dialogue.active || this.isStageClear) return;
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
    // Develop memory photo with FLASH! when standing in front of a projector
    if (this.activeInspectTarget && !this.dialogue.active && !this.isStageClear) {
      const h = this.activeInspectTarget;
      h.completed = true;
      this.updateGoalHud();
      setTimeout(() => {
        if (!this.dialogue.active) this.startDialogue(h.lines);
      }, 260);
    }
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
      const photoOv = document.getElementById('memoryPhotoOverlay');
      const photoImg = document.getElementById('memoryPhotoImg');
      if (item.photo !== undefined && photoOv && photoImg) {
        if (item.photo) {
          photoImg.src = PARTS + item.photo;
          photoOv.classList.add('active');
        } else {
          photoOv.classList.remove('active');
        }
      }
      if (item.noise) {
        const noiseOv = document.getElementById('screenNoiseOverlay');
        this.flashCharge.shake = 18;
        this.audio.playNoiseBurst();
        if (noiseOv) {
          noiseOv.classList.add('active');
          setTimeout(() => noiseOv.classList.remove('active'), 750);
        }
      }
      const box = document.getElementById('dialogueBox'), bgImg = box ? box.querySelector('.dialogue-bg-img') : null;
      const useInfoBox = item.box === 'info';
      if (box) box.classList.toggle('is-info-box', useInfoBox);
      if (bgImg) bgImg.src = useInfoBox ? (S1 + 'stage_1/message_box_2.png') : (S1 + 'stage_1/message_box.png');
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
      }, 36);
    } else {
      this.stopTypewriter(); this.dialogue.active = false;
      document.getElementById('dialogueContainer').classList.add('hidden');
      const photoOv = document.getElementById('memoryPhotoOverlay');
      if (photoOv) photoOv.classList.remove('active');
      const noiseOv = document.getElementById('screenNoiseOverlay');
      if (noiseOv) noiseOv.classList.remove('active');
      if (this.dialogue.onComplete) this.dialogue.onComplete();
    }
  }

  triggerInspect() {
    if (!this.activeInspectTarget || this.dialogue.active || this.isStageClear) return;
    const h = this.activeInspectTarget;
    this.audio.init();
    this.audio.play('cameraShutter');
    h.completed = true;
    this.updateGoalHud();
    this.startDialogue(h.lines);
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
      if (!this.stageReady || this.isStageClear) return;
      this.audio.init();
      const k = e.key.toLowerCase();
      if (k === 'f') { e.preventDefault(); if (!e.repeat && !this.flashCharge.holding && !this.flashCharge.keyLocked) this.startFlashCharge(); return; }
      if (this.activeInspectTarget && (e.code === 'Space' || e.code === 'Enter' || k === 'e')) { e.preventDefault(); this.triggerInspect(); return; }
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
      if (e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #flashChargeBtn, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay')) return;
      if (this.dialogue.active) this.advanceDialogue();
    });
    const isOverInspect = (clientX, clientY) => {
      if (!this.activeInspectTarget || this.dialogue.active || this.isStageClear) return false;
      const rect = this.canvas.getBoundingClientRect();
      const cx = (clientX - rect.left) * (this.width / rect.width), cy = (clientY - rect.top) * (this.height / rect.height);
      const tx = this.activeInspectTarget.x - this.cameraX, ty = this.activeInspectTarget.y;
      return Math.abs(cx - tx) < 180 && cy >= 220 && cy <= this.floorY;
    };
    window.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #flashChargeBtn, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay')) return;
      if (isOverInspect(e.clientX, e.clientY)) { e.stopPropagation(); this.triggerInspect(); }
    }, true);
    this.canvas.addEventListener('pointermove', (e) => { this.canvas.style.cursor = isOverInspect(e.clientX, e.clientY) ? 'pointer' : 'default'; });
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

  setupClear() {
    document.getElementById('clearBtnNext').addEventListener('click', () => { window.location.href = '../stage_9/index.html'; });
    document.getElementById('clearBtnReset').addEventListener('click', () => this.resetStage());
  }

  // ===================== Update =====================
  update(dt) {
    this.player.glowPulse += dt * 3.5;

    for (const m of this.motes) {
      m.y += m.vy * dt;
      m.phase += dt * 1.6;
      if (m.y < 160) { m.y = 920; m.x = Math.random() * this.stageWidth; }
    }

    const fc = this.flashCharge;
    if (fc.holding && !this.dialogue.active && !this.isStageClear) {
      fc.value = Math.min(1, fc.value + dt * 0.78);
      const fill = document.getElementById('flashChargeFill'); if (fill) fill.style.width = `${fc.value * 100}%`;
      const now = performance.now();
      
      if (fc.value >= 1) this.releaseFlash(true);
    }
    if (this.honeTimer > 0) this.honeTimer = Math.max(0, this.honeTimer - dt);
    if (fc.whiteAlpha > 0) fc.whiteAlpha = Math.max(0, fc.whiteAlpha - dt * 2.2);
    if (fc.textTimer > 0) fc.textTimer = Math.max(0, fc.textTimer - dt);
    if (fc.shake > 0) fc.shake = Math.max(0, fc.shake - dt * 45);

    const blocked = !this.stageReady || this.isStageClear || this.dialogue.active;
    if (!blocked) {
      let dir = 0;
      if (this.keys.w) dir += 1;
      if (this.keys.a) dir -= 1;
      this.player.isMoving = dir !== 0;
      if (dir) {
        this.player.x = Math.max(80, Math.min(this.stageWidth - 100, this.player.x + dir * this.player.speed));
        this.player.facing = dir;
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

    const exitCX = this.exit.x + this.exit.width / 2;
    const isNearExit = this.allHologramsViewed() && Math.abs(this.player.x - exitCX) < 480;
    if (isNearExit !== this.exit.wasNear) { if (isNearExit) this.audio.play('shutter'); this.exit.wasNear = isNearExit; }
    const targetOpen = isNearExit ? 0.9 : 0.0;
    if (this.exit.shutterProgress < targetOpen) this.exit.shutterProgress = Math.min(targetOpen, this.exit.shutterProgress + dt * 1.5);
    else if (this.exit.shutterProgress > targetOpen) this.exit.shutterProgress = Math.max(targetOpen, this.exit.shutterProgress - dt * 1.8);

    if (this.exit.shutterProgress > 0.6 && this.player.x >= exitCX - 30 && !this.isStageClear) {
      this.isStageClear = true; try { const prev = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0; if (8 > prev) localStorage.setItem('flashHeadClearedStage', '8'); } catch (e) {}
      this.audio.playClearFanfare();
      document.getElementById('stageClearOverlay').classList.add('active');
    }

    if (blocked) { this.activeInspectTarget = null; }
    else {
      let closest = null, minD = Infinity;
      for (const h of this.holograms) {
        const d = Math.abs(this.player.x - h.x);
        if (d <= h.radius && d < minD) { minD = d; closest = h; }
      }
      this.activeInspectTarget = closest;
    }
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

    // 1. Dreamlike Deep-Blue Memory Gallery Wall
    const bg = ctx.createLinearGradient(0, ceilY, 0, floorTopY);
    bg.addColorStop(0, '#122238');
    bg.addColorStop(1, '#1e3a5f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, this.stageOffsetY, this.width, this.floorY - this.stageOffsetY);

    // Countless faint, unreadable drifting photos in the background
    ctx.save();
    const nowT = performance.now() * 0.001;
    for (const p of this.bgPhotos) {
      const px = p.x - this.cameraX * 0.65;
      if (px < -140 || px > this.width + 140) continue;
      const py = 190 + ((p.y + nowT * p.vy - 190) % 690 + 690) % 690;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(px, py);
      ctx.rotate(p.rot + Math.sin(nowT * 0.6 + p.phase) * 0.05);
      // Polaroid silhouette (unreadable dark inner frame)
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-p.w / 2 + 5, -p.h / 2 + 5, p.w - 10, p.h - 18);
      ctx.restore();
    }
    ctx.restore();

    // Floating light motes
    ctx.save();
    for (const m of this.motes) {
      const mx = m.x - this.cameraX;
      if (mx < -20 || mx > this.width + 20) continue;
      ctx.fillStyle = `rgba(186, 230, 253, ${0.25 + 0.35 * Math.sin(m.phase)})`;
      ctx.beginPath(); ctx.arc(mx, m.y, m.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    [700, 2100, 3500, 4700].forEach((lx) => this.drawImgByHeight(this.assets.ceilingLightOn, lx, ceilY + 48, 48));
    this.drawImgByHeight(this.assets.doorEntrance, 80, floorTopY + 14, 583);

    // 4 Holographic Memory Projectors (under floor base + glowing hologram above!)
    for (const h of this.holograms) this.drawHologram(h, floorTopY);

    this.drawExit();

    // 2. Floor Layer
    const fl = this.assets.floor;
    if (fl && fl.complete && fl.naturalWidth > 0) ctx.drawImage(fl, -this.cameraX, floorTopY, this.stageWidth + 200, 220);
    else { ctx.fillStyle = '#141923'; ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY); }

    // 3. Player & Prompts
    this.drawPlayer();
    this.drawInspectPrompt();
    this.drawFlashOverlay();

    ctx.restore();
  }

  drawHologram(h, floorTopY) {
    const ctx = this.ctx, sx = h.x - this.cameraX;
    if (sx < -320 || sx > this.width + 320) return;
    const t = performance.now() * 0.003;
    const bob = Math.sin(t + h.x * 0.01) * 8;
    const active = h.completed || h === this.activeInspectTarget;

    ctx.save();
    // Projector pedestal on floorTopY
    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
    ctx.fillRect(sx - 90, floorTopY - 26, 180, 28);
    ctx.strokeRect(sx - 90, floorTopY - 26, 180, 28);

    // Projection light cone
    const cone = ctx.createLinearGradient(sx, floorTopY - 26, sx, 280);
    cone.addColorStop(0, active ? 'rgba(56, 189, 248, 0.36)' : 'rgba(56, 189, 248, 0.16)');
    cone.addColorStop(1, 'rgba(56, 189, 248, 0.02)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(sx - 64, floorTopY - 26);
    ctx.lineTo(sx + 64, floorTopY - 26);
    ctx.lineTo(sx + 180, 290 + bob);
    ctx.lineTo(sx - 180, 290 + bob);
    ctx.closePath(); ctx.fill();

    // Hologram floating frame
    const fw = 320, fh = 220, fx = sx - fw / 2, fy = 310 + bob;
    ctx.fillStyle = 'rgba(14, 116, 144, 0.34)';
    ctx.strokeStyle = h.completed ? '#fde047' : '#7dd3fc';
    ctx.lineWidth = 4;
    ctx.fillRect(fx, fy, fw, fh);
    ctx.strokeRect(fx, fy, fw, fh);

    // Subtle hologram scanlines
    ctx.fillStyle = 'rgba(224, 242, 254, 0.08)';
    for (let sy = fy + 6; sy < fy + fh; sy += 10) ctx.fillRect(fx, sy, fw, 3);

    // Symbolic scene illustration inside hologram
    ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 4;
    const cx = sx, cy = fy + 100;
    if (h.scene === 'lab') {
      // Glowing lightbulb
      ctx.beginPath(); ctx.arc(cx, cy - 12, 34, 0, Math.PI * 2); ctx.stroke();
      ctx.fillRect(cx - 14, cy + 22, 28, 16);
    } else if (h.scene === 'family') {
      // 3 smiling silhouettes (Lucy, Elio, Ray) + Grandpa
      [-70, -24, 24, 70].forEach((ox, i) => {
        ctx.beginPath(); ctx.arc(cx + ox, cy - (i === 1 ? 16 : 4), i === 1 ? 22 : 16, 0, Math.PI * 2); ctx.stroke();
      });
    } else if (h.scene === 'fading') {
      // Fading clock & floating papers
      ctx.beginPath(); ctx.arc(cx, cy - 6, 38, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx, cy - 28); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx + 20, cy + 2); ctx.stroke();
    } else {
      // Red/blue siren pulse
      ctx.fillStyle = 'rgba(248, 113, 113, 0.75)';
      ctx.beginPath(); ctx.arc(cx - 32, cy - 6, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(96, 165, 250, 0.75)';
      ctx.beginPath(); ctx.arc(cx + 32, cy - 6, 26, 0, Math.PI * 2); ctx.fill();
    }

    // Hologram title label
    ctx.font = '900 20px "Hiragino Kaku Gothic ProN", sans-serif';
    ctx.fillStyle = h.completed ? '#fef08a' : '#e0f2fe';
    ctx.textAlign = 'center';
    ctx.fillText(h.title, sx, fy + fh - 16);
    ctx.restore();
  }

  drawExit() {
    const ctx = this.ctx, ex = this.exit, x = ex.x - this.cameraX, y = this.floorY - ex.height;
    const openProg = Math.max(0, Math.min(1, ex.shutterProgress));
    if (openProg > 0.02) {
      const openH = ex.height * openProg, openTop = y + (ex.height - openH);
      ctx.save();
      const grad = ctx.createLinearGradient(x, openTop, x, this.floorY);
      grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(1, 'rgba(254,240,138,0.92)');
      ctx.fillStyle = grad; ctx.fillRect(x + 2, openTop, ex.width - 4, this.floorY - openTop);
      ctx.restore();
    }
    if (this.assets.exit1.complete && this.assets.exit1.naturalWidth) ctx.drawImage(this.assets.exit1, x, y, ex.width, ex.height);
    if (this.assets.exit2.complete && this.assets.exit2.naturalWidth) {
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, ex.width, ex.height); ctx.clip();
      ctx.drawImage(this.assets.exit2, x, y - ex.height * ex.shutterProgress, ex.width, ex.height); ctx.restore();
    }
    if (openProg > 0.05) {
      ctx.save();
      const openH = ex.height * openProg, doorTop = this.floorY - openH, rayLeft = x - 120 - openH * 0.48;
      const grad = ctx.createLinearGradient(x + ex.width * 0.15, doorTop, rayLeft, this.floorY);
      grad.addColorStop(0, `rgba(255,255,255,${0.55 * openProg})`); grad.addColorStop(1, 'rgba(254,240,138,0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.moveTo(x, doorTop); ctx.lineTo(x + ex.width, doorTop); ctx.lineTo(x + ex.width, this.floorY); ctx.lineTo(rayLeft, this.floorY); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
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

  drawInspectPrompt() {
    if (!this.activeInspectTarget || this.dialogue.active || this.isStageClear) return;
    const pt = this.activeInspectTarget, isChecked = !!pt.completed;
    const screenX = pt.x - this.cameraX, anchorY = 290;
    const text = isChecked ? 'VIEWED' : 'CHECK', fill = isChecked ? '#7dd3fc' : '#e2c340', tCol = '#111827';
    const boxW = 144, boxH = 44, pH = 10, r = 10;
    const bob = Math.sin(performance.now() * 0.006) * 4, boxX = screenX - boxW/2, boxY = anchorY - boxH - pH + bob;
    const ctx = this.ctx;
    ctx.save();
    const tr = (ox, oy) => {
      const x = boxX+ox, y = boxY+oy; ctx.beginPath();
      ctx.moveTo(x+r,y); ctx.lineTo(x+boxW-r,y); ctx.quadraticCurveTo(x+boxW,y,x+boxW,y+r);
      ctx.lineTo(x+boxW,y+boxH-r); ctx.quadraticCurveTo(x+boxW,y+boxH,x+boxW-r,y+boxH);
      ctx.lineTo(screenX+ox+9,y+boxH); ctx.lineTo(screenX+ox,y+boxH+pH); ctx.lineTo(screenX+ox-9,y+boxH);
      ctx.lineTo(x+r,y+boxH); ctx.quadraticCurveTo(x,y+boxH,x,y+boxH-r);
      ctx.lineTo(x,y+r); ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath();
    };
    tr(4,4); ctx.fillStyle = '#111827'; ctx.fill();
    tr(0,0); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#111827'; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.font = '900 24px "Impact", "Arial Black", sans-serif'; ctx.fillStyle = tCol; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, screenX, boxY + boxH/2 + 1);
    ctx.restore();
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
  window.stage8Game = new Stage8Game();
});
