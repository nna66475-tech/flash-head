try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 5 [中央連絡通路: 移動シャトル足場での東西横断 & 物忘れの日記]
// Built exclusively by composing user-created assets from ../parts/ + shared UI from ../stage_1/
const S1 = '../stage_1/';
const PARTS = '../parts/';

class AudioController {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.bgmVolume = 0.28;
    this.seVolume = 0.5;

    this.bgm = new Audio(S1 + 'FLUSH HEAD.wav');
    this.bgm.loop = true;
    this.bgm.volume = this.bgmVolume;

    this.se = {
      title: new Audio('../SE/決定ボタンを押す14.mp3'),
      shutter: new Audio(S1 + 'SE/カーソル移動5.mp3'),
      spark: new Audio(S1 + 'SE/電気バチバチ.mp3'),
      chime: new Audio(S1 + 'SE/Angel08-1(Chime-High-Long).mp3'),
      dialogueNext: new Audio(S1 + 'SE/決定ボタンを押す2.mp3'),
      messageShow: new Audio(S1 + 'SE/メッセージ表示音1.mp3'),
      flashCharge: new Audio('../SE/nc94573_『キュイーン!!』(エネルギーが溜まっていく).mp3'),
      cameraShutter: new Audio('../SE/カメラのシャッター3.mp3')
    };
    this.setSeVolume(this.seVolume);
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    if (this.bgm.paused && this.enabled) this.bgm.play().catch(() => {});
  }

  setBgmVolume(v) { this.bgmVolume = Math.max(0, Math.min(1, v)); this.bgm.volume = this.bgmVolume; }
  setSeVolume(v) {
    this.seVolume = Math.max(0, Math.min(1, v));
    Object.values(this.se).forEach((a) => { a.volume = this.seVolume; });
  }

  play(name) {
    const a = this.se[name];
    if (!a || !this.enabled) return;
    try {
      a.volume = name === 'messageShow' ? this.seVolume * 0.65 : this.seVolume;
      a.currentTime = 0;
      a.play().catch(() => {});
    } catch (e) {}
  }

  stop(name) {
    const a = this.se[name];
    if (a) { try { a.pause(); a.currentTime = 0; } catch (e) {} }
  }

  playStep() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(75, now);
      osc.frequency.exponentialRampToValueAtTime(25, now + 0.08);
      gain.gain.setValueAtTime(0.06 * this.seVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.09);
    } catch (e) {}
  }

  playChargeTick(progress = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const freq = 230 + progress * 540;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + 0.08);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11 * this.seVolume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.1);
    } catch (e) {}
  }

  playFlashBurst() {
    this.play('cameraShutter');
  }

  playSwapSE() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16 * this.seVolume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.19);
    } catch (e) {}
  }

  playCrankSE(progress = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const bf = 190 + progress * 220;
      osc.frequency.setValueAtTime(bf, now);
      osc.frequency.exponentialRampToValueAtTime(bf * 0.65, now + 0.06);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14 * this.seVolume, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.07);
    } catch (e) {}
  }

  playClearFanfare() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        const st = now + idx * 0.085;
        osc.frequency.setValueAtTime(freq, st);
        gain.gain.setValueAtTime(0.001, st);
        gain.gain.linearRampToValueAtTime(0.2 * this.seVolume, st + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, st + 0.42);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(st); osc.stop(st + 0.45);
      });
    } catch (e) {}
  }
}

class Stage5Game {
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
      breakerBox: this.loadImage(PARTS + 'breaker_box.png'),
      ceilingLightOff: this.loadImage(PARTS + 'ceiling_light_off.png'),
      ceilingLightOn: this.loadImage(PARTS + 'ceiling_light_on.png'),
      uvMachine: this.loadImage(PARTS + 'uv_machine.png'),
      distiller: this.loadImage(PARTS + 'Distiller.png'),
      machine2: this.loadImage(PARTS + 'machine2.png'),
      generatorCore: this.loadImage(PARTS + 'generator_core.png'),
      machineServer: this.loadImage(PARTS + 'machine_server_front.png'),
      tankBroken: this.loadImage(PARTS + 'tank_monster_broken.png'),
      melt1: this.loadImage(PARTS + 'melt1.png'),
      melt2: this.loadImage(PARTS + 'melt2.png'),
      cameraSec: this.loadImage(PARTS + 'camera_security.png'),
      window: this.loadImage(PARTS + 'wall_window.png'),
      cautionSign: this.loadImage(PARTS + 'wall_sign_caution.png'),
      // Shared Stage 1 UI & completed minigame panels
      kiken: this.loadImage(S1 + 'stage_1/kiken.png'),
      hokokusho: this.loadImage(S1 + 'stage_1/hokokusho.png'),
      flashText: this.loadImage(S1 + 'stage_1/flash.png'),
      messageBox2: this.loadImage(S1 + 'stage_1/message_box_2.png'),
      miniGame1: this.loadImage(S1 + 'stage_1/mini_game1.png'),
      miniGame3: this.loadImage(S1 + 'stage_1/mini_game3.png'),
      miniGame4: this.loadImage(S1 + 'stage_1/mini_game4.png'),
      mawasu: this.loadImage(S1 + 'stage_1/mawasu.png'),
      game3UI: this.loadImage(S1 + 'stage_1/game3_UI.png'),
      charge1: this.loadImage(S1 + 'stage_1/charge1.png'),
      charge2: this.loadImage(S1 + 'stage_1/charge2.png'),
      mouseUI: this.loadImage(S1 + 'stage_1/mouse.png'),
      miniGameClear: this.loadImage(S1 + 'stage_1/mini_game_clear.png')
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

    this.stageWidth = 6850;
    this.stageOffsetY = 70;
    this.floorY = 965;
    this.charScale = 0.38;
    this.exitScale = 0.82;

    this.keys = { w: false, a: false };
    this.dialogue = { active: false, queue: [], index: -1, onComplete: null, isTyping: false, typingTimer: null, jpSpans: [], enSpans: [] };
    this.minigameActive = false;
    this.currentMinigame = null;
    this.minigameCleanup = null;

    this.initState();
    this.setupInputs();
    this.setupFlashChargeUI();
    this.setupMenu();
    this.setupHelp();
    this.setupItem();
    this.setupReportZoomBindings();
    this.setupMinigameModal();
    this.setupClear();
    this.updateGoalHud();

