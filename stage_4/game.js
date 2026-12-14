try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 4 [音響実験区画: リズム・聴力検査タスク & 遠くから反響する声]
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

  playEchoPulse() {
    // Muffled distant low-pass echoing chime for faraway real-world voices
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);
      filter.connect(this.ctx.destination);

      [0, 0.28, 0.6].forEach((delay, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(310 - idx * 24, now + delay);
        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.linearRampToValueAtTime((0.14 - idx * 0.04) * this.seVolume, now + delay + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.42);
        osc.connect(gain); gain.connect(filter);
        osc.start(now + delay); osc.stop(now + delay + 0.45);
      });
    } catch (e) {}
  }

  playHearingBeep(freq = 880, good = true) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = good ? 'sine' : 'sawtooth';
      osc.frequency.setValueAtTime(good ? freq : 165, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16 * this.seVolume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (good ? 0.16 : 0.22));
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.24);
    } catch (e) {}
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

class Stage4Game {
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
      deskLab: this.loadImage(PARTS + 'desk_lab.png'),
      machine1: this.loadImage(PARTS + 'machine1_front.png'),
      machineServer: this.loadImage(PARTS + 'machine_server_front.png'),
      generatorCore: this.loadImage(PARTS + 'generator_core.png'),
      tankMonster1: this.loadImage(PARTS + 'tank_monster_1.png'),
      tankNotMonster1: this.loadImage(PARTS + 'tank_notmonster_1.png'),
      tankMonster2: this.loadImage(PARTS + 'tank_monster_2.png'),
      tankNotMonster2: this.loadImage(PARTS + 'tank_notmonster_2.png'),
      capsulePod: this.loadImage(PARTS + 'capsule_pod.png'),
      capsuleMonster: this.loadImage(PARTS + 'monster_change_capsule_pod.png'),
      melt1: this.loadImage(PARTS + 'melt1.png'),
      melt2: this.loadImage(PARTS + 'melt2.png'),
      cameraSec: this.loadImage(PARTS + 'camera_security.png'),
      window: this.loadImage(PARTS + 'wall_window.png'),
      whiteboard: this.loadImage(PARTS + 'wall_whiteboard.png'),
      // Shared Stage 1 UI
      kiken: this.loadImage(S1 + 'stage_1/kiken.png'),
      hokokusho: this.loadImage(S1 + 'stage_1/hokokusho.png'),
      flashText: this.loadImage(S1 + 'stage_1/flash.png'),
      messageBox2: this.loadImage(S1 + 'stage_1/message_box_2.png'),
      miniGame1: this.loadImage(S1 + 'stage_1/mini_game1.png'),
      miniGame4: this.loadImage(S1 + 'stage_1/mini_game4.png'),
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

    this.stageWidth = 6780;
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
    this.player = { x: 260, speed: 6.5, facing: 1, isMoving: false, wasMoving: false, bulbWorldX: 0, bulbWorldY: 0, glowPulse: 0 };
    this.anim = { fps: 9, timer: 0, frame: 0 };
    this.cameraX = 0;
    this.honeImg = this.loadImage('../hone.png');
    this.honeTimer = 0;

    // Shared Stage 3+ Hold-to-Charge FLASH
    this.flashCharge = { holding: false, keyLocked: false, value: 0, lastSound: 0, visionAlpha: 0, whiteAlpha: 0, textTimer: 0, shake: 0 };

    // Acoustic ripples & muffled echoing voices from afar
    this.echoRipples = [];
    this.echoTriggers = [
      { x: 1100, fired: false, text: '「……おじいちゃん……！ 聞こえる……！？」' },
      { x: 2800, fired: false, text: '「だれか……！ 救急車呼んで……！」' },
      { x: 4550, fired: false, text: '「……しっかりして……！ もうすぐ来るから……！」' }
    ];
    this.echoBannerTimer = 0;

    // Breaker Box with 3 movable #e2c340 levers
    this.breaker = { x: 4920, y: 585, w: 220, h: 236, isOn: false, leverProgress: 0 };

    this.isPowerOn = false;
    this.lightProgress = 0;
    this.exit = { x: 6220, width: 488 * this.exitScale, height: 805 * this.exitScale, shutterProgress: 0, wasNear: false };
    this.audioLog = { x: 6020, visible: false, collected: false };

