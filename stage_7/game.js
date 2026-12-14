try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 7 [非常隔離廊下: 黒い影からの逃走・加速パネル & FLASH撃退]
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
      cameraShutter: new Audio('../SE/カメラのシャッター3.mp3'),
      alarm: new Audio('../SE/警報が鳴る.mp3')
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
      osc.type = 'triangle'; osc.frequency.setValueAtTime(85, now); osc.frequency.exponentialRampToValueAtTime(28, now + 0.07);
      gain.gain.setValueAtTime(0.06 * this.seVolume, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.connect(gain); gain.connect(this.ctx.destination); osc.start(now); osc.stop(now + 0.08);
    } catch (e) {}
  }
  playHeartbeat(intensity = 0.5) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [0, 0.16].forEach((d, i) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(i === 0 ? 58 : 48, now + d);
        osc.frequency.exponentialRampToValueAtTime(26, now + d + 0.12);
        gain.gain.setValueAtTime((0.16 + intensity * 0.14) * this.seVolume, now + d);
        gain.gain.exponentialRampToValueAtTime(0.001, now + d + 0.14);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(now + d); osc.stop(now + d + 0.15);
      });
    } catch (e) {}
  }
  playBoostSE() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sawtooth'; osc.frequency.setValueAtTime(260, now); osc.frequency.exponentialRampToValueAtTime(920, now + 0.22);
      gain.gain.setValueAtTime(0.14 * this.seVolume, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain); gain.connect(this.ctx.destination); osc.start(now); osc.stop(now + 0.25);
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
  playAlarmBeeps() {
    this.play('alarm');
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

class Stage7Game {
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
      ceilingLightOff: this.loadImage(PARTS + 'ceiling_light_off.png'),
      tankBroken: this.loadImage(PARTS + 'tank_monster_broken.png'),
      capsuleMonster: this.loadImage(PARTS + 'monster_change_capsule_pod.png'),
      machine2: this.loadImage(PARTS + 'machine2.png'),
      machineServer: this.loadImage(PARTS + 'machine_server_front.png'),
      generatorCore: this.loadImage(PARTS + 'generator_core.png'),
      melt1: this.loadImage(PARTS + 'melt1.png'),
      melt2: this.loadImage(PARTS + 'melt2.png'),
      cautionSign: this.loadImage(PARTS + 'wall_sign_caution.png'),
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

    this.stageWidth = 6850;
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

    this.lastTime = performance.now();
    this.startStage();
    requestAnimationFrame((t) => this.loop(t));
  }

  loadImage(src) { const img = new Image(); img.src = src; return img; }

  initState() {
    this.player = { x: 680, baseSpeed: 7.2, boostTimer: 0, facing: 1, isMoving: false, wasMoving: false, bulbWorldX: 0, bulbWorldY: 0, glowPulse: 0 };
    this.anim = { fps: 10, timer: 0, frame: 0 };
    this.cameraX = 0;
    this.honeImg = this.loadImage('../hone.png');
    this.honeTimer = 0;

    this.flashCharge = { holding: false, keyLocked: false, value: 0, lastSound: 0, visionAlpha: 0, whiteAlpha: 0, textTimer: 0, shake: 0 };

    // Pursuing Black Liquid Wave Entity (visible right at start so player gets startled and fires FLASH!)
    this.shadow = {
      active: false,
      visible: true,
      x: 120,
      speed: 510,
      flashCount: 0,
      enraged: false,
      startDelay: 0,
      stunTimer: 0,
      pulse: 0
    };
    this.heartbeatTimer = 0;
    this.alarmFlashTimer = 0;
    this.caught = false;
    this.caughtFade = 0;

    this.exit = { x: 6260, width: 488 * this.exitScale, height: 805 * this.exitScale, shutterProgress: 0, wasNear: false };
    this.isStageClear = false;
    this.stageReady = false;
    // Cinematic opening camera: full view -> 4s later slow ease zoom-in -> hold -> slow zoom-out -> Flash reacts!
    this.introCam = { phase: 'wait', timer: 0, zoom: 1.0, focusX: 960, focusY: 540 };
    this.introAutoZoomTimer = null;
    this.introAlarmTimer = null;
  }

  hideSkipBtn() {
    const btn = document.getElementById('stage7SkipBtn');
    if (btn) btn.style.display = 'none';
  }

  skipIntroToChase() {
    if (this.introAutoZoomTimer) { clearTimeout(this.introAutoZoomTimer); this.introAutoZoomTimer = null; }
    if (this.introAlarmTimer) { clearTimeout(this.introAlarmTimer); this.introAlarmTimer = null; }
    this.stopTypewriter();
    this.dialogue.active = false;
    const dc = document.getElementById('dialogueContainer');
    if (dc) dc.classList.add('hidden');
    const ov = document.getElementById('stageTitleOverlay');
    if (ov) ov.classList.remove('show');
    this.introCam = { phase: 'done', timer: 0, zoom: 1.0, focusX: 960, focusY: 540 };
    this.alarmFlashTimer = 0;
    this.stageReady = true;
    this.shadow.active = true;
    this.hideSkipBtn();
    this.audio.init();
  }

  startStage() {
    const overlay = document.getElementById('stageTitleOverlay');
    const skipBtn = document.getElementById('stage7SkipBtn');
    const hasDiedBefore = (() => { try { return localStorage.getItem('flashHeadStage7Died') === '1'; } catch (e) { return false; } })();
    if (skipBtn) {
      skipBtn.style.display = hasDiedBefore ? 'block' : 'none';
      skipBtn.onclick = (e) => { e.stopPropagation(); this.skipIntroToChase(); };
    }

    this.audio.play('title');
    if (overlay) overlay.classList.add('show');

    let skipped = false;
    const proceed = () => {
      if (skipped) return;
      skipped = true;
      if (overlay) overlay.classList.remove('show');
      setTimeout(() => {
        if (this.introCam.phase === 'done') return;
        this.introCam = { phase: 'ready_tap', timer: 0, zoom: 1.0, focusX: 960, focusY: 540 };
        // Auto close-up 1 second after title card disappears
        this.introAutoZoomTimer = setTimeout(() => {
          if (this.introCam.phase === 'ready_tap') {
            this.introCam = { phase: 'zoom_in', timer: 1.1, zoom: 1.0, focusX: 960, focusY: 540 };
          }
        }, 1000);
      }, 250);
    };

    if (overlay) overlay.addEventListener('click', proceed, { once: true });
    window.addEventListener('keydown', (e) => {
      if (overlay && overlay.classList.contains('show') && (e.code === 'Space' || e.code === 'Enter')) proceed();
    }, { once: true });
    setTimeout(proceed, 2100);
  }

  resetStage() { location.reload(); }

  // ===================== Shared FLASH Charge (Knocks back & stuns shadow!) =====================
  setupFlashChargeUI() {
    const btn = document.getElementById('flashChargeBtn');
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this.startFlashCharge(); });
    window.addEventListener('pointerup', () => this.stopFlashCharge());
    window.addEventListener('pointercancel', () => this.stopFlashCharge());
  }
  startFlashCharge() {
    if (!this.stageReady || this.dialogue.active || this.caught || this.isStageClear) return;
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
    fc.visionAlpha = 1.0; fc.whiteAlpha = 0.82; fc.textTimer = 1.1; fc.shake = 18;
    const btn = document.getElementById('flashChargeBtn'); if (btn) btn.classList.remove('charging');
    const f = document.getElementById('flashChargeFill'); if (f) f.style.width = '0%';
    this.audio.playFlashBurst();
    this.honeTimer = 0.65;
    // Blind & flinch the black liquid wave with FLASH glare (then it gets enraged!)
    if (this.shadow.active) {
      this.shadow.flashCount++;
      this.shadow.x = Math.max(-220, this.shadow.x - 210);
      this.shadow.stunTimer = Math.max(0.7, 2.2 - this.shadow.flashCount * 0.6);
      this.shadow.enraged = true;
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
      const box = document.getElementById('dialogueBox'), bgImg = box ? box.querySelector('.dialogue-bg-img') : null;
      const useWarningBox = item.box === 'warning';
      const useInfoBox = item.box === 'info';
      if (box) box.classList.toggle('is-info-box', useInfoBox);
      if (bgImg) bgImg.src = useWarningBox ? (PARTS + 'message_box_3.png') : (useInfoBox ? (S1 + 'stage_1/message_box_2.png') : (S1 + 'stage_1/message_box.png'));
      document.getElementById('dialogueSpeaker').textContent = item.speaker || 'フラッシュ';
      const jpEl = document.getElementById('dialogueText'), enEl = document.getElementById('dialogueEnText');
      document.getElementById('tachieImg').src = `${S1}tachie/${item.tachie || 'aseri'}.png`;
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
      }, 34);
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
      if (this.introCam && this.introCam.phase === 'ready_tap') {
        this.audio.init();
        this.introCam.phase = 'zoom_in';
        this.introCam.timer = 1.1;
        this.audio.playHeartbeat(0.85);
        return;
      }
      if (this.dialogue.active) { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); this.advanceDialogue(); } return; }
      if (!this.stageReady || this.isStageClear || this.caught) return;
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
      if (e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #flashChargeBtn, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay')) return;
      if (this.introCam && this.introCam.phase === 'ready_tap') {
        this.audio.init();
        this.introCam.phase = 'zoom_in';
        this.introCam.timer = 1.1;
        this.audio.playHeartbeat(0.85);
        return;
      }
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

  setupClear() {
    document.getElementById('clearBtnNext').addEventListener('click', () => { window.location.href = '../stage_8/index.html'; });
    document.getElementById('clearBtnReset').addEventListener('click', () => this.resetStage());
  }

  // ===================== Update =====================
  update(dt) {
    this.player.glowPulse += dt * 5.0;
    this.shadow.pulse += dt * 6.5;
    if (this.alarmFlashTimer > 0) this.alarmFlashTimer = Math.max(0, this.alarmFlashTimer - dt);

    if (this.caught) {
      this.caughtFade = Math.min(1, this.caughtFade + dt * 1.4);
      if (this.caughtFade >= 1) this.resetStage();
      return;
    }

    // Cinematic opening camera: ready_tap -> slow zoom_in -> hold -> slow pullback -> Flash reacts!
    if (this.introCam.phase === 'ready_tap') {
      return;
    } else if (this.introCam.phase === 'zoom_in') {
      this.introCam.timer -= dt;
      const t = Math.max(0, Math.min(1, 1 - this.introCam.timer / 1.1));
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      this.introCam.zoom = 1.0 + 0.85 * ease;
      this.introCam.focusX = 960 + (210 - 960) * ease;
      this.introCam.focusY = 540 + (560 - 540) * ease;
      if (this.introCam.timer <= 0) {
        this.introCam.phase = 'hold';
        this.introCam.timer = 0.85;
      }
      return;
    } else if (this.introCam.phase === 'hold') {
      this.introCam.timer -= dt;
      if (this.introCam.timer <= 0) {
        this.introCam.phase = 'pullback';
        this.introCam.timer = 1.0;
      }
      return;
    } else if (this.introCam.phase === 'pullback') {
      this.introCam.timer -= dt;
      const t = Math.max(0, Math.min(1, 1 - this.introCam.timer / 1.0));
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      this.introCam.zoom = 1.85 - 0.85 * ease;
      this.introCam.focusX = 210 + (960 - 210) * ease;
      this.introCam.focusY = 560 + (540 - 560) * ease;
      if (this.introCam.timer <= 0) {
        this.introCam.phase = 'done';
        this.introCam.zoom = 1.0;
        this.introCam.focusX = 960;
        this.introCam.focusY = 540;
        this.stageReady = true;
        this.startDialogue([
          { text: 'なっ……なんだこの<ruby>黒<rt>くろ</rt></ruby>い<ruby>化<rt>ば</rt></ruby>け<ruby>物<rt>もの</rt></ruby>は！？', en: 'Wh-what is this black monster?!', tachie: 'aseri' }
        ], () => {
          // 2 red warning flashes + BEEP BEEP alarm!
          this.alarmFlashTimer = 0.85;
          this.audio.playAlarmBeeps();
          this.introAlarmTimer = setTimeout(() => {
            if (this.shadow.active) return;
            this.startDialogue([
              { speaker: 'WARNING', text: '『<ruby>恐怖<rt>きょうふ</rt></ruby>を<ruby>感知<rt>かんち</rt></ruby>　<ruby>恐怖<rt>きょうふ</rt></ruby>を<ruby>感知<rt>かんち</rt></ruby>』', en: '"FEAR DETECTED. FEAR DETECTED."', tachie: 'aseri', box: 'warning' },
              { speaker: 'WARNING', text: '『<ruby>従業員<rt>じゅうぎょういん</rt></ruby>は<ruby>速<rt>すみ</rt></ruby>やかに<ruby>避難<rt>ひなん</rt></ruby>せよ』', en: '"ALL PERSONNEL EVACUATE IMMEDIATELY."', tachie: 'aseri', box: 'warning' },
              { text: '<ruby>逃<rt>に</rt></ruby>げるぞ！！【FLASH】でひるませながら<ruby>右端<rt>みぎはし</rt></ruby>の<ruby>出口<rt>でぐち</rt></ruby>へ<ruby>走<rt>はし</rt></ruby>るんだ！！', en: 'Run!! Blind it with [FLASH] and sprint for the right exit!!', tachie: 'ikari1' }
            ], () => {
              this.shadow.active = true;
              this.hideSkipBtn();
            });
          }, 880);
        });
      }
      return;
    }

    const fc = this.flashCharge;
    if (fc.holding && !this.dialogue.active && !this.isStageClear) {
      fc.value = Math.min(1, fc.value + dt * 1.1);
      const fill = document.getElementById('flashChargeFill'); if (fill) fill.style.width = `${fc.value * 100}%`;
      const now = performance.now();
      
      if (fc.value >= 1) this.releaseFlash(true);
    }
    if (fc.visionAlpha > 0) fc.visionAlpha = Math.max(0, fc.visionAlpha - dt * 0.35);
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
        this.player.x = Math.max(80, Math.min(this.stageWidth - 100, this.player.x + dir * this.player.baseSpeed));
        this.player.facing = dir;
      }

      // Shadow Entity pursuit (waits 2.0s at the start before surging!)
      if (this.shadow.active) {
        if (this.shadow.startDelay > 0) {
          this.shadow.startDelay = Math.max(0, this.shadow.startDelay - dt);
        } else if (this.shadow.stunTimer > 0) {
          this.shadow.stunTimer = Math.max(0, this.shadow.stunTimer - dt);
        } else {
          const curShadowSpeed = this.shadow.speed + this.shadow.flashCount * 165;
          this.shadow.x += curShadowSpeed * dt;
        }
        const dist = this.player.x - this.shadow.x;
        const danger = Math.max(0, Math.min(1, 1 - dist / 1100));
        this.heartbeatTimer -= dt;
        if (this.heartbeatTimer <= 0) {
          this.audio.playHeartbeat(danger);
          this.heartbeatTimer = Math.max(0.38, 1.15 - danger * 0.72);
        }
        if (dist <= 68) {
          this.caught = true;
          try { localStorage.setItem('flashHeadStage7Died', '1'); } catch (e) {}
          this.flashCharge.shake = 26;
          this.audio.play('spark');
          return;
        }
      }
    } else {
      this.player.isMoving = false;
    }

    if (this.player.isMoving) {
      const fps = this.player.boostTimer > 0 ? 15 : this.anim.fps;
      this.anim.timer += dt;
      if (this.anim.timer >= 1 / fps) {
        this.anim.timer -= 1 / fps;
        this.anim.frame = (this.anim.frame + 1) % 8;
        if (this.anim.frame === 1 || this.anim.frame === 5) this.audio.playStep();
      }
    } else if (this.player.wasMoving) { this.anim.frame = 0; this.anim.timer = 0; }
    this.player.wasMoving = this.player.isMoving;

    const s = this.charScale, fb = this.frameBounds[this.anim.frame];
    this.player.bulbWorldX = this.player.x + (fb.ringX + this.bulbOffsetX - 480) * s * this.player.facing;
    this.player.bulbWorldY = this.floorY - (1250 - (fb.ringY + this.bulbOffsetY)) * s;

    const targetCam = Math.max(0, Math.min(this.stageWidth - this.width, this.player.x - 1020));
    this.cameraX += (targetCam - this.cameraX) * 0.14;

    // Emergency Exit opens automatically as Flash approaches!
    const exitCX = this.exit.x + this.exit.width / 2;
    const isNearExit = Math.abs(this.player.x - exitCX) < 520;
    if (isNearExit !== this.exit.wasNear) { if (isNearExit) this.audio.play('shutter'); this.exit.wasNear = isNearExit; }
    const targetOpen = isNearExit ? 0.9 : 0.0;
    if (this.exit.shutterProgress < targetOpen) this.exit.shutterProgress = Math.min(targetOpen, this.exit.shutterProgress + dt * 2.2);
    else if (this.exit.shutterProgress > targetOpen) this.exit.shutterProgress = Math.max(targetOpen, this.exit.shutterProgress - dt * 1.8);

    if (this.exit.shutterProgress > 0.5 && this.player.x >= exitCX - 40 && !this.isStageClear) {
      this.isStageClear = true; try { const prev = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0; if (7 > prev) localStorage.setItem('flashHeadClearedStage', '7'); } catch (e) {}
      this.shadow.active = false;
      this.audio.playClearFanfare();
      document.getElementById('stageClearOverlay').classList.add('active');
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
    if (this.introCam && this.introCam.zoom > 1.001) {
      const z = this.introCam.zoom;
      ctx.translate(this.width / 2, this.height / 2);
      ctx.scale(z, z);
      ctx.translate(-this.introCam.focusX, -this.introCam.focusY);
    }
    ctx.translate(sx, sy);

    const ceilY = 148, floorTopY = this.floorY - 22;

    // 1. Eerie Dark Crimson-Slate Corridor Wall
    ctx.fillStyle = '#241c2c';
    ctx.fillRect(0, this.stageOffsetY, this.width, this.floorY - this.stageOffsetY);

    ctx.save();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.lineWidth = 3;
    for (let wx = 480; wx < this.stageWidth; wx += 480) {
      const sxLine = wx - this.cameraX;
      if (sxLine < -10 || sxLine > this.width + 10) continue;
      ctx.beginPath(); ctx.moveTo(sxLine, ceilY); ctx.lineTo(sxLine, floorTopY); ctx.stroke();
    }
    ctx.restore();

    // Pulsing red emergency beacons
    const redPulse = 0.25 + 0.2 * Math.sin(performance.now() * 0.008);
    [1000, 2600, 4200, 5600].forEach((bx) => {
      const bScreen = bx - this.cameraX;
      if (bScreen < -300 || bScreen > this.width + 300) return;
      const g = ctx.createRadialGradient(bScreen, ceilY + 40, 10, bScreen, ceilY + 40, 260);
      g.addColorStop(0, `rgba(220, 38, 38, ${redPulse})`);
      g.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.fillStyle = g; ctx.fillRect(bScreen - 260, ceilY, 520, 320);
    });

    [1200, 2740, 4340].forEach((cx) => this.drawImgByHeight(this.assets.cautionSign, cx, 420, 150));
    [680, 2240, 3800, 5240].forEach((lx) => this.drawImgByHeight(this.assets.ceilingLightOff, lx, ceilY + 48, 48));

    // Under-floor props (100% natural aspect ratio)
    this.drawImgByHeight(this.assets.doorEntrance, 80, floorTopY + 14, 583);
    this.drawImgByHeight(this.assets.tankBroken, 620, floorTopY + 10, 593);
    this.drawImgByHeight(this.assets.machine2, 1860, floorTopY + 10, 649);
    this.drawImgByHeight(this.assets.capsuleMonster, 3220, floorTopY + 20, 615);
    this.drawImgByHeight(this.assets.machineServer, 4920, floorTopY + 12, 620);
    this.drawExit();

    // 2. Floor Layer
    const fl = this.assets.floor;
    if (fl && fl.complete && fl.naturalWidth > 0) ctx.drawImage(fl, -this.cameraX, floorTopY, this.stageWidth + 200, 220);
    else { ctx.fillStyle = '#141923'; ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY); }

    // 3. Above-Floor Layer: generator_core + Flash + Pursuing Black Liquid Wave!
    this.drawImgByHeight(this.assets.generatorCore, 2320, this.floorY + 16, 560);
    this.drawPlayer();
    this.drawShadowEntity();

    // 4. Darkness, Red Danger Vignette & FLASH Overlay
    this.drawDarknessAndDanger();
    this.drawFlashOverlay();

    // 2-pulse full-screen crimson alarm flash after "なんだこの黒い化け物は！？"
    if (this.alarmFlashTimer > 0) {
      const elapsed = 0.85 - this.alarmFlashTimer;
      const pulseA = Math.max(0, Math.sin((elapsed / 0.425) * Math.PI * 2));
      if (pulseA > 0.01) {
        ctx.save();
        ctx.fillStyle = `rgba(220, 38, 38, ${pulseA * 0.48})`;
        ctx.fillRect(0, 0, this.width, this.height);
        ctx.restore();
      }
    }

    if (this.caughtFade > 0) {
      ctx.save(); ctx.fillStyle = `rgba(0, 0, 0, ${this.caughtFade})`; ctx.fillRect(0, 0, this.width, this.height); ctx.restore();
    }
    ctx.restore();
  }

  drawBoostPads(floorTopY) {
    const ctx = this.ctx, t = performance.now() * 0.008;
    for (const pad of this.boostPads) {
      const px = pad.x - this.cameraX;
      if (px < -300 || px > this.width + 300) continue;
      ctx.save();
      ctx.fillStyle = '#1e293b'; ctx.fillRect(px, floorTopY - 4, pad.w, 16);
      ctx.strokeStyle = '#e2c340'; ctx.lineWidth = 3; ctx.strokeRect(px, floorTopY - 4, pad.w, 16);
      // Animated >>> chevrons
      for (let i = 0; i < 4; i++) {
        const cx = px + 36 + i * 48;
        const a = 0.4 + 0.6 * Math.abs(Math.sin(t - i * 0.8));
        ctx.strokeStyle = `rgba(250, 204, 21, ${a})`; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(cx - 10, floorTopY - 26); ctx.lineTo(cx + 6, floorTopY - 14); ctx.lineTo(cx - 10, floorTopY - 2); ctx.stroke();
      }
      ctx.restore();
    }
  }

  drawShadowEntity() {
    if (!this.shadow.visible && !this.shadow.active && !this.caught) return;
    const ctx = this.ctx;
    const frontX = this.shadow.x - this.cameraX;
    if (frontX < -120) return;
    const baseY = this.floorY + 120; // extends smoothly below floor line
    const p = this.shadow.pulse;
    const flinch = this.shadow.stunTimer > 0;
    const jitter = flinch ? Math.sin(p * 6) * 8 : 0;

    ctx.save();
    // 1. Everything BEHIND the wave (from left edge of screen to frontX) is swallowed in pitch-black liquid!
    ctx.fillStyle = '#050508';
    ctx.beginPath();
    ctx.moveTo(-40, baseY);
    ctx.lineTo(-40, 210);

    // Undulating organic black liquid silhouette matching user reference (tall dome -> dip -> lower wave -> creeping tip!)
    const domeX = frontX - 420 + jitter;
    ctx.lineTo(Math.max(-40, domeX - 240), 230 + Math.sin(p * 0.7) * 14);
    ctx.bezierCurveTo(
      domeX - 90, 145 + Math.sin(p) * 16,
      domeX + 110, 165 + Math.cos(p * 0.9) * 18,
      frontX - 180 + jitter, 515 + Math.sin(p * 1.1) * 16
    );
    ctx.bezierCurveTo(
      frontX - 120 + jitter, 545,
      frontX - 75 + jitter, 435 + Math.cos(p * 1.2) * 14,
      frontX - 20 + jitter, 560 + Math.sin(p) * 12
    );
    ctx.bezierCurveTo(
      frontX + 20 + jitter, 650,
      frontX - 10 + jitter, 760,
      frontX + 75 + jitter, 855
    );
    ctx.quadraticCurveTo(frontX + 120 + jitter, 910, frontX + 145 + jitter, this.floorY + 4);
    ctx.lineTo(frontX + 145 + jitter, baseY);
    ctx.closePath();
    ctx.fill();

    // 2. Multiple creepy white eyes with black pupils inside the black liquid (squint shut when blinded by FLASH!)
    const eyes = [
      { ox: -470, y: 365, rx: 38, ry: 30, px: 0, py: -5 },
      { ox: -310, y: 350, rx: 22, ry: 17, px: 0, py: 6 },
      { ox: -225, y: 590, rx: 24, ry: 18, px: 0, py: -5 },
      { ox: -55,  y: 565, rx: 25, ry: 19, px: 0, py: -6 },
      { ox: -415, y: 745, rx: 24, ry: 18, px: 5, py: -5 },
      { ox: -60,  y: 755, rx: 24, ry: 18, px: 2, py: -5 }
    ];
    for (const e of eyes) {
      const ex = frontX + e.ox + jitter;
      const ey = e.y + Math.sin(p + e.ox * 0.01) * 5;
      if (ex < -60 || ex > this.width + 60) continue;
      if (flinch) {
        // Blinded / flinching from FLASH glare: squeezed-shut > < white eyes!
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ex - e.rx * 0.65, ey - e.ry * 0.45);
        ctx.lineTo(ex + e.rx * 0.3, ey);
        ctx.lineTo(ex - e.rx * 0.65, ey + e.ry * 0.45);
        ctx.stroke();
      } else {
        // Wide eye (turns glowing crimson red when enraged after being hit by FLASH!) + black pupil
        ctx.save();
        if (this.shadow.enraged) {
          ctx.fillStyle = '#ef4444';
          ctx.shadowColor = '#dc2626';
          ctx.shadowBlur = 24;
        } else {
          ctx.fillStyle = '#ffffff';
        }
        ctx.beginPath();
        ctx.ellipse(ex, ey, e.rx, e.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#050508';
        ctx.beginPath();
        ctx.ellipse(ex + e.px, ey + e.py, e.rx * 0.56, e.ry * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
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

  drawDarknessAndDanger() {
    const dark = Math.max(0, 0.72 * (1 - this.flashCharge.visionAlpha * 0.92));
    if (dark > 0.01) {
      if (!this.darkCanvas) { this.darkCanvas = document.createElement('canvas'); this.darkCanvas.width = this.width; this.darkCanvas.height = this.height; }
      const d = this.darkCanvas.getContext('2d');
      d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, this.width, this.height);
      d.fillStyle = `rgba(6, 4, 12, ${dark})`; d.fillRect(0, 0, this.width, this.height);
      d.globalCompositeOperation = 'destination-out';
      const hx = this.player.bulbWorldX - this.cameraX, hy = this.player.bulbWorldY;
      const r = 240 + this.flashCharge.value * 85;
      const grad = d.createRadialGradient(hx, hy, r * 0.65, hx, hy, r);
      grad.addColorStop(0, 'rgba(0,0,0,1)'); grad.addColorStop(0.7, 'rgba(0,0,0,0.92)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
      d.fillStyle = grad; d.beginPath(); d.arc(hx, hy, r, 0, Math.PI * 2); d.fill();
      this.ctx.drawImage(this.darkCanvas, 0, 0);
    }
    // Red danger vignette when shadow gets close
    if (this.shadow.active) {
      const dist = this.player.x - this.shadow.x;
      const danger = Math.max(0, Math.min(1, 1 - dist / 950));
      if (danger > 0.05) {
        const ctx = this.ctx;
        ctx.save();
        const vg = ctx.createRadialGradient(this.width / 2, this.height / 2, this.width * 0.25, this.width / 2, this.height / 2, this.width * 0.62);
        vg.addColorStop(0, 'rgba(220, 38, 38, 0)');
        vg.addColorStop(1, `rgba(185, 28, 28, ${danger * 0.55})`);
        ctx.fillStyle = vg; ctx.fillRect(0, 0, this.width, this.height);
        ctx.restore();
      }
    }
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
  window.stage7Game = new Stage7Game();
});