    this.lastTime = performance.now();
    this.startStage();
    requestAnimationFrame((t) => this.loop(t));
  }

  loadImage(src) { const img = new Image(); img.src = src; return img; }

  initState() {
    this.player = { x: 260, speed: 6.5, facing: 1, isMoving: false, wasMoving: false, bulbWorldX: 0, bulbWorldY: 0, glowPulse: 0, falling: false, fallY: 0, fallVy: 0, fallFade: 0 };
    this.anim = { fps: 9, timer: 0, frame: 0 };
    this.cameraX = 0;
    this.honeImg = this.loadImage('../hone.png');
    this.honeTimer = 0;

    this.flashCharge = { holding: false, keyLocked: false, value: 0, lastSound: 0, visionAlpha: 0, whiteAlpha: 0, textTimer: 0, shake: 0 };

    // Central Chasm separating West Wing & East Wing + Automated Shuttle Platform
    this.chasm = { x1: 2480, x2: 3680, warned: false };
    this.shuttle = {
      active: false,
      x: 2450, // overlaps West floor ledge cleanly so player can step right on
      w: 360,
      minX: 2450,
      maxX: 3350, // 3350 + 360 = 3710 -> overlaps East floor ledge (3680) cleanly!
      dir: 1,
      speed: 260,
      pauseTimer: 0.7
    };

    // Breaker Box with 3 movable #e2c340 levers
    this.breaker = { x: 5450, y: 585, w: 220, h: 236, isOn: false, leverProgress: 0 };

    this.isPowerOn = false;
    this.lightProgress = 0;
    this.exit = { x: 6320, width: 488 * this.exitScale, height: 805 * this.exitScale, shutterProgress: 0, wasNear: false };
    // Stage 5 Diary (replaces Lab Report: shifts to forgetfulness diary!)
    this.diary = { x: 6100, visible: false, collected: false };

    this.busy = false;
    this.isStageClear = false;
    this.stageReady = false;
    this.activeInspectTarget = null;

    this.inspectPoints = [
      {
        id: 'shuttle_control',
        x: 2130,
        y: 620,
        radius: 260,
        name: '動く足場スイッチ',
        taskType: 'charge',
        completed: false,
        text: 'よし、<ruby>動<rt>うご</rt></ruby>く<ruby>足場<rt>あしば</rt></ruby>に<ruby>電気<rt>でんき</rt></ruby>が<ruby>入<rt>はい</rt></ruby>った！ <ruby>乗<rt>の</rt></ruby>って<ruby>向<rt>む</rt></ruby>こう<ruby>側<rt>がわ</rt></ruby>へ<ruby>渡<rt>わた</rt></ruby>ろう！',
        en: 'Alright, the moving platform is on! Hop on and ride across!',
        tachie: 'niyari'
      },
      {
        id: 'east_server',
        x: 4920,
        y: 620,
        radius: 260,
        name: 'データマシン',
        taskType: 'signal',
        completed: false,
        text: 'データを<ruby>見<rt>み</rt></ruby>てみたが……<ruby>実験<rt>じっけん</rt></ruby>メモじゃなくて、<ruby>誰<rt>だれ</rt></ruby>かの<ruby>日記<rt>にっき</rt></ruby>ばかり<ruby>入<rt>はい</rt></ruby>ってるぞ……？',
        en: 'I checked the data... Instead of lab notes, it is full of someone\'s diary...?',
        tachie: 'komari'
      },
      {
        id: 'corridor_breaker',
        x: 5450,
        y: 585,
        radius: 240,
        name: '第5区画メインブレーカー',
        taskType: 'distill',
        completed: false,
        text: 'ブレーカーを<ruby>復旧<rt>ふっきゅう</rt></ruby>した！<ruby>照明<rt>しょうめい</rt></ruby>が<ruby>点<rt>つ</rt></ruby>き、<ruby>出口<rt>でぐち</rt></ruby>のロックも<ruby>解除<rt>かいじょ</rt></ruby>されたぞ！',
        en: 'Breaker restored! The lights are on and the exit lock is released!',
        tachie: 'niyari'
      }
    ];
  }

  // ===================== Stage Flow =====================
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
          { text: 'ここは<ruby>西棟<rt>にしとう</rt></ruby>と<ruby>東棟<rt>ひがしとう</rt></ruby>をつなぐ<ruby>中央<rt>ちゅうおう</rt></ruby><ruby>連絡通路<rt>れんらくつうろ</rt></ruby>か……<ruby>先<rt>さき</rt></ruby>の<ruby>床<rt>ゆか</rt></ruby>が<ruby>大<rt>おお</rt></ruby>きく<ruby>抜<rt>ぬ</rt></ruby>け<ruby>落<rt>お</rt></ruby>ちているな。', en: 'This is the central corridor connecting the west and east wings... The floor ahead is completely missing.', tachie: 'komari' },
          { text: '<ruby>手前<rt>てまえ</rt></ruby>の<ruby>制御装置<rt>せいぎょそうち</rt></ruby>を<ruby>起動<rt>きどう</rt></ruby>すれば、<ruby>移動足場<rt>いどうあしば</rt></ruby>が<ruby>動<rt>うご</rt></ruby>くはずだ！', en: 'If I activate the control console here, the moving shuttle platform should start running!', tachie: 'tujou' }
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

  updateGoalHud() {
    const el = document.getElementById('stageGoalText');
    if (!el) return;
    if (this.isPowerOn) {
      el.textContent = this.diary.collected
        ? '電源復旧完了！右端の出口から次の区画へ進め'
        : '電源復旧完了！落ちている「誰かの日記」を拾って出口へ向かえ';
    } else if (this.shuttle.active) {
      el.textContent = '移動足場に乗って東側へ渡り、奥のブレーカーを復旧せよ';
    } else {
      el.textContent = '西側の制御装置を起動して移動足場を動かし、東側へ渡ってブレーカーを復旧せよ';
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
    if (!this.stageReady || this.dialogue.active || this.minigameActive || this.busy || this.isStageClear) return;
    if (this.flashCharge.keyLocked || this.flashCharge.holding) return;
    this.audio.init();
    this.flashCharge.holding = true; this.audio.play('flashCharge');
    const btn = document.getElementById('flashChargeBtn');
    if (btn) btn.classList.add('charging');
  }

  stopFlashCharge() {
    this.flashCharge.keyLocked = false;
    if (!this.flashCharge.holding) return;
    this.flashCharge.holding = false; this.audio.stop('flashCharge');
    const btn = document.getElementById('flashChargeBtn');
    if (btn) btn.classList.remove('charging');
    if (this.flashCharge.value >= 0.45) this.releaseFlash(false);
    else {
      this.flashCharge.value = 0;
      const fill = document.getElementById('flashChargeFill');
      if (fill) fill.style.width = '0%';
    }
  }

  releaseFlash(fromHold = false) {
    const fc = this.flashCharge;
    fc.holding = false; this.audio.stop('flashCharge'); fc.keyLocked = fromHold; fc.value = 0;
    fc.visionAlpha = 1.0; fc.whiteAlpha = 0.78; fc.textTimer = 1.1; fc.shake = 14;
    const btn = document.getElementById('flashChargeBtn');
    const fill = document.getElementById('flashChargeFill');
    if (btn) btn.classList.remove('charging');
    if (fill) fill.style.width = '0%';
    this.audio.playFlashBurst();
    this.honeTimer = 0.65;

    // Power breaker with FLASH! when standing near it
    if (this.breaker && !this.breaker.isOn && Math.abs(this.player.x - this.breaker.x) <= 280) {
      this.breaker.isOn = true;
      this.isPowerOn = true;
      if (this.diary) this.diary.visible = true;
      const bt = this.inspectPoints.find((p) => p.id === 'corridor_breaker');
      if (bt) bt.completed = true;
      this.audio.play('chime');
      this.updateGoalHud();
      if (bt) {
        this.startDialogue([{ speaker: 'フラッシュ', text: bt.text, en: bt.en, tachie: bt.tachie || 'tujou', box: 'info' }]);
      }
    }
  }

  // ===================== Dialogue & Typewriter =====================
  startDialogue(lines, onComplete = null) {
    this.stopTypewriter();
    this.dialogue = { active: true, queue: lines, index: -1, onComplete, isTyping: false, typingTimer: null, jpSpans: [], enSpans: [] };
    this.keys.w = this.keys.a = false;
    document.getElementById('dialogueContainer').classList.remove('hidden');
    this.advanceDialogue(false);
  }

  buildTypewriterSpans(html, containerEl) {
    containerEl.innerHTML = '';
    const temp = document.createElement('div');
    temp.innerHTML = html || '';
    const spans = [];
    const walk = (node, parent) => {
      if (node.nodeType === Node.TEXT_NODE) {
        for (const ch of Array.from(node.textContent || '')) {
          const span = document.createElement('span');
          span.className = 'tw-char'; span.textContent = ch;
          parent.appendChild(span); spans.push({ el: span, char: ch });
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === 'RUBY') {
          const span = document.createElement('span');
          span.className = 'tw-char'; span.appendChild(node.cloneNode(true));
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
    const hintEl = document.querySelector('#dialogueBox .dialogue-hint');
    if (hintEl) hintEl.style.opacity = '';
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
      const box = document.getElementById('dialogueBox');
      const bgImg = box ? box.querySelector('.dialogue-bg-img') : null;
      const useInfoBox = item.box === 'info' || ['SYSTEM', '報告書①', '報告書②', '研究員のメモ', '病院のカルテ', '誰かの日記'].includes(item.speaker);
      if (box) box.classList.toggle('is-info-box', useInfoBox);
      if (bgImg) bgImg.src = useInfoBox ? (S1 + 'stage_1/message_box_2.png') : (S1 + 'stage_1/message_box.png');

      document.getElementById('dialogueSpeaker').textContent = item.speaker || 'フラッシュ';
      const jpEl = document.getElementById('dialogueText');
      const enEl = document.getElementById('dialogueEnText');
      document.getElementById('tachieImg').src = `${S1}tachie/${item.tachie || 'tujou'}.png`;

      const jpSpans = this.buildTypewriterSpans(item.text || '', jpEl);
      const enSpans = this.buildTypewriterSpans(item.en || '', enEl);
      this.dialogue.jpSpans = jpSpans; this.dialogue.enSpans = enSpans;
      this.dialogue.isTyping = true;
      const hintEl = document.querySelector('#dialogueBox .dialogue-hint');
      if (hintEl) hintEl.style.opacity = '0';

      let idx = 0, enIdx = 0;
      const total = jpSpans.length, totalEn = enSpans.length;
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
      this.stopTypewriter();
      this.dialogue.active = false;
      document.getElementById('dialogueContainer').classList.add('hidden');
      if (this.dialogue.onComplete) this.dialogue.onComplete();
    }
  }

  // ===================== Inputs & Modals =====================
  setupInputs() {
    window.addEventListener('keydown', (e) => {
      if (this.minigameActive) { if (e.code === 'Escape') this.closeMinigame(); return; }
      const helpOv = document.getElementById('helpModalOverlay');
      if (helpOv && helpOv.classList.contains('active')) {
        if (e.code === 'Escape') helpOv.classList.remove('active');
        else if (e.code === 'ArrowRight' || e.key.toLowerCase() === 'd') this.changeHelpPage(1);
        else if (e.code === 'ArrowLeft' || e.key.toLowerCase() === 'a') this.changeHelpPage(-1);
        return;
      }
      if (this.dialogue.active) {
        if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); this.advanceDialogue(); }
        return;
      }
      if (!this.stageReady || this.isStageClear || this.busy) return;
      this.audio.init();

      const k = e.key.toLowerCase();
      if (k === 'f') {
        e.preventDefault();
        if (!e.repeat && !this.flashCharge.holding && !this.flashCharge.keyLocked) this.startFlashCharge();
        return;
      }
      if (this.activeInspectTarget && (e.code === 'Space' || e.code === 'Enter' || k === 'e')) {
        e.preventDefault(); this.triggerInspect(); return;
      }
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
      if (e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #flashChargeBtn, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay, #minigameModalOverlay')) return;
      if (this.dialogue.active) this.advanceDialogue();
    });

    const isOverInspect = (clientX, clientY) => {
      if (!this.activeInspectTarget || this.dialogue.active || this.minigameActive || this.busy || this.isStageClear) return false;
      const rect = this.canvas.getBoundingClientRect();
      const cx = (clientX - rect.left) * (this.width / rect.width);
      const cy = (clientY - rect.top) * (this.height / rect.height);
      const tx = this.activeInspectTarget.x - this.cameraX;
      const ty = this.activeInspectTarget.y;
      return Math.hypot(cx - tx, cy - ty) < 140 || Math.hypot(cx - tx, cy - (ty - 76)) < 110 || (Math.abs(cx - tx) < 145 && cy >= (ty - 140) && cy <= (this.floorY + 40));
    };

    window.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #flashChargeBtn, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay, #minigameModalOverlay')) return;
      if (isOverInspect(e.clientX, e.clientY)) { e.stopPropagation(); this.triggerInspect(); }
    }, true);

    this.canvas.addEventListener('pointermove', (e) => {
      this.canvas.style.cursor = isOverInspect(e.clientX, e.clientY) ? 'pointer' : 'default';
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
    const ov = document.getElementById('menuModalOverlay');
    const close = () => ov.classList.remove('active');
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

  openReportZoom(title, bodyText) {
    const ov = document.getElementById('reportZoomOverlay');
    const tEl = document.getElementById('reportZoomTitle');
    const bEl = document.getElementById('reportZoomBody');
    const closeBtn = document.getElementById('reportZoomClose');
    if (!ov) return;
    if (tEl) tEl.textContent = title;
    if (bEl) bEl.textContent = bodyText;
    ov.style.display = 'flex';
    ov.classList.add('active');
    const close = () => { ov.classList.remove('active'); ov.style.display = 'none'; };
    if (closeBtn) closeBtn.onclick = (e) => { e.stopPropagation(); close(); };
    ov.onclick = (e) => { if (e.target === ov) close(); };
  }

  setupReportZoomBindings() {
    window.addEventListener('keydown', (e) => {
      const rzOv = document.getElementById('reportZoomOverlay');
      if (rzOv && rzOv.classList.contains('active')) {
        if (e.key.toLowerCase() === 'e' || e.code === 'Escape') {
          e.preventDefault();
          e.stopImmediatePropagation();
          rzOv.classList.remove('active');
          rzOv.style.display = 'none';
        }
      }
    }, true);

    const bind = (id, title, body) => {
      const el = document.getElementById(id);
      if (!el) return;
      const clone = el.cloneNode(true);
      el.parentNode.replaceChild(clone, el);
      clone.addEventListener('click', (e) => {
        e.stopPropagation();
        const itemOv = document.getElementById('itemModalOverlay');
        if (itemOv) itemOv.classList.remove('active');
        this.openReportZoom(title, body);
      });
    };

    bind('itemCardReport1', '報告書①', 'いきなりブレーカーが落ち、研究所は大パニックです。\n助けて、だれか、このままじゃ……');
    bind('itemCardReport2', '報告書②', 'ニューロン（神経細胞）は、脳や神経系を構成する、情報を伝達する細胞。\n\n電気信号（活動電位）を発生させ、神経線維を通じて情報を伝える。\n\nシナプスを介してほかのニューロンとつながり、思考・記憶・運動などを支えている。');
    bind('itemCardMemo3', '研究員のメモ', 'もうここはダメなのかもしれない。\n目が霞んで、仲間の顔さえ見えない……\n復旧が間に合わず、データもボロボロだ。\n……だれか、助けてくれ……');
    bind('itemCardChart4', '病院のカルテ', '【診察記録】\n所見：アルツハイマー型認知症の進行。\n\n最近の記憶の欠落が顕著で、ご家族の顔や名前を忘れる場面が増えている。');
    bind('itemCardDiary5', '誰かの日記', '×月×日\n今日もまた、メガネをどこに置いたか思い出せない。\n\nさっきまで話していた娘の名前も、一瞬出てこなかった。\n……怖くなってきた。');
  }
  setupItem() {
    const ov = document.getElementById('itemModalOverlay');
    const card = document.getElementById('itemModalCard');
    const grid = card ? card.querySelector('.item-grid-container') : null;
    let itemPage = 0;
    const perPage = 4;

    const leftBtn = document.createElement('button');
    leftBtn.type = 'button';
    leftBtn.className = 'item-arrow-hotspot item-arrow-left';
    leftBtn.title = '前へ';
    const rightBtn = document.createElement('button');
    rightBtn.type = 'button';
    rightBtn.className = 'item-arrow-hotspot item-arrow-right';
    rightBtn.title = '次へ';
    if (card) { card.appendChild(leftBtn); card.appendChild(rightBtn); }

    const updateItemPage = () => {
      if (!grid) return;
      const unlocked = Array.from(grid.querySelectorAll('.item-entry:not(.locked)'));
      const maxPage = Math.max(0, Math.ceil(unlocked.length / perPage) - 1);
      itemPage = Math.max(0, Math.min(itemPage, maxPage));
      const start = itemPage * perPage;
      unlocked.forEach((el, idx) => {
        el.classList.toggle('paged-hidden', idx < start || idx >= start + perPage);
      });
      leftBtn.classList.toggle('disabled', itemPage <= 0);
      rightBtn.classList.toggle('disabled', itemPage >= maxPage);
    };

    leftBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (itemPage > 0) { itemPage--; this.audio.play('dialogueNext'); updateItemPage(); }
    });
    rightBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const unlocked = grid ? grid.querySelectorAll('.item-entry:not(.locked)').length : 0;
      const maxPage = Math.max(0, Math.ceil(unlocked / perPage) - 1);
      if (itemPage < maxPage) { itemPage++; this.audio.play('dialogueNext'); updateItemPage(); }
    });
    ov.addEventListener('wheel', (e) => {
      if (!ov.classList.contains('active')) return;
      e.preventDefault();
      const unlocked = grid ? grid.querySelectorAll('.item-entry:not(.locked)').length : 0;
      const maxPage = Math.max(0, Math.ceil(unlocked / perPage) - 1);
      if (e.deltaY > 0 && itemPage < maxPage) { itemPage++; this.audio.play('dialogueNext'); updateItemPage(); }
      else if (e.deltaY < 0 && itemPage > 0) { itemPage--; this.audio.play('dialogueNext'); updateItemPage(); }
    }, { passive: false });

    document.getElementById('headerBtnItem').addEventListener('click', () => {
      document.getElementById('itemCardDiary5').classList.toggle('locked', !this.diary.collected);
      itemPage = 0;
      updateItemPage();
      ov.classList.add('active');
    });
    document.getElementById('itemBtnBack').addEventListener('click', () => ov.classList.remove('active'));
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('active'); });

    document.getElementById('itemCardReport1').addEventListener('click', () => {
      ov.classList.remove('active');
      this.startDialogue([{ speaker: '報告書①', text: '『いきなりブレーカーが<ruby>落<rt>お</rt></ruby>ち、<ruby>研究所<rt>けんきゅうじょ</rt></ruby>は<ruby>大<rt>だい</rt></ruby>パニックです。<ruby>助<rt>たす</rt></ruby>けて、だれか、このままじゃ……』', en: '"Suddenly the breaker tripped and the lab is in total panic. Somebody help, at this rate..."', tachie: 'komari', box: 'info' }]);
    });
    document.getElementById('itemCardReport2').addEventListener('click', () => {
      ov.classList.remove('active');
      this.startDialogue([
        { speaker: '報告書②', text: 'ニューロン（<ruby>神経細胞<rt>しんけいさいぼう</rt></ruby>）は、<ruby>脳<rt>のう</rt></ruby>や<ruby>神経系<rt>しんけいけい</rt></ruby>を<ruby>構成<rt>こうせい</rt></ruby>する、<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>伝達<rt>でんたつ</rt></ruby>する<ruby>細胞<rt>さいぼう</rt></ruby>。', en: 'Neurons (nerve cells) are cells that make up the brain and nervous system, transmitting information.', tachie: 'komari', box: 'info' },
        { speaker: '報告書②', text: '<ruby>電気信号<rt>でんきしんごう</rt></ruby>（<ruby>活動電位<rt>かつどうでんい</rt></ruby>）を<ruby>発生<rt>はっせい</rt></ruby>させ、<ruby>神経線維<rt>しんけいせんい</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じて<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>える。', en: 'They generate electrical signals (action potentials) and carry information through nerve fibers.', tachie: 'komari', box: 'info' },
        { speaker: '報告書②', text: 'シナプスを<ruby>介<rt>かい</rt></ruby>してほかのニューロンとつながり、<ruby>思考<rt>しこう</rt></ruby>・<ruby>記憶<rt>きおく</rt></ruby>・<ruby>運動<rt>うんどう</rt></ruby>などを<ruby>支<rt>ささ</rt></ruby>えている。', en: 'Connected to other neurons via synapses, they support thought, memory, and movement.', tachie: 'ikari2', box: 'info' }
      ]);
    });
    document.getElementById('itemCardMemo3').addEventListener('click', () => {
      ov.classList.remove('active');
      this.startDialogue([{ speaker: '研究員のメモ', text: '『もうここはダメなのかもしれない。<ruby>目<rt>め</rt></ruby>が<ruby>霞<rt>かす</rt></ruby>んで、<ruby>仲間<rt>なかま</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>さえ<ruby>見<rt>み</rt></ruby>えなくなってきた。<ruby>誰<rt>だれ</rt></ruby>か……まだそこにいるのか……』', en: '"Maybe this place is finished. My sight is blurring... I cannot even see my colleagues\' faces anymore."', tachie: 'kanasi', box: 'info' }]);
    });
    document.getElementById('itemCardChart4').addEventListener('click', () => {
      ov.classList.remove('active');
      this.startDialogue([{ speaker: '病院のカルテ', text: '【<ruby>診察記録<rt>しんさつきろく</rt></ruby>】<ruby>所見<rt>しょけん</rt></ruby>：<ruby>アルツハイマー型認知症<rt>あるつはいまーがたにんちしょう</rt></ruby>の<ruby>進行<rt>しんこう</rt></ruby>。<ruby>最近<rt>さいきん</rt></ruby>の<ruby>記憶<rt>きおく</rt></ruby>の<ruby>欠落<rt>けつらく</rt></ruby>が<ruby>顕著<rt>けんちょ</rt></ruby>で、ご<ruby>家族<rt>かぞく</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>や<ruby>名前<rt>なまえ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れる<ruby>場面<rt>ばめん</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えている。', en: '[Medical Chart] Progressive Alzheimer\'s dementia. Severe loss of recent memory.', tachie: 'komari', box: 'info' }]);
    });
    document.getElementById('itemCardDiary5').addEventListener('click', () => {
      if (!this.diary.collected) return;
      ov.classList.remove('active');
      this.startDialogue([
        { speaker: '誰かの日記', text: '『×<ruby>月<rt>がつ</rt></ruby>×<ruby>日<rt>にち</rt></ruby>　<ruby>今日<rt>きょう</rt></ruby>もまた、メガネをどこに<ruby>置<rt>お</rt></ruby>いたか<ruby>思<rt>おも</rt></ruby>い<ruby>出<rt>だ</rt></ruby>せない。』', en: '"Month X, Day X — Again today, I cannot remember where I put my glasses."', tachie: 'kanasi', box: 'info' },
        { speaker: '誰かの日記', text: '『さっきまで<ruby>話<rt>はな</rt></ruby>していた<ruby>娘<rt>むすめ</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>も、<ruby>一瞬<rt>いっしゅん</rt></ruby><ruby>出<rt>で</rt></ruby>てこなかった。……<ruby>怖<rt>こわ</rt></ruby>くなってきた。』', en: '"Even my daughter\'s name slipped my mind for a second... I am getting scared."', tachie: 'kanasi', box: 'info' }
      ]);
    });
  }

  setupClear() {
    document.getElementById('clearBtnNext').addEventListener('click', () => { window.location.href = '../stage_6/index.html'; });
    document.getElementById('clearBtnReset').addEventListener('click', () => this.resetStage());
  }

  setupMinigameModal() {
    const ov = document.getElementById('minigameModalOverlay');
    if (ov) ov.addEventListener('click', (e) => { if (e.target === ov) this.closeMinigame(); });
  }

  // ===================== Minigame Tasks =====================
  openMinigame(target) {
    this.audio.init(); this.audio.play('dialogueNext');
    this.minigameActive = true;
    this.currentMinigame = { target, completed: false };
    this.keys.w = this.keys.a = false;
    const ov = document.getElementById('minigameModalOverlay');
    const body = document.getElementById('minigameBody');
    body.innerHTML = '';
    if (target.id === 'corridor_breaker' || target.taskType === 'breaker_push') this.initBreakerPushGame(body);
    else if (target.taskType === 'charge') this.initChargeGame(body);
    else if (target.taskType === 'signal') this.initSignalGame(body);
    else this.initDistillGame(body);
    ov.classList.add('active');
  }

  // Breaker Task: Mini-Game 7 (mini_game7.png + push.png — fill all 3 tanks with yellow liquid!)
  initBreakerPushGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage">
        <img src="../parts/mini_game7.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="breakerCloseBtn" class="signal-close-btn">✕</button>
        <div class="breaker-rows-layer" id="breakerRowsLayer"></div>
        <div id="signalClearOverlay" class="signal-clear-overlay"><img src="../stage_1/stage_1/mini_game_clear.png" class="signal-clear-img" draggable="false"></div>
      </div>`;
    container.querySelector('#breakerCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const layer = container.querySelector('#breakerRowsLayer');
    const tankTops = ['22.5%', '43%', '63.5%'];
    const btnTops = ['21.5%', '42%', '62.5%'];
    const levels = [0, 0, 0];
    const done = [false, false, false];
    let holdTimer = null;
    let cleared = false;

    const stopHold = () => {
      if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
      layer.querySelectorAll('.breaker-push-btn.pressed').forEach(b => b.classList.remove('pressed'));
    };

    for (let i = 0; i < 3; i++) {
      const tank = document.createElement('div');
      tank.className = 'breaker-tank-fill';
      tank.style.top = tankTops[i];
      const liquid = document.createElement('div');
      liquid.className = 'breaker-tank-liquid';
      tank.appendChild(liquid);
      layer.appendChild(tank);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'breaker-push-btn';
      btn.style.top = btnTops[i];
      btn.innerHTML = `<img src="../parts/push.png" alt="PUSH" class="breaker-push-img" draggable="false">`;
      layer.appendChild(btn);

      const fillStep = (amount) => {
        if (cleared || done[i]) return;
        levels[i] = Math.min(100, levels[i] + amount);
        liquid.style.width = `${levels[i]}%`;
        if (levels[i] >= 100) {
          done[i] = true;
          stopHold();
          if (this.audio.play) this.audio.play('chime');
          if (done.every(Boolean)) {
            cleared = true;
            this.onMinigameComplete();
          }
        }
      };

      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        if (cleared || done[i]) return;
        stopHold();
        btn.classList.add('pressed');
        if (this.audio.playChargeTick) this.audio.playChargeTick(levels[i] / 100);
        else if (this.audio.play) this.audio.play('dialogueNext');
        fillStep(14);
        holdTimer = setInterval(() => {
          fillStep(2.6);
        }, 30);
      });
      btn.addEventListener('pointerup', stopHold);
      btn.addEventListener('pointerleave', stopHold);
      btn.addEventListener('pointercancel', stopHold);
    }

    window.addEventListener('pointerup', stopHold);
    this.minigameCleanup = () => {
      stopHold();
      window.removeEventListener('pointerup', stopHold);
    };
  }

  closeMinigame() {
    this.minigameActive = false;
    document.getElementById('minigameModalOverlay').classList.remove('active');
    if (this.minigameCleanup) { this.minigameCleanup(); this.minigameCleanup = null; }
  }

  onMinigameComplete() {
    if (!this.currentMinigame || this.currentMinigame.completed) return;
    this.currentMinigame.completed = true;
    const target = this.currentMinigame.target;
    target.completed = true;
    this.audio.playClearFanfare();
    const clearOv = document.getElementById('signalClearOverlay');
    if (clearOv) clearOv.classList.add('active');

    setTimeout(() => {
      this.closeMinigame();
      if (target.id === 'shuttle_control') {
        this.shuttle.active = true;
        this.audio.play('chime');
      } else if (target.id === 'corridor_breaker') {
        this.breaker.isOn = true;
        this.isPowerOn = true;
        this.diary.visible = true;
        this.audio.play('chime');
      }
      this.updateGoalHud();
      this.startDialogue([{ speaker: 'フラッシュ', text: target.text, en: target.en, tachie: target.tachie || 'tujou', box: 'info' }]);
    }, 1450);
  }

  initChargeGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage charge-game-stage">
        <img src="${S1}stage_1/mini_game4.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="chargeCloseBtn" class="signal-close-btn">✕</button>
        <div id="chargePercent" class="charge-percent">0%</div>
        <div id="chargePieGauge" class="charge-pie-gauge"></div>
        <div id="chargeActionBtn" class="charge-action-btn" role="button" title="長押しでチャージ">
          <img src="${S1}stage_1/charge1.png" alt="PUSH" class="charge-btn-img is-up" draggable="false">
          <img src="${S1}stage_1/charge2.png" alt="PUSH" class="charge-btn-img is-down" draggable="false">
        </div>
        <img src="${S1}stage_1/mouse.png" alt="マウス" class="minigame-mouse-guide is-top-right" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay"><img src="${S1}stage_1/mini_game_clear.png" class="signal-clear-img" draggable="false"></div>
      </div>`;
    container.querySelector('#chargeCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const pctEl = container.querySelector('#chargePercent');
    const pieEl = container.querySelector('#chargePieGauge');
    const btn = container.querySelector('#chargeActionBtn');
    let prog = 0, holding = false, lastSnd = 0, raf = null, lTs = performance.now();
    const startH = () => { if (!this.currentMinigame || this.currentMinigame.completed) return; holding = true; btn.classList.add('pressed'); pieEl.classList.add('charging'); };
    const stopH = () => { holding = false; btn.classList.remove('pressed'); pieEl.classList.remove('charging'); };
    btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); startH(); });
    window.addEventListener('pointerup', stopH); window.addEventListener('pointercancel', stopH);
    const onKD = (e) => { if (this.minigameActive && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); startH(); } };
    const onKU = (e) => { if (e.code === 'Space' || e.code === 'Enter') stopH(); };
    window.addEventListener('keydown', onKD); window.addEventListener('keyup', onKU);
    const anim = (now) => {
      const dt = Math.min(0.05, (now - lTs) / 1000); lTs = now;
      if (holding && this.currentMinigame && !this.currentMinigame.completed) {
        prog = Math.min(1, prog + dt * 0.45);
        if (now - lastSnd >= 115) { this.audio.playChargeTick(prog); lastSnd = now; }
        if (prog >= 1) { stopH(); this.onMinigameComplete(); }
      }
      pctEl.textContent = `${Math.round(prog * 100)}%`;
      pieEl.style.background = `conic-gradient(#e2c340 0deg ${prog * 360}deg, #ffffff ${prog * 360}deg 360deg)`;
      if (this.minigameActive) raf = requestAnimationFrame(anim);
    };
    raf = requestAnimationFrame(anim);
    this.minigameCleanup = () => { if (raf) cancelAnimationFrame(raf); window.removeEventListener('pointerup', stopH); window.removeEventListener('pointercancel', stopH); window.removeEventListener('keydown', onKD); window.removeEventListener('keyup', onKU); };
  }

  // Mini-Game 6: 4-Color Sequence Memory (mini_game6.png)
  initSignalGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage">
        <img src="${PARTS}mini_game6.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="signalCloseBtn" class="signal-close-btn">✕</button>
        <div id="simonPadGrid" class="simon-pad-grid"></div>
        <div id="signalClearOverlay" class="signal-clear-overlay"><img src="${S1}stage_1/mini_game_clear.png" class="signal-clear-img" draggable="false"></div>
      </div>`;
    container.querySelector('#signalCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const grid = container.querySelector('#simonPadGrid');
    const colors = [
      { hex: '#d84550', p: 0.1 },
      { hex: '#e2c340', p: 0.4 },
      { hex: '#407cc0', p: 0.7 },
      { hex: '#ffffff', p: 1.0 }
    ];
    const seq = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    let step = 0, playingSeq = true;
    const timers = [];
    const pads = colors.map((c, idx) => {
      const pad = document.createElement('div');
      pad.className = 'simon-pad'; pad.setAttribute('role', 'button');
      const orb = document.createElement('div');
      orb.className = 'simon-orb'; orb.style.backgroundColor = c.hex;
      pad.appendChild(orb); grid.appendChild(pad);
      pad.addEventListener('click', (e) => {
        e.stopPropagation();
        if (playingSeq || !this.currentMinigame || this.currentMinigame.completed) return;
        pad.classList.add('lit');
        this.audio.playChargeTick(c.p);
        timers.push(setTimeout(() => pad.classList.remove('lit'), 240));
        if (idx === seq[step]) {
          step++;
          if (step >= seq.length) this.onMinigameComplete();
        } else {
          pad.classList.add('wrong');
          this.audio.playStep();
          step = 0; playingSeq = true;
          timers.push(setTimeout(() => { pad.classList.remove('wrong'); playSequence(); }, 520));
        }
      });
      return pad;
    });
    const playSequence = () => {
      playingSeq = true;
      seq.forEach((padIdx, i) => {
        timers.push(setTimeout(() => {
          if (!this.minigameActive) return;
          pads[padIdx].classList.add('lit');
          this.audio.playChargeTick(colors[padIdx].p);
          timers.push(setTimeout(() => pads[padIdx].classList.remove('lit'), 340));
        }, 420 + i * 520));
      });
      timers.push(setTimeout(() => { playingSeq = false; }, 420 + seq.length * 520));
    };
    playSequence();
    this.minigameCleanup = () => { timers.forEach((t) => clearTimeout(t)); };
  }

  initDistillGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage distill-game-stage">
        <img src="${S1}stage_1/mini_game3.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="distillCloseBtn" class="signal-close-btn">✕</button>
        <div id="distillPercent" class="distill-percent">0%</div>
        <div class="distill-bar-track"><div id="distillBarFill" class="distill-bar-fill"></div></div>
        <img src="${S1}stage_1/mawasu.png" alt="ハンドル" id="distillWheel" class="distill-wheel" draggable="false">
        <img src="${S1}stage_1/game3_UI.png" alt="操作ガイド" class="distill-ui-guide" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay"><img src="${S1}stage_1/mini_game_clear.png" class="signal-clear-img" draggable="false"></div>
      </div>`;
    container.querySelector('#distillCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const wheel = container.querySelector('#distillWheel'), pctEl = container.querySelector('#distillPercent'), bar = container.querySelector('#distillBarFill');
    const TARGET = 1080; let ang = 0, tot = 0, sAcc = 0, drag = false, pAng = 0, kDir = 0, raf = null, lTs = performance.now();
    const apply = (d) => {
      if (!this.currentMinigame || this.currentMinigame.completed || Math.abs(d)<0.001) return;
      ang += d; tot = Math.min(TARGET, tot + Math.abs(d)); const r = tot/TARGET;
      wheel.style.transform = `translate(-50%,-50%) rotate(${ang}deg)`; bar.style.width = `${r*100}%`; pctEl.textContent = `${Math.min(100,Math.round(r*100))}%`;
      sAcc += Math.abs(d); if (sAcc>=48){sAcc=0; this.audio.playCrankSE(r);}
      if (tot>=TARGET){drag=false;kDir=0;wheel.classList.remove('dragging');this.onMinigameComplete();}
    };
    const gA = (cx, cy) => { const r = wheel.getBoundingClientRect(); return Math.atan2(cy-(r.top+r.height/2), cx-(r.left+r.width/2))*180/Math.PI; };
    wheel.addEventListener('pointerdown', (e) => { if(!this.currentMinigame||this.currentMinigame.completed)return; e.stopPropagation();e.preventDefault();drag=true;wheel.classList.add('dragging');pAng=gA(e.clientX,e.clientY); });
    const onM = (e) => { if(!drag)return; const c=gA(e.clientX,e.clientY); let d=c-pAng; if(d>180)d-=360; if(d<-180)d+=360; pAng=c; if(Math.abs(d)<90)apply(d); };
    const onU = () => { drag=false; wheel.classList.remove('dragging'); };
    const onW = (e) => { if(!this.minigameActive)return; e.preventDefault(); apply((e.deltaY>=0?1:-1)*32); };
    const onKD = (e) => { const k=e.key.toLowerCase(); if(e.code==='ArrowRight'||e.code==='ArrowDown'||k==='d'||k==='s'){e.preventDefault();kDir=1;}else if(e.code==='ArrowLeft'||e.code==='ArrowUp'||k==='a'||k==='w'){e.preventDefault();kDir=-1;} };
    const onKU = (e) => { const k=e.key.toLowerCase(); if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.code)||['d','s','a','w'].includes(k)) kDir=0; };
    container.addEventListener('wheel', onW, { passive: false });
    window.addEventListener('pointermove', onM); window.addEventListener('pointerup', onU); window.addEventListener('pointercancel', onU);
    window.addEventListener('keydown', onKD); window.addEventListener('keyup', onKU);
    const anim = (now) => { const dt=Math.min(0.05,(now-lTs)/1000); lTs=now; if(kDir!==0&&this.currentMinigame&&!this.currentMinigame.completed)apply(kDir*dt*340); if(this.minigameActive)raf=requestAnimationFrame(anim); };
    raf = requestAnimationFrame(anim);
    this.minigameCleanup = () => { if(raf)cancelAnimationFrame(raf); container.removeEventListener('wheel',onW); window.removeEventListener('pointermove',onM); window.removeEventListener('pointerup',onU); window.removeEventListener('pointercancel',onU); window.removeEventListener('keydown',onKD); window.removeEventListener('keyup',onKU); };
  }

  triggerInspect() {
    if (!this.activeInspectTarget || this.dialogue.active || this.minigameActive || this.busy) return;
    const t = this.activeInspectTarget;
    if (t.completed) {
      this.audio.init(); this.audio.play('dialogueNext');
      this.startDialogue([{ speaker: 'フラッシュ', text: t.text, en: t.en, tachie: t.tachie || 'tujou', box: 'info' }]);
      return;
    }
    this.openMinigame(t);
  }

  // ===================== Update =====================
  update(dt) {
    this.player.glowPulse += dt * 4.2;
    this.breaker.leverProgress += ((this.breaker.isOn ? 1 : 0) - this.breaker.leverProgress) * Math.min(1, dt * 8);

    const fc = this.flashCharge;
    if (fc.holding && !this.dialogue.active && !this.minigameActive && !this.isStageClear) {
      fc.value = Math.min(1, fc.value + dt * 0.78);
      const fill = document.getElementById('flashChargeFill');
      if (fill) fill.style.width = `${fc.value * 100}%`;
      const now = performance.now();
      
      if (fc.value >= 1) this.releaseFlash(true);
    }
    if (fc.visionAlpha > 0) fc.visionAlpha = Math.max(0, fc.visionAlpha - dt * 0.35);
    if (this.honeTimer > 0) this.honeTimer = Math.max(0, this.honeTimer - dt);
    if (fc.whiteAlpha > 0) fc.whiteAlpha = Math.max(0, fc.whiteAlpha - dt * 2.2);
    if (fc.textTimer > 0) fc.textTimer = Math.max(0, fc.textTimer - dt);
    if (fc.shake > 0) fc.shake = Math.max(0, fc.shake - dt * 45);

    if (this.isPowerOn && this.lightProgress < 1) this.lightProgress = Math.min(1, this.lightProgress + dt * 1.4);

    // Update Moving Shuttle Platform across the central chasm
    const sh = this.shuttle;
    let shuttleDx = 0;
    const playerOnShuttle = sh.active && this.player.x >= sh.x - 10 && this.player.x <= sh.x + sh.w + 10;
    if (sh.active) {
      if (sh.pauseTimer > 0) {
        sh.pauseTimer -= dt;
      } else {
        const prevX = sh.x;
        sh.x += sh.dir * sh.speed * dt;
        if (sh.x >= sh.maxX) { sh.x = sh.maxX; sh.dir = -1; sh.pauseTimer = 1.0; }
        else if (sh.x <= sh.minX) { sh.x = sh.minX; sh.dir = 1; sh.pauseTimer = 1.0; }
        shuttleDx = sh.x - prevX;
      }
    }

    // Handle falling into the central chasm -> fade to black -> reset Stage 5 from start
    if (this.player.falling) {
      this.player.fallVy += dt * 1900;
      this.player.fallY += this.player.fallVy * dt;
      this.player.fallFade = Math.min(1, this.player.fallFade + dt * 1.35);
      if (this.player.fallFade >= 1) {
        this.resetStage();
      }
      return;
    }

    const blocked = !this.stageReady || this.isStageClear || this.dialogue.active || this.minigameActive || this.busy;
    if (!blocked) {
      if (playerOnShuttle) this.player.x += shuttleDx;

      let dir = 0;
      if (this.keys.w) dir += 1;
      if (this.keys.a) dir -= 1;
      this.player.isMoving = dir !== 0;

      if (dir) {
        this.player.x = Math.max(80, Math.min(this.stageWidth - 100, this.player.x + dir * this.player.speed));
        this.player.facing = dir;
      }

      // Check if Flash stepped into the chasm without the shuttle platform underneath -> FALL!
      const inChasm = this.player.x > this.chasm.x1 + 14 && this.player.x < this.chasm.x2 - 14;
      const onPlatform = sh.active && this.player.x >= sh.x - 16 && this.player.x <= sh.x + sh.w + 16;
      if (inChasm && !onPlatform) {
        this.player.falling = true;
        this.player.fallVy = 120;
        this.player.isMoving = false;
        this.audio.play('spark');
        return;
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

    const s = this.charScale;
    const fb = this.frameBounds[this.anim.frame];
    this.player.bulbWorldX = this.player.x + (fb.ringX + this.bulbOffsetX - 480) * s * this.player.facing;
    this.player.bulbWorldY = this.floorY - (1250 - (fb.ringY + this.bulbOffsetY)) * s;

    const targetCam = Math.max(0, Math.min(this.stageWidth - this.width, this.player.x - 960));
    this.cameraX += (targetCam - this.cameraX) * 0.12;

    if (this.diary.visible && !this.diary.collected && Math.abs(this.player.x - this.diary.x) < 85 && !blocked) {
      this.diary.collected = true;
      this.updateGoalHud();
      this.startDialogue([
        { speaker: '誰かの日記', text: '『×<ruby>月<rt>がつ</rt></ruby>×<ruby>日<rt>にち</rt></ruby>　<ruby>今日<rt>きょう</rt></ruby>もまた、メガネをどこに<ruby>置<rt>お</rt></ruby>いたか<ruby>思<rt>おも</rt></ruby>い<ruby>出<rt>だ</rt></ruby>せない。』', en: '"Month X, Day X — Again today, I cannot remember where I put my glasses."', tachie: 'kanasi', box: 'info' },
        { speaker: '誰かの日記', text: '『さっきまで<ruby>話<rt>はな</rt></ruby>していた<ruby>娘<rt>むすめ</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>も、<ruby>一瞬<rt>いっしゅん</rt></ruby><ruby>出<rt>で</rt></ruby>てこなかった。……<ruby>怖<rt>こわ</rt></ruby>くなってきた。』', en: '"Even my daughter\'s name slipped my mind for a second... I am getting scared."', tachie: 'kanasi', box: 'info' },
        { text: '……<ruby>実験報告書<rt>じっけんほうこくしょ</rt></ruby>ではない……これは<ruby>誰<rt>だれ</rt></ruby>かの<ruby>日記<rt>にっき</rt></ruby>だ。なぜ<ruby>読<rt>よ</rt></ruby>んでいるだけで、<ruby>胸<rt>むね</rt></ruby>が<ruby>苦<rt>くる</rt></ruby>しくなる……？', en: '...This is not a lab report... Why does my chest ache just reading it...?', tachie: 'kanasi' },
        { speaker: 'SYSTEM', text: '【<ruby>誰<rt>だれ</rt></ruby>かの<ruby>日記<rt>にっき</rt></ruby>】が ITEM に<ruby>追加<rt>ついか</rt></ruby>されました。', en: '[Someone\'s Diary] was added to your ITEM.', tachie: 'kanasi', box: 'info' }
      ]);
    }

    const exitCX = this.exit.x + this.exit.width / 2;
    const isNearExit = this.isPowerOn && Math.abs(this.player.x - exitCX) < 460;
    if (isNearExit !== this.exit.wasNear) { if (isNearExit) this.audio.play('shutter'); this.exit.wasNear = isNearExit; }
    const targetOpen = isNearExit ? 0.88 : 0.0;
    if (this.exit.shutterProgress < targetOpen) this.exit.shutterProgress = Math.min(targetOpen, this.exit.shutterProgress + dt * 1.5);
    else if (this.exit.shutterProgress > targetOpen) this.exit.shutterProgress = Math.max(targetOpen, this.exit.shutterProgress - dt * 1.8);

    if (this.exit.shutterProgress > 0.6 && this.player.x >= exitCX - 30 && !this.isStageClear) {
      this.isStageClear = true; try { const prev = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0; if (5 > prev) localStorage.setItem('flashHeadClearedStage', '5'); } catch (e) {}
      this.audio.playClearFanfare();
      document.getElementById('stageClearOverlay').classList.add('active');
    }

    if (blocked) {
      this.activeInspectTarget = null;
    } else {
      let closest = null, minD = Infinity;
      for (const pt of this.inspectPoints) {
        const d = Math.abs(this.player.x - pt.x);
        if (d <= pt.radius && d < minD) { minD = d; closest = pt; }
      }
      this.activeInspectTarget = closest;
    }
  }

  // ===================== Draw =====================
  drawImg(img, x, y, w, h) {
    if (img && img.complete && img.naturalWidth > 0) this.ctx.drawImage(img, x - this.cameraX, y, w, h);
  }

  // Strictly preserves natural aspect ratio (never squishes or stretches!)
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

    const ceilY = 148;
    const floorTopY = this.floorY - 22;

    // 1. Deep Slate-Teal Bridge Corridor Wall (distinct from Stage 4!)
    ctx.fillStyle = '#274963';
    ctx.fillRect(0, this.stageOffsetY, this.width, this.floorY - this.stageOffsetY);

    ctx.save();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.2)';
    ctx.lineWidth = 3;
    for (let wx = 480; wx < this.stageWidth; wx += 480) {
      const sxLine = wx - this.cameraX;
      if (sxLine < -10 || sxLine > this.width + 10) continue;
      ctx.beginPath(); ctx.moveTo(sxLine, ceilY); ctx.lineTo(sxLine, floorTopY); ctx.stroke();
    }
    ctx.restore();

    // Overhead suspension bridge steel truss across the central chasm
    const bx1 = this.chasm.x1 - this.cameraX, bx2 = this.chasm.x2 - this.cameraX;
    if (bx2 > -100 && bx1 < this.width + 100) {
      ctx.save();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(bx1, ceilY); ctx.lineTo(bx1, floorTopY);
      ctx.moveTo(bx2, ceilY); ctx.lineTo(bx2, floorTopY);
      ctx.moveTo(bx1, ceilY + 60); ctx.lineTo(bx2, ceilY + 60);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(226, 195, 64, 0.35)';
      ctx.lineWidth = 4;
      for (let rx = bx1 + 120; rx < bx2; rx += 160) {
        ctx.beginPath(); ctx.moveTo(rx, ceilY + 60); ctx.lineTo(rx, floorTopY); ctx.stroke();
      }
      ctx.restore();
    }

    this.drawImg(this.assets.cautionSign, 2965, 250, 230, 156);
    this.drawImg(this.assets.cameraSec, 2050, ceilY + 2, 150, 111);
    this.drawImg(this.assets.cameraSec, 5350, ceilY + 2, 150, 111);

    const lightImg = this.isPowerOn ? this.assets.ceilingLightOn : this.assets.ceilingLightOff;
    [680, 2860, 4120, 5660].forEach((lx) => this.drawImg(lightImg, lx, ceilY, 440, 48));

    // Under-floor grounded props (100% natural aspect ratio preserved; machine_server_front also under floor!)
    this.drawImgByHeight(this.assets.doorEntrance, 80, floorTopY + 14, 583);
    this.drawImgByHeight(this.assets.uvMachine, 560, floorTopY + 12, 649);
    this.drawImgByHeight(this.assets.distiller, 1380, floorTopY + 10, 560);
    this.drawImgByHeight(this.assets.machine2, 1900, floorTopY + 10, 649);
    this.drawImgByHeight(this.assets.tankBroken, 3820, floorTopY + 10, 593);
    this.drawBreakerBox();
    this.drawImgByHeight(this.assets.machineServer, 5600, floorTopY + 12, 620);
    this.drawExit();

    // 2. Floor Layer (parts/floor.png) + Central Chasm & Moving Shuttle Bridge
    const fl = this.assets.floor;
    if (fl && fl.complete && fl.naturalWidth > 0) ctx.drawImage(fl, -this.cameraX, floorTopY, this.stageWidth + 200, 220);
    else { ctx.fillStyle = '#141923'; ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY); }

    this.drawChasmAndShuttle(floorTopY);

    if (this.isPowerOn) this.drawMeltPuddles(floorTopY);

    // 3. Above-Floor Layer: generator_core (exact natural aspect ratio!) + collectibles + icons + Flash!
    this.drawImgByHeight(this.assets.generatorCore, 4640, this.floorY + 16, 580);

    this.drawDiary();
    this.drawInspectIcon();
    this.drawPlayer();

    // 4. Atmosphere + Head Glow + FLASH Overlay
    this.drawDarknessAndLight();
    this.drawInspectPrompt();
    this.drawFlashOverlay();

    // Fade to black when falling into the chasm
    if (this.player.fallFade > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(0, 0, 0, ${this.player.fallFade})`;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    ctx.restore();
  }

  drawChasmAndShuttle(floorTopY) {
    const ctx = this.ctx;
    const gx = this.chasm.x1 - this.cameraX;
    const gw = this.chasm.x2 - this.chasm.x1;
    if (gx > this.width + 160 || gx + gw < -160) return;

    // Deep central void separating West & East Wings
    ctx.save();
    const grad = ctx.createLinearGradient(0, floorTopY, 0, floorTopY + 180);
    grad.addColorStop(0, '#090e1a');
    grad.addColorStop(1, '#020409');
    ctx.fillStyle = grad;
    ctx.fillRect(gx, floorTopY, gw, 180);

    // Horizontal steel guide rail across the chasm
    ctx.fillStyle = '#334155';
    ctx.fillRect(gx, floorTopY + 34, gw, 10);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.strokeRect(gx, floorTopY + 34, gw, 10);

    // Moving Shuttle Platform
    const sh = this.shuttle;
    const px = sh.x - this.cameraX;
    ctx.fillStyle = sh.active ? '#e2c340' : '#64748b';
    ctx.fillRect(px, floorTopY, sh.w, 16);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(px + 10, floorTopY + 16, sh.w - 20, 22);
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 4;
    ctx.strokeRect(px, floorTopY, sh.w, 16);
    ctx.strokeRect(px + 10, floorTopY + 16, sh.w - 20, 22);

    // Status indicator lights on shuttle
    ctx.fillStyle = sh.active ? '#4ade80' : '#ef4444';
    ctx.beginPath(); ctx.arc(px + 34, floorTopY + 27, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px + sh.w - 34, floorTopY + 27, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  drawMeltPuddles(floorTopY) {
    const puddles = [
      { img: this.assets.melt1, x: 4160, w: 250 },
      { img: this.assets.melt2, x: 5450, w: 230 }
    ];
    this.ctx.save();
    this.ctx.globalAlpha = Math.min(1, this.lightProgress * 1.2);
    for (const p of puddles) {
      const img = p.img;
      if (!img || !img.complete || !img.naturalWidth) continue;
      const sx = p.x - this.cameraX;
      if (sx < -400 || sx > this.width + 400) continue;
      const h = p.w * (img.naturalHeight / img.naturalWidth);
      this.ctx.drawImage(img, sx - p.w / 2, floorTopY - h + 2, p.w, h);
    }
    this.ctx.restore();
  }

  drawBreakerBox() {
    const b = this.breaker;
    const sx = b.x - this.cameraX - b.w / 2, sy = b.y - b.h / 2;
    if (sx < -300 || sx > this.width + 300) return;
    if (this.assets.breakerBox.complete && this.assets.breakerBox.naturalWidth > 0) this.ctx.drawImage(this.assets.breakerBox, sx, sy, b.w, b.h);
    const ctx = this.ctx;
    ctx.save();
    const slotCenters = [0.27, 0.50, 0.73], leverW = b.w * 0.135, leverH = b.h * 0.175;
    const leverY = sy + b.h * (0.58 - this.breaker.leverProgress * 0.34);
    slotCenters.forEach((r) => {
      const lx = sx + b.w * r - leverW / 2;
      ctx.fillStyle = '#e2c340'; ctx.fillRect(lx, leverY, leverW, leverH);
      ctx.strokeStyle = '#111827'; ctx.lineWidth = 3; ctx.strokeRect(lx, leverY, leverW, leverH);
      ctx.fillStyle = '#111827'; ctx.fillRect(lx + 4, leverY + leverH / 2 - 1.5, leverW - 8, 3);
    });
    ctx.restore();
  }

  drawExit() {
    const ctx = this.ctx, ex = this.exit, x = ex.x - this.cameraX, y = this.floorY - ex.height;
    const openProg = Math.max(0, Math.min(1, ex.shutterProgress));
    if (openProg > 0.02) {
      const openH = ex.height * openProg, openTop = y + (ex.height - openH);
      ctx.save();
      const grad = ctx.createLinearGradient(x, openTop, x, this.floorY);
      grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(1, 'rgba(215,235,255,0.92)');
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
      grad.addColorStop(0, `rgba(255,255,255,${0.55 * openProg})`); grad.addColorStop(1, 'rgba(180,220,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.moveTo(x, doorTop); ctx.lineTo(x + ex.width, doorTop); ctx.lineTo(x + ex.width, this.floorY); ctx.lineTo(rayLeft, this.floorY); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  drawDiary() {
    if (!this.diary.visible || this.diary.collected) return;
    const img = this.assets.hokokusho;
    if (!img.complete || !img.naturalWidth) return;
    const sx = this.diary.x - this.cameraX, bob = Math.sin(performance.now() * 0.005) * 6;
    const w = 92, h = w * (img.naturalHeight / img.naturalWidth);
    this.ctx.save();
    this.ctx.shadowColor = '#e2c340'; this.ctx.shadowBlur = 18;
    this.ctx.drawImage(img, sx - w / 2, this.floorY - h - 18 + bob, w, h);
    this.ctx.restore();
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

  drawCompletedBadge(ctx, cx, cy, radius) {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2); ctx.fillStyle = '#d84550'; ctx.fill();
    ctx.translate(cx, cy + 1); const s = radius / 36; ctx.scale(s, s); ctx.fillStyle = '#ffffff';
    const rx = -19, ry = -2, rw = 9, rh = 19, rr = 2.5;
    ctx.beginPath();
    ctx.moveTo(rx+rr,ry); ctx.lineTo(rx+rw-rr,ry); ctx.quadraticCurveTo(rx+rw,ry,rx+rw,ry+rr);
    ctx.lineTo(rx+rw,ry+rh-rr); ctx.quadraticCurveTo(rx+rw,ry+rh,rx+rw-rr,ry+rh);
    ctx.lineTo(rx+rr,ry+rh); ctx.quadraticCurveTo(rx,ry+rh,rx,ry+rh-rr);
    ctx.lineTo(rx,ry+rr); ctx.quadraticCurveTo(rx,ry,rx+rr,ry); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-7,-2); ctx.lineTo(-2,-13); ctx.quadraticCurveTo(0,-19,4.5,-18.5);
    ctx.quadraticCurveTo(8,-18,7.5,-12); ctx.lineTo(6,-4); ctx.lineTo(15.5,-4);
    ctx.quadraticCurveTo(20,-4,19.5,0.5); ctx.lineTo(17.5,12.5);
    ctx.quadraticCurveTo(16.8,17,12,17); ctx.lineTo(-4.5,17); ctx.quadraticCurveTo(-7,17,-7,14); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  drawInspectIcon() {
    const img = this.assets.kiken, hasImg = img && img.complete && img.naturalWidth > 0;
    const baseW = 92, aspect = hasImg ? (img.naturalHeight / img.naturalWidth) : 0.88;
    for (const pt of this.inspectPoints) {
      const sx = pt.x - this.cameraX;
      if (sx < -150 || sx > this.width + 150) continue;
      const sc = (pt === this.activeInspectTarget) ? 1.08 : 1.0;
      if (pt.completed) this.drawCompletedBadge(this.ctx, sx, pt.y, 42 * sc);
      else if (hasImg) { const w = baseW * sc, h = w * aspect; this.ctx.drawImage(img, sx - w/2, pt.y - h/2, w, h); }
    }
  }

  drawInspectPrompt() {
    if (!this.activeInspectTarget || this.dialogue.active || this.minigameActive || this.busy || this.isStageClear) return;
    const pt = this.activeInspectTarget, isChecked = !!pt.completed;
    const img = this.assets.kiken;
    const iconH = isChecked ? 42*1.08*2 : ((img&&img.complete&&img.naturalWidth)?92*1.08*(img.naturalHeight/img.naturalWidth):86);
    const screenX = pt.x - this.cameraX, anchorY = pt.y - iconH/2 - 12;
    const text = isChecked ? 'CHECKED' : 'CHECK', fill = isChecked ? '#d84550' : '#e2c340', tCol = isChecked ? '#ffffff' : '#111827';
    const boxW = isChecked ? 160 : 136, boxH = 44, pH = 10, r = 10;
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

  drawDarknessAndLight() {
    const visibility = Math.max(this.lightProgress, this.flashCharge.visionAlpha * 0.92);
    const dark = Math.max(0, 0.78 * (1 - visibility));
    if (dark <= 0.01) return;
    if (!this.darkCanvas) {
      this.darkCanvas = document.createElement('canvas');
      this.darkCanvas.width = this.width; this.darkCanvas.height = this.height;
    }
    const d = this.darkCanvas.getContext('2d');
    d.globalCompositeOperation = 'source-over';
    d.clearRect(0, 0, this.width, this.height);
    d.fillStyle = `rgba(6, 10, 20, ${dark})`;
    d.fillRect(0, 0, this.width, this.height);
    d.globalCompositeOperation = 'destination-out';
    const hx = this.player.bulbWorldX - this.cameraX, hy = this.player.bulbWorldY;
    const r = 210 + this.flashCharge.value * 85 + Math.sin(this.player.glowPulse) * 4;
    const grad = d.createRadialGradient(hx, hy, r * 0.65, hx, hy, r);
    grad.addColorStop(0, 'rgba(0,0,0,1)'); grad.addColorStop(0.7, 'rgba(0,0,0,0.92)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
    d.fillStyle = grad; d.beginPath(); d.arc(hx, hy, r, 0, Math.PI * 2); d.fill();
    this.ctx.drawImage(this.darkCanvas, 0, 0);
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
  window.stage5Game = new Stage5Game();
});