    this.busy = false;
    this.isStageClear = false;
    this.stageReady = false;
    this.activeInspectTarget = null;

    // 3 Tasks: Hearing/Rhythm Test + Signal Align + Power Charge Breaker
    this.inspectPoints = [
      {
        id: 'acoustic_hearing_1',
        x: 1468,
        y: 620,
        radius: 250,
        name: '音の検査マシン',
        taskType: 'hearing',
        completed: false,
        text: 'よし、ばっちり<ruby>合<rt>あ</rt></ruby>ったぞ！ ……でも、さっきの「おじいちゃん」って<ruby>声<rt>こえ</rt></ruby>、どこから<ruby>聞<rt>き</rt></ruby>こえたんだ……？',
        en: 'Nice, nailed the timing! ...Wait, where did that voice calling "Grandpa" come from...?',
        tachie: 'komari'
      },
      {
        id: 'acoustic_server',
        x: 3630,
        y: 620,
        radius: 260,
        name: '音の機械',
        taskType: 'signal',
        completed: false,
        text: '<ruby>直<rt>なお</rt></ruby>ったぞ！ ……あれ？ サイレンみたいな<ruby>音<rt>おと</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ってるな。<ruby>外<rt>そと</rt></ruby>でなにかあったのか？',
        en: 'Fixed it! ...Huh? There is a siren-like sound recorded. Did something happen outside?',
        tachie: 'ikari2'
      },
      {
        id: 'acoustic_breaker',
        x: 4920,
        y: 585,
        radius: 240,
        name: '第4区画メインブレーカー',
        taskType: 'hearing',
        completed: false,
        text: 'ブレーカーを<ruby>復旧<rt>ふっきゅう</rt></ruby>した！<ruby>照明<rt>しょうめい</rt></ruby>が<ruby>戻<rt>もど</rt></ruby>り、<ruby>出口<rt>でぐち</rt></ruby>のロックも<ruby>解除<rt>かいじょ</rt></ruby>されたぞ！……ん？<ruby>水槽<rt>すいそう</rt></ruby>の<ruby>中<rt>なか</rt></ruby>が……',
        en: 'Breaker restored! The lights are back and the exit is unlocked! ...Wait, what happened inside the tanks?!',
        tachie: 'aseri'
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
          { text: 'ふむ……ここは<ruby>音響<rt>おんきょう</rt></ruby><ruby>実験<rt>じっけん</rt></ruby>の<ruby>区画<rt>くかく</rt></ruby>だな。なんだか<ruby>遠<rt>とお</rt></ruby>くからくぐもった<ruby>声<rt>こえ</rt></ruby>が<ruby>反響<rt>はんきょう</rt></ruby>している……', en: 'Hmm... This is the acoustic lab sector. Muffled voices seem to be echoing from far away...', tachie: 'komari' },
          { text: '<ruby>装置<rt>そうち</rt></ruby>を<ruby>点検<rt>てんけん</rt></ruby>しながら<ruby>奥<rt>おく</rt></ruby>のブレーカーを<ruby>復旧<rt>ふっきゅう</rt></ruby>させよう！', en: 'Let us inspect the equipment and restore the breaker further ahead!', tachie: 'tujou' }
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
      el.textContent = this.audioLog.collected
        ? '電源復旧完了！右端の出口から次の区画へ進め'
        : '電源復旧完了！落ちている「病院のカルテ」を拾って出口へ向かえ';
    } else {
      el.textContent = '音響装置とブレーカーを点検し、通信ノイズの原因を突き止めて電源を復旧せよ';
    }
  }

  triggerEchoVoice(text, worldX) {
    this.audio.playEchoPulse();
    this.echoRipples.push({ x: worldX, y: 420, r: 30, alpha: 0.9 });
    this.echoRipples.push({ x: worldX, y: 420, r: 90, alpha: 0.65 });
    const ov = document.getElementById('echoVoiceOverlay');
    const tx = document.getElementById('echoVoiceText');
    if (ov && tx) {
      tx.textContent = text;
      ov.classList.add('show');
      this.echoBannerTimer = 3.2;
    }
  }

  // ===================== Shared FLASH Charge =====================
  setupFlashChargeUI() {
    const btn = document.getElementById('flashChargeBtn');
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); e.preventDefault();
      this.startFlashCharge();
    });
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
    if (this.flashCharge.value >= 0.45) {
      this.releaseFlash(false);
    } else {
      this.flashCharge.value = 0;
      const fill = document.getElementById('flashChargeFill');
      if (fill) fill.style.width = '0%';
    }
  }

  releaseFlash(fromHold = false) {
    const fc = this.flashCharge;
    fc.holding = false; this.audio.stop('flashCharge');
    fc.keyLocked = fromHold;
    fc.value = 0;
    fc.visionAlpha = 1.0;
    fc.whiteAlpha = 0.78;
    fc.textTimer = 1.1;
    fc.shake = 14;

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
      if (this.audioLog) this.audioLog.visible = true;
      const bt = this.inspectPoints.find((p) => p.id === 'acoustic_breaker');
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
          span.className = 'tw-char';
          span.textContent = ch;
          parent.appendChild(span);
          spans.push({ el: span, char: ch });
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === 'RUBY') {
          const span = document.createElement('span');
          span.className = 'tw-char';
          span.appendChild(node.cloneNode(true));
          parent.appendChild(span);
          spans.push({ el: span, char: node.textContent || '漢' });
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
      const useInfoBox = item.box === 'info' || item.speaker === 'SYSTEM' || item.speaker === '病院のカルテ' || item.speaker === '報告書①' || item.speaker === '報告書②' || item.speaker === '研究員のメモ';
      if (box) box.classList.toggle('is-info-box', useInfoBox);
      if (bgImg) bgImg.src = useInfoBox ? (S1 + 'stage_1/message_box_2.png') : (S1 + 'stage_1/message_box.png');

      document.getElementById('dialogueSpeaker').textContent = item.speaker || 'フラッシュ';
      const jpEl = document.getElementById('dialogueText');
      const enEl = document.getElementById('dialogueEnText');
      document.getElementById('tachieImg').src = `${S1}tachie/${item.tachie || 'tujou'}.png`;

      const jpSpans = this.buildTypewriterSpans(item.text || '', jpEl);
      const enSpans = this.buildTypewriterSpans(item.en || '', enEl);
      this.dialogue.jpSpans = jpSpans;
      this.dialogue.enSpans = enSpans;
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
        e.preventDefault();
        this.triggerInspect();
        return;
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
    document.getElementById('headerBtnItem').addEventListener('click', () => {
      document.getElementById('itemCardAudio4').classList.toggle('locked', !this.audioLog.collected);
      ov.classList.add('active');
    });
    document.getElementById('itemBtnBack').addEventListener('click', () => ov.classList.remove('active'));
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('active'); });

    document.getElementById('itemCardReport1').addEventListener('click', () => {
      ov.classList.remove('active');
      this.startDialogue([
        { speaker: '報告書①', text: '『いきなりブレーカーが<ruby>落<rt>お</rt></ruby>ち、<ruby>研究所<rt>けんきゅうじょ</rt></ruby>は<ruby>大<rt>だい</rt></ruby>パニックです。<ruby>助<rt>たす</rt></ruby>けて、だれか、このままじゃ……』', en: '"Suddenly the breaker tripped and the lab is in total panic. Somebody help, at this rate..."', tachie: 'komari', box: 'info' }
      ]);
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
      this.startDialogue([
        { speaker: '研究員のメモ', text: '『もうここはダメなのかもしれない。<ruby>目<rt>め</rt></ruby>が<ruby>霞<rt>かす</rt></ruby>んで、<ruby>仲間<rt>なかま</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>さえ<ruby>見<rt>み</rt></ruby>えなくなってきた。<ruby>誰<rt>だれ</rt></ruby>か……まだそこにいるのか……』', en: '"Maybe this place is finished. My sight is blurring... I cannot even see my colleagues\' faces anymore. Is anyone still out there...?"', tachie: 'kanasi', box: 'info' }
      ]);
    });
    document.getElementById('itemCardAudio4').addEventListener('click', () => {
      if (!this.audioLog.collected) return;
      ov.classList.remove('active');
      this.startDialogue([
        { speaker: '病院のカルテ', text: '【<ruby>診察記録<rt>しんさつきろく</rt></ruby>】<ruby>所見<rt>しょけん</rt></ruby>：<ruby>アルツハイマー型認知症<rt>あるつはいまーがたにんちしょう</rt></ruby>の<ruby>進行<rt>しんこう</rt></ruby>。<ruby>最近<rt>さいきん</rt></ruby>の<ruby>記憶<rt>きおく</rt></ruby>の<ruby>欠落<rt>けつらく</rt></ruby>が<ruby>顕著<rt>けんちょ</rt></ruby>で、ご<ruby>家族<rt>かぞく</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>や<ruby>名前<rt>なまえ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れる<ruby>場面<rt>ばめん</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えている。', en: '[Medical Chart] Findings: Progressive Alzheimer\'s dementia. Severe loss of recent memory; increasingly forgetting family members\' faces and names.', tachie: 'komari', box: 'info' }
      ]);
    });
  }

  setupClear() {
    document.getElementById('clearBtnNext').addEventListener('click', () => { window.location.href = '../stage_5/index.html'; });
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
    if (target.id === 'acoustic_breaker' || target.taskType === 'breaker_push') this.initBreakerPushGame(body);
    else if (target.taskType === 'hearing') this.initHearingGame(body);
    else this.initSignalGame(body);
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
      if (target.id === 'acoustic_breaker') {
        this.breaker.isOn = true;
        this.isPowerOn = true;
        this.audioLog.visible = true;
        this.audio.play('chime');
      }
      this.updateGoalHud();
      this.startDialogue([
        { speaker: 'フラッシュ', text: target.text, en: target.en, tachie: target.tachie || 'tujou', box: 'info' }
      ]);
    }, 1450);
  }

  // Stage 4 Signature Task: Mini-Game 5 (mini_game5.png + stop1.png / stop2.png — 4 hits in yellow zone!)
  initHearingGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage timing-game-stage">
        <img src="${PARTS}mini_game5.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="hearingCloseBtn" class="signal-close-btn">✕</button>
        <div id="hearingCount" class="timing-counter">0/4</div>
        <div class="timing-track-area">
          <div id="hearingPulseBar" class="timing-red-bar" style="left: 10%;"></div>
        </div>
        <div id="hearingRespondBtn" class="timing-stop-btn" role="button" title="黄色のゾーンでSTOP! (Space)">
          <img src="${PARTS}stop1.png" alt="STOP" class="timing-stop-img is-up" draggable="false">
          <img src="${PARTS}stop2.png" alt="STOP" class="timing-stop-img is-down" draggable="false">
        </div>
        <div id="signalClearOverlay" class="signal-clear-overlay"><img src="${S1}stage_1/mini_game_clear.png" class="signal-clear-img" draggable="false"></div>
      </div>`;

    container.querySelector('#hearingCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const bar = container.querySelector('#hearingPulseBar');
    const countEl = container.querySelector('#hearingCount');
    const btn = container.querySelector('#hearingRespondBtn');

    let pos = 10, dir = 1, hits = 0, speed = 82, pauseTimer = 0;
    const TARGET_HITS = 4;
    const freqs = [660, 880, 1046, 1320];
    let raf = null, lastTs = performance.now();

    const respond = () => {
      if (!this.currentMinigame || this.currentMinigame.completed || pauseTimer > 0) return;
      btn.classList.add('pressed');
      pauseTimer = 0.24;
      // Yellow zone on mini_game5.png sits at roughly 39%..61% of the white bar
      if (pos >= 39 && pos <= 61) {
        this.audio.playHearingBeep(freqs[hits % freqs.length], true);
        hits++;
        speed += 16;
        countEl.textContent = `${hits}/${TARGET_HITS}`;
        if (hits >= TARGET_HITS) this.onMinigameComplete();
      } else {
        this.audio.playHearingBeep(160, false);
      }
    };
    const releaseBtn = () => btn.classList.remove('pressed');

    btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); respond(); });
    window.addEventListener('pointerup', releaseBtn);
    window.addEventListener('pointercancel', releaseBtn);
    const onKD = (e) => { if (this.minigameActive && !e.repeat && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); respond(); } };
    const onKU = (e) => { if (e.code === 'Space' || e.code === 'Enter') releaseBtn(); };
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);

    const anim = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (!this.currentMinigame.completed) {
        if (pauseTimer > 0) {
          pauseTimer = Math.max(0, pauseTimer - dt);
        } else {
          pos += dir * speed * dt;
          if (pos >= 96) { pos = 96; dir = -1; }
          else if (pos <= 4) { pos = 4; dir = 1; }
          bar.style.left = `${pos}%`;
        }
      }
      if (this.minigameActive) raf = requestAnimationFrame(anim);
    };
    raf = requestAnimationFrame(anim);
    this.minigameCleanup = () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointerup', releaseBtn);
      window.removeEventListener('pointercancel', releaseBtn);
      window.removeEventListener('keydown', onKD);
      window.removeEventListener('keyup', onKU);
    };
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
      { hex: '#d84550', freq: 523.25 },
      { hex: '#e2c340', freq: 659.25 },
      { hex: '#407cc0', freq: 783.99 },
      { hex: '#ffffff', freq: 1046.5 }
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
        this.audio.playHearingBeep(c.freq, true);
        timers.push(setTimeout(() => pad.classList.remove('lit'), 240));
        if (idx === seq[step]) {
          step++;
          if (step >= seq.length) this.onMinigameComplete();
        } else {
          pad.classList.add('wrong');
          this.audio.playHearingBeep(155, false);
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
          this.audio.playHearingBeep(colors[padIdx].freq, true);
          timers.push(setTimeout(() => pads[padIdx].classList.remove('lit'), 340));
        }, 420 + i * 520));
      });
      timers.push(setTimeout(() => { playingSeq = false; }, 420 + seq.length * 520));
    };
    playSequence();
    this.minigameCleanup = () => { timers.forEach((t) => clearTimeout(t)); };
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

    if (this.echoBannerTimer > 0) {
      this.echoBannerTimer -= dt;
      if (this.echoBannerTimer <= 0) {
        const ov = document.getElementById('echoVoiceOverlay');
        if (ov) ov.classList.remove('show');
      }
    }
    for (let i = this.echoRipples.length - 1; i >= 0; i--) {
      this.echoRipples[i].r += dt * 260;
      this.echoRipples[i].alpha -= dt * 0.45;
      if (this.echoRipples[i].alpha <= 0) this.echoRipples.splice(i, 1);
    }

    if (this.isPowerOn && this.lightProgress < 1) this.lightProgress = Math.min(1, this.lightProgress + dt * 1.4);

    const blocked = !this.stageReady || this.isStageClear || this.dialogue.active || this.minigameActive || this.busy;
    if (!blocked) {
      let dir = 0;
      if (this.keys.w) dir += 1;
      if (this.keys.a) dir -= 1;
      this.player.isMoving = dir !== 0;
      if (dir) {
        this.player.x = Math.max(80, Math.min(this.stageWidth - 100, this.player.x + dir * this.player.speed));
        this.player.facing = dir;
      }
      // Trigger distant muffled voices as player advances
      for (const et of this.echoTriggers) {
        if (!et.fired && Math.abs(this.player.x - et.x) < 110) {
          et.fired = true;
          this.triggerEchoVoice(et.text, et.x);
        }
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

    if (this.audioLog.visible && !this.audioLog.collected && Math.abs(this.player.x - this.audioLog.x) < 85 && !blocked) {
      this.audioLog.collected = true;
      this.updateGoalHud();
      this.startDialogue([
        { speaker: '病院のカルテ', text: '【<ruby>診察記録<rt>しんさつきろく</rt></ruby>】<ruby>所見<rt>しょけん</rt></ruby>：<ruby>アルツハイマー型認知症<rt>あるつはいまーがたにんちしょう</rt></ruby>の<ruby>進行<rt>しんこう</rt></ruby>。<ruby>最近<rt>さいきん</rt></ruby>の<ruby>記憶<rt>きおく</rt></ruby>の<ruby>欠落<rt>けつらく</rt></ruby>が<ruby>顕著<rt>けんちょ</rt></ruby>で、ご<ruby>家族<rt>かぞく</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>や<ruby>名前<rt>なまえ</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れる<ruby>場面<rt>ばめん</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えている。', en: '[Medical Chart] Findings: Progressive Alzheimer\'s dementia. Severe loss of recent memory; increasingly forgetting family members\' faces and names.', tachie: 'komari', box: 'info' },
        { text: '……<ruby>病院<rt>びょういん</rt></ruby>のカルテ？ なぜこんなものが<ruby>私<rt>わたし</rt></ruby>の<ruby>研究所<rt>けんきゅうじょ</rt></ruby>に<ruby>落<rt>お</rt></ruby>ちているのだ……？', en: '...A hospital medical chart? Why on earth is something like this lying in my laboratory...?', tachie: 'kanasi' },
        { speaker: 'SYSTEM', text: '【<ruby>病院<rt>びょういん</rt></ruby>のカルテ】が ITEM に<ruby>追加<rt>ついか</rt></ruby>されました。', en: '[Medical Chart] was added to your ITEM.', tachie: 'komari', box: 'info' }
      ]);
    }

    const exitCX = this.exit.x + this.exit.width / 2;
    const isNearExit = this.isPowerOn && Math.abs(this.player.x - exitCX) < 460;
    if (isNearExit !== this.exit.wasNear) { if (isNearExit) this.audio.play('shutter'); this.exit.wasNear = isNearExit; }
    const targetOpen = isNearExit ? 0.88 : 0.0;
    if (this.exit.shutterProgress < targetOpen) this.exit.shutterProgress = Math.min(targetOpen, this.exit.shutterProgress + dt * 1.5);
    else if (this.exit.shutterProgress > targetOpen) this.exit.shutterProgress = Math.max(targetOpen, this.exit.shutterProgress - dt * 1.8);

    if (this.exit.shutterProgress > 0.6 && this.player.x >= exitCX - 30 && !this.isStageClear) {
      this.isStageClear = true; try { const prev = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0; if (4 > prev) localStorage.setItem('flashHeadClearedStage', '4'); } catch (e) {}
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

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const sx = this.flashCharge.shake > 0 ? (Math.random() - 0.5) * this.flashCharge.shake : 0;
    const sy = this.flashCharge.shake > 0 ? (Math.random() - 0.5) * this.flashCharge.shake : 0;
    ctx.save();
    ctx.translate(sx, sy);

    const ceilY = 148;
    const floorTopY = this.floorY - 22;

    // 1. Acoustic Lab Wall (UNDER floor)
    ctx.fillStyle = '#36659e';
    ctx.fillRect(0, this.stageOffsetY, this.width, this.floorY - this.stageOffsetY);

    ctx.save();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.16)';
    ctx.lineWidth = 3;
    for (let wx = 480; wx < this.stageWidth; wx += 480) {
      const sxLine = wx - this.cameraX;
      if (sxLine < -10 || sxLine > this.width + 10) continue;
      ctx.beginPath(); ctx.moveTo(sxLine, ceilY); ctx.lineTo(sxLine, floorTopY); ctx.stroke();
    }
    ctx.restore();

    // Wall fixtures
    this.drawImg(this.assets.window, 660, 205, 280, 180);
    this.drawImg(this.assets.whiteboard, 4780, 215, 280, 200);
    this.drawImg(this.assets.cameraSec, 1400, ceilY + 2, 150, 111);
    this.drawImg(this.assets.cameraSec, 3560, ceilY + 2, 150, 111);

    const lightImg = this.isPowerOn ? this.assets.ceilingLightOn : this.assets.ceilingLightOff;
    [620, 2540, 4240, 5400].forEach((lx) => this.drawImg(lightImg, lx, ceilY, 440, 48));

    // Under-floor grounded props (0.8x reference scale, ZERO overlap!)
    const tank1Img = this.isPowerOn ? this.assets.tankNotMonster1 : this.assets.tankMonster1;
    const tank2Img = this.isPowerOn ? this.assets.tankNotMonster2 : this.assets.tankMonster2;
    const capImg = this.isPowerOn ? this.assets.capsuleMonster : this.assets.capsulePod;

    this.drawImg(this.assets.doorEntrance, 80, floorTopY + 14 - 583, 345, 583);
    this.drawImg(this.assets.deskLab, 660, floorTopY + 22 - 295, 290, 295);
    this.drawImg(tank1Img, 1860, floorTopY + 8 - 569, 379, 569);
    this.drawImg(capImg, 2380, floorTopY + 20 - 615, 781, 615);
    this.drawImg(tank2Img, 4110, floorTopY + 8 - 583, 577, 583);
    this.drawBreakerBox();
    this.drawExit();

    // Echoing soundwave ripples on wall
    for (const rp of this.echoRipples) {
      ctx.save();
      ctx.strokeStyle = `rgba(191, 219, 254, ${Math.max(0, rp.alpha)})`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(rp.x - this.cameraX, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Floor Layer (parts/floor.png)
    const fl = this.assets.floor;
    if (fl && fl.complete && fl.naturalWidth > 0) ctx.drawImage(fl, -this.cameraX, floorTopY, this.stageWidth + 200, 220);
    else { ctx.fillStyle = '#141923'; ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY); }

    // Liquefied puddles on floorTopY after power (only against contrasting surfaces, never yellow capsules)
    if (this.isPowerOn) this.drawMeltPuddles(floorTopY);

    // 3. Above-Floor Layer: ONLY allowed parts [machine1, machine_server, generator_core] + collectibles + icons + Flash!
    this.drawImg(this.assets.machine1, 1230, this.floorY - 630, 475, 630);
    this.drawImg(this.assets.machineServer, 3300, this.floorY - 620, 661, 620);
    this.drawImg(this.assets.generatorCore, 5220, this.floorY + 16 - 580, 600, 580);

    this.drawAudioLog();
    this.drawInspectIcon();
    this.drawPlayer();

    // 4. Dimmed Atmosphere + Head Glow + FLASH Reveal
    this.drawDarknessAndLight();
    this.drawInspectPrompt();
    this.drawFlashOverlay();

    ctx.restore();
  }

  drawMeltPuddles(floorTopY) {
    const puddles = [
      { img: this.assets.melt1, x: 2050, w: 230 },
      { img: this.assets.melt2, x: 4390, w: 260 },
      { img: this.assets.melt1, x: 4920, w: 210 }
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
    const sx = b.x - this.cameraX - b.w / 2;
    const sy = b.y - b.h / 2;
    if (sx < -300 || sx > this.width + 300) return;
    if (this.assets.breakerBox.complete && this.assets.breakerBox.naturalWidth > 0) {
      this.ctx.drawImage(this.assets.breakerBox, sx, sy, b.w, b.h);
    }
    const ctx = this.ctx;
    ctx.save();
    const slotCenters = [0.27, 0.50, 0.73];
    const leverW = b.w * 0.135, leverH = b.h * 0.175;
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

  drawAudioLog() {
    if (!this.audioLog.visible || this.audioLog.collected) return;
    const img = this.assets.hokokusho;
    if (!img.complete || !img.naturalWidth) return;
    const sx = this.audioLog.x - this.cameraX, bob = Math.sin(performance.now() * 0.005) * 6;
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
    const hx = this.player.bulbWorldX - this.cameraX;
    const hy = this.player.bulbWorldY;
    const r = 210 + this.flashCharge.value * 85 + Math.sin(this.player.glowPulse) * 4;
    const grad = d.createRadialGradient(hx, hy, r * 0.65, hx, hy, r);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.7, 'rgba(0,0,0,0.92)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    d.fillStyle = grad;
    d.beginPath(); d.arc(hx, hy, r, 0, Math.PI * 2); d.fill();

    this.ctx.drawImage(this.darkCanvas, 0, 0);
  }

  drawFlashOverlay() {
    const fc = this.flashCharge;
    const ctx = this.ctx;
    if (fc.whiteAlpha > 0.01) {
      ctx.save(); ctx.fillStyle = `rgba(255,255,255,${fc.whiteAlpha})`; ctx.fillRect(0, 0, this.width, this.height); ctx.restore();
    }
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
  window.stage4Game = new Stage4Game();
});
