try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 6 [資料保管区画: UVブラックライト・ミラーボール & 家族の写真]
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
      gain.gain.setValueAtTime(0.06 * this.seVolume, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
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
  playSwapSE() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(340, now); osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
      gain.gain.setValueAtTime(0.001, now); gain.gain.linearRampToValueAtTime(0.16 * this.seVolume, now + 0.02); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain); gain.connect(this.ctx.destination); osc.start(now); osc.stop(now + 0.19);
    } catch (e) {}
  }
  playBubbleSE() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'sine'; const bf = 380 + Math.random() * 140;
      osc.frequency.setValueAtTime(bf, now); osc.frequency.exponentialRampToValueAtTime(bf * 1.55, now + 0.08);
      gain.gain.setValueAtTime(0.001, now); gain.gain.linearRampToValueAtTime(0.13 * this.seVolume, now + 0.015); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain); gain.connect(this.ctx.destination); osc.start(now); osc.stop(now + 0.095);
    } catch (e) {}
  }
  playCrankSE(progress = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime, osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      osc.type = 'triangle'; const bf = 190 + progress * 220;
      osc.frequency.setValueAtTime(bf, now); osc.frequency.exponentialRampToValueAtTime(bf * 0.65, now + 0.06);
      gain.gain.setValueAtTime(0.001, now); gain.gain.linearRampToValueAtTime(0.14 * this.seVolume, now + 0.008); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      osc.connect(gain); gain.connect(this.ctx.destination); osc.start(now); osc.stop(now + 0.07);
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

class Stage6Game {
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
      deskLab: this.loadImage(PARTS + 'desk_lab.png'),
      machine1: this.loadImage(PARTS + 'machine1_front.png'),
      machine2: this.loadImage(PARTS + 'machine2.png'),
      tankMonster1: this.loadImage(PARTS + 'tank_monster_1.png'),
      tankNotMonster1: this.loadImage(PARTS + 'tank_notmonster_1.png'),
      capsulePod: this.loadImage(PARTS + 'capsule_pod.png'),
      capsuleMonster: this.loadImage(PARTS + 'monster_change_capsule_pod.png'),
      generatorCore: this.loadImage(PARTS + 'generator_core.png'),
      melt1: this.loadImage(PARTS + 'melt1.png'),
      melt2: this.loadImage(PARTS + 'melt2.png'),
      whiteboard: this.loadImage(PARTS + 'wall_whiteboard.png'),
      cameraSec: this.loadImage(PARTS + 'camera_security.png'),
      // Shared Stage 1 UI & completed minigame panels
      kiken: this.loadImage(S1 + 'stage_1/kiken.png'),
      hokokusho: this.loadImage(S1 + 'stage_1/hokokusho.png'),
      flashText: this.loadImage(S1 + 'stage_1/flash.png'),
      messageBox2: this.loadImage(S1 + 'stage_1/message_box_2.png'),
      miniGame1: this.loadImage(S1 + 'stage_1/mini_game1.png'),
      miniGame2: this.loadImage(S1 + 'stage_1/mini_game2.png'),
      miniGame3: this.loadImage(S1 + 'stage_1/mini_game3.png'),
      mawasu: this.loadImage(S1 + 'stage_1/mawasu.png'),
      game3UI: this.loadImage(S1 + 'stage_1/game3_UI.png'),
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

    this.stageWidth = 6500;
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
    this.setupPhotoModal();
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

    this.flashCharge = { holding: false, keyLocked: false, value: 0, lastSound: 0, visionAlpha: 0, whiteAlpha: 0, textTimer: 0, shake: 0 };
    this.uvActive = false;
    this.mirrorAngle = 0;

    this.breaker = { x: 4680, y: 585, w: 220, h: 236, isOn: false, leverProgress: 0 };
    this.isPowerOn = false;
    this.lightProgress = 0;
    this.exit = { x: 5940, width: 488 * this.exitScale, height: 805 * this.exitScale, shutterProgress: 0, wasNear: false };
    // Stage 6 Family Photo (replaces Lab Report!)
    this.photo = { x: 5720, visible: false, collected: false };

    this.busy = false;
    this.isStageClear = false;
    this.stageReady = false;
    this.activeInspectTarget = null;

    this.inspectPoints = [
      {
        id: 'uv_scanner',
        x: 1000,
        y: 620,
        radius: 260,
        name: 'UVライト装置',
        taskType: 'bubble',
        completed: false,
        text: 'おっ、<ruby>紫<rt>むらさき</rt></ruby>の<ruby>光<rt>ひかり</rt></ruby>がついたぞ！ <ruby>壁<rt>かべ</rt></ruby>になにか<ruby>文字<rt>もじ</rt></ruby>が<ruby>浮<rt>う</rt></ruby>かんでるな……？',
        en: 'Ooh, a purple light turned on! Something is glowing on the wall...?',
        tachie: 'komari'
      },
      {
        id: 'archive_terminal',
        x: 2740,
        y: 620,
        radius: 250,
        name: 'ロック端末',
        taskType: 'signal',
        completed: false,
        text: 'よし、ロック<ruby>解除<rt>かいじょ</rt></ruby>！ <ruby>奥<rt>おく</rt></ruby>のブレーカーも<ruby>点<rt>つ</rt></ruby>けにいこう！',
        en: 'Lock released! Let us go power up the breaker ahead!',
        tachie: 'tujou'
      },
      {
        id: 'archive_breaker',
        x: 4680,
        y: 585,
        radius: 240,
        name: 'ブレーカー',
        taskType: 'distill',
        completed: false,
        text: '<ruby>電気<rt>でんき</rt></ruby>がついたぞ！ ……おや、<ruby>床<rt>ゆか</rt></ruby>に<ruby>写真<rt>しゃしん</rt></ruby>が<ruby>落<rt>お</rt></ruby>ちてるな？',
        en: 'The lights are back on! ...Wait, is that a photo on the floor?',
        tachie: 'komari'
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
          { text: 'ここは<ruby>資料保管<rt>しりょうほかん</rt></ruby><ruby>区画<rt>くかく</rt></ruby>か……<ruby>何<rt>なに</rt></ruby>か<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>記録<rt>きろく</rt></ruby>が<ruby>残<rt>のこ</rt></ruby>っていそうだな。', en: 'This is the archive sector... Something important might still be left in here.', tachie: 'komari' },
          { text: 'まずは<ruby>手前<rt>てまえ</rt></ruby>のUV<ruby>装置<rt>そうち</rt></ruby>から<ruby>点検<rt>てんけん</rt></ruby>して、<ruby>奥<rt>おく</rt></ruby>のブレーカーを<ruby>復旧<rt>ふっきゅう</rt></ruby>させよう！', en: 'Let us inspect the UV unit first and restore the breaker ahead!', tachie: 'tujou' }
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
      el.textContent = this.photo.collected
        ? '電源復旧完了！右端の出口から次の区画へ進め'
        : '電源復旧完了！落ちている「家族の写真」を拾って出口へ向かえ';
    } else {
      el.textContent = '保管区画の装置を点検し、奥のブレーカーを復旧して残された資料を探せ';
    }
  }

  setupPhotoModal() {
    const ov = document.getElementById('photoModalOverlay');
    const closeBtn = document.getElementById('photoBtnClose');
    const closePhoto = () => {
      ov.classList.remove('active');
      if (this.onPhotoClose) { const fn = this.onPhotoClose; this.onPhotoClose = null; fn(); }
    };
    if (closeBtn) closeBtn.addEventListener('click', (e) => { e.stopPropagation(); closePhoto(); });
    if (ov) ov.addEventListener('click', (e) => { if (e.target === ov) closePhoto(); });
  }

  openPhotoViewer(onClose = null) {
    this.onPhotoClose = onClose;
    this.keys.w = this.keys.a = false;
    document.getElementById('photoModalOverlay').classList.add('active');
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
    fc.visionAlpha = 1.0; fc.whiteAlpha = 0.78; fc.textTimer = 1.1; fc.shake = 14;
    const btn = document.getElementById('flashChargeBtn'); if (btn) btn.classList.remove('charging');
    const f = document.getElementById('flashChargeFill'); if (f) f.style.width = '0%';
    this.audio.playFlashBurst();
    this.honeTimer = 0.65;

    // Power breaker with FLASH! when standing near it
    if (this.breaker && !this.breaker.isOn && Math.abs(this.player.x - this.breaker.x) <= 280) {
      this.breaker.isOn = true;
      this.isPowerOn = true;
      if (this.photo) this.photo.visible = true;
      const bt = this.inspectPoints.find((p) => p.id === 'archive_breaker');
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
      const useInfoBox = item.box === 'info' || ['SYSTEM', '報告書①', '報告書②', '研究員のメモ', '病院のカルテ', '誰かの日記'].includes(item.speaker);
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
      if (this.dialogue.onComplete) this.dialogue.onComplete();
    }
  }

  // ===================== Inputs & Modals =====================
  setupInputs() {
    window.addEventListener('keydown', (e) => {
      if (this.minigameActive) { if (e.code === 'Escape') this.closeMinigame(); return; }
      const photoOv = document.getElementById('photoModalOverlay');
      if (photoOv && photoOv.classList.contains('active')) {
        if (e.code === 'Escape' || e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); document.getElementById('photoBtnClose').click(); }
        return;
      }
      const helpOv = document.getElementById('helpModalOverlay');
      if (helpOv && helpOv.classList.contains('active')) {
        if (e.code === 'Escape') helpOv.classList.remove('active');
        else if (e.code === 'ArrowRight' || e.key.toLowerCase() === 'd') this.changeHelpPage(1);
        else if (e.code === 'ArrowLeft' || e.key.toLowerCase() === 'a') this.changeHelpPage(-1);
        return;
      }
      if (this.dialogue.active) { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); this.advanceDialogue(); } return; }
      if (!this.stageReady || this.isStageClear || this.busy) return;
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
      if (e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #flashChargeBtn, #photoModalOverlay, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay, #minigameModalOverlay')) return;
      if (this.dialogue.active) this.advanceDialogue();
    });
    const isOverInspect = (clientX, clientY) => {
      if (!this.activeInspectTarget || this.dialogue.active || this.minigameActive || this.busy || this.isStageClear) return false;
      const rect = this.canvas.getBoundingClientRect();
      const cx = (clientX - rect.left) * (this.width / rect.width), cy = (clientY - rect.top) * (this.height / rect.height);
      const tx = this.activeInspectTarget.x - this.cameraX, ty = this.activeInspectTarget.y;
      return Math.hypot(cx - tx, cy - ty) < 140 || Math.hypot(cx - tx, cy - (ty - 76)) < 110 || (Math.abs(cx - tx) < 145 && cy >= (ty - 140) && cy <= (this.floorY + 40));
    };
    window.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #flashChargeBtn, #photoModalOverlay, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay, #minigameModalOverlay')) return;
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
      document.getElementById('itemCardPhoto6').classList.toggle('locked', !this.photo.collected);
      itemPage = 0;
      updateItemPage();
      ov.classList.add('active');
    });
    document.getElementById('itemBtnBack').addEventListener('click', () => ov.classList.remove('active'));
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('active'); });

    document.getElementById('itemCardReport1').addEventListener('click', () => {
      ov.classList.remove('active');
      this.startDialogue([{ speaker: '報告書①', text: '『いきなりブレーカーが<ruby>落<rt>お</rt></ruby>ち、<ruby>研究所<rt>けんきゅうじょ</rt></ruby>は<ruby>大<rt>だい</rt></ruby>パニックです。<ruby>助<rt>たす</rt></ruby>けて、だれか……』', en: '"Suddenly the breaker tripped and the lab is in total panic..."', tachie: 'komari', box: 'info' }]);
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
      this.startDialogue([{ speaker: '研究員のメモ', text: '『もうここはダメなのかもしれない。<ruby>目<rt>め</rt></ruby>が<ruby>霞<rt>かす</rt></ruby>んで、<ruby>仲間<rt>なかま</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>さえ<ruby>見<rt>み</rt></ruby>えない……』', en: '"Maybe this place is finished. My sight is blurring..."', tachie: 'kanasi', box: 'info' }]);
    });
    document.getElementById('itemCardChart4').addEventListener('click', () => {
      ov.classList.remove('active');
      this.startDialogue([{ speaker: '病院のカルテ', text: '【<ruby>診察記録<rt>しんさつきろく</rt></ruby>】<ruby>アルツハイマー型認知症<rt>あるつはいまーがたにんちしょう</rt></ruby>の<ruby>進行<rt>しんこう</rt></ruby>。<ruby>記憶<rt>きおく</rt></ruby>の<ruby>欠落<rt>けつらく</rt></ruby>が<ruby>顕著<rt>けんちょ</rt></ruby>。', en: '[Medical Chart] Progressive Alzheimer\'s dementia. Severe memory loss.', tachie: 'komari', box: 'info' }]);
    });
    document.getElementById('itemCardDiary5').addEventListener('click', () => {
      ov.classList.remove('active');
      this.startDialogue([
        { speaker: '誰かの日記', text: '『×<ruby>月<rt>がつ</rt></ruby>×<ruby>日<rt>にち</rt></ruby>　<ruby>今日<rt>きょう</rt></ruby>もまた、メガネをどこに<ruby>置<rt>お</rt></ruby>いたか<ruby>思<rt>おも</rt></ruby>い<ruby>出<rt>だ</rt></ruby>せない。』', en: '"Month X, Day X — Again today, I cannot remember where I put my glasses."', tachie: 'kanasi', box: 'info' },
        { speaker: '誰かの日記', text: '『さっきまで<ruby>話<rt>はな</rt></ruby>していた<ruby>娘<rt>むすめ</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>も、<ruby>一瞬<rt>いっしゅん</rt></ruby><ruby>出<rt>で</rt></ruby>てこなかった。……<ruby>怖<rt>こわ</rt></ruby>くなってきた。』', en: '"Even my daughter\'s name slipped my mind... I am getting scared."', tachie: 'kanasi', box: 'info' }
      ]);
    });
    document.getElementById('itemCardPhoto6').addEventListener('click', () => {
      if (!this.photo.collected) return;
      ov.classList.remove('active');
      this.openPhotoViewer();
    });
  }

  setupClear() {
    document.getElementById('clearBtnNext').addEventListener('click', () => { window.location.href = '../stage_7/index.html'; });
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
    const ov = document.getElementById('minigameModalOverlay'), body = document.getElementById('minigameBody');
    body.innerHTML = '';
    if (target.id === 'archive_breaker' || target.taskType === 'breaker_push') this.initBreakerPushGame(body);
    else if (target.taskType === 'bubble') this.initBubbleGame(body);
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
      if (target.id === 'uv_scanner') { this.uvActive = true; this.audio.play('chime'); }
      else if (target.id === 'archive_breaker') { this.breaker.isOn = true; this.isPowerOn = true; this.photo.visible = true; this.audio.play('chime'); }
      this.updateGoalHud();
      this.startDialogue([{ speaker: 'フラッシュ', text: target.text, en: target.en, tachie: target.tachie || 'tujou', box: 'info' }]);
    }, 1450);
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

  initBubbleGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage bubble-game-stage">
        <img src="${S1}stage_1/mini_game2.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="bubbleCloseBtn" class="signal-close-btn">✕</button>
        <div id="bubbleTankArea" class="bubble-tank-area"></div>
        <div id="bubbleBtnUp" class="bubble-arrow-btn bubble-arrow-up" role="button"></div>
        <div id="bubbleBtnDown" class="bubble-arrow-btn bubble-arrow-down" role="button"></div>
        <img src="${S1}stage_1/mouse.png" alt="マウス" class="minigame-mouse-guide is-top-right" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay"><img src="${S1}stage_1/mini_game_clear.png" class="signal-clear-img" draggable="false"></div>
      </div>`;
    container.querySelector('#bubbleCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const tankArea = container.querySelector('#bubbleTankArea'), btnUp = container.querySelector('#bubbleBtnUp'), btnDown = container.querySelector('#bubbleBtnDown');
    const startSide = Math.random() < 0.5 ? 'bottom' : 'top';
    let tPos = startSide === 'bottom' ? 1 : 0; const gPos = startSide === 'bottom' ? 0 : 1;
    const specs = [{ size: 28, x: 22, offset: 0.02, speed: 0.095, swayAmp: 1.6, swayFreq: 2.2 }, { size: 15, x: 16, offset: -0.14, speed: 0.135, swayAmp: 2.2, swayFreq: 3.1 }, { size: 17, x: 52, offset: 0.06, speed: 0.12, swayAmp: 1.9, swayFreq: 2.6 }, { size: 11, x: 55, offset: -0.22, speed: 0.155, swayAmp: 2.5, swayFreq: 3.5 }, { size: 20, x: 78, offset: -0.02, speed: 0.105, swayAmp: 1.7, swayFreq: 2.4 }, { size: 13, x: 67, offset: -0.09, speed: 0.14, swayAmp: 2.1, swayFreq: 2.9 }, { size: 9, x: 37, offset: -0.11, speed: 0.165, swayAmp: 2.4, swayFreq: 3.8 }];
    const getTop = (b, p) => { const r = (b.size*0.5)*0.763; return Math.max(r+3, 18+b.offset*65) + (Math.min(100-r-3, 82+b.offset*65) - Math.max(r+3, 18+b.offset*65)) * p; };
    const bubs = specs.map((sp) => {
      const sz = Math.max(8, Math.min(30, sp.size + (Math.random()-0.5)*3));
      const x = Math.max(sz*0.58, Math.min(100-sz*0.58, sp.x + (Math.random()-0.5)*10));
      const el = document.createElement('div'); el.className = 'bubble-orb'; el.style.width = `${sz}%`; el.style.left = `${x}%`;
      const b = { el, size: sz, baseX: x, offset: sp.offset, speed: sp.speed, swayAmp: sp.swayAmp, swayFreq: sp.swayFreq, phase: Math.random()*6.28, cur: tPos };
      el.style.top = `${getTop(b, tPos)}%`; tankArea.appendChild(el); return b;
    });
    let hDir = 0, lSnd = 0, raf = null, lTs = performance.now();
    const pBub = () => { const n = performance.now(); if (n - lSnd >= 110) { this.audio.playBubbleSE(); lSnd = n; } };
    const stH = (d, el) => { if (!this.currentMinigame || this.currentMinigame.completed) return; hDir = d; el.classList.add('pressed'); const p = tPos; tPos = Math.max(0, Math.min(1, tPos + d*0.24)); if (Math.abs(tPos - p) > 0.001) pBub(); else this.audio.playStep(); };
    const spH = () => { hDir = 0; btnUp.classList.remove('pressed'); btnDown.classList.remove('pressed'); };
    btnUp.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); stH(-1, btnUp); });
    btnDown.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); stH(1, btnDown); });
    const onKD = (e) => { if (!this.minigameActive) return; if (e.code==='ArrowUp'||e.key.toLowerCase()==='w'){e.preventDefault(); if(hDir!==-1) stH(-1,btnUp);} else if(e.code==='ArrowDown'||e.key.toLowerCase()==='s'){e.preventDefault(); if(hDir!==1) stH(1,btnDown);} };
    const onKU = (e) => { if (['ArrowUp','ArrowDown'].includes(e.code)||['w','s'].includes(e.key.toLowerCase())) spH(); };
    window.addEventListener('pointerup', spH); window.addEventListener('pointercancel', spH); window.addEventListener('keydown', onKD); window.addEventListener('keyup', onKU);
    const anim = (now) => {
      const dt = Math.min(0.05, (now - lTs)/1000); lTs = now;
      if (hDir !== 0 && this.currentMinigame && !this.currentMinigame.completed) { const p = tPos; tPos = Math.max(0, Math.min(1, tPos + hDir*dt*0.85)); if (Math.abs(tPos-p)>0.001) pBub(); }
      const t = now*0.001; let done = true;
      for (const b of bubs) {
        b.cur += (tPos - b.cur) * (1 - Math.pow(1 - b.speed, dt*60));
        const mv = Math.min(1, Math.abs(tPos - b.cur)*5 + (hDir!==0?0.45:0));
        b.el.style.left = `${b.baseX + Math.sin(t*b.swayFreq+b.phase)*b.swayAmp*(0.35+mv*0.9)}%`;
        b.el.style.top = `${getTop(b, b.cur) + Math.cos(t*b.swayFreq*0.85+b.phase)*0.65}%`;
        if (Math.abs(b.cur - gPos) > 0.055) done = false;
      }
      if (done && Math.abs(tPos - gPos) <= 0.02 && this.currentMinigame && !this.currentMinigame.completed) { spH(); this.onMinigameComplete(); }
      if (this.minigameActive) raf = requestAnimationFrame(anim);
    };
    raf = requestAnimationFrame(anim);
    this.minigameCleanup = () => { if(raf)cancelAnimationFrame(raf); window.removeEventListener('pointerup',spH); window.removeEventListener('pointercancel',spH); window.removeEventListener('keydown',onKD); window.removeEventListener('keyup',onKU); };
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
    if (this.isPowerOn) this.mirrorAngle += dt * 1.4;

    const fc = this.flashCharge;
    if (fc.holding && !this.dialogue.active && !this.minigameActive && !this.isStageClear) {
      fc.value = Math.min(1, fc.value + dt * 0.78);
      const fill = document.getElementById('flashChargeFill'); if (fill) fill.style.width = `${fc.value * 100}%`;
      const now = performance.now();
      
      if (fc.value >= 1) this.releaseFlash(true);
    }
    if (fc.visionAlpha > 0) fc.visionAlpha = Math.max(0, fc.visionAlpha - dt * 0.35);
    if (this.honeTimer > 0) this.honeTimer = Math.max(0, this.honeTimer - dt);
    if (fc.whiteAlpha > 0) fc.whiteAlpha = Math.max(0, fc.whiteAlpha - dt * 2.2);
    if (fc.textTimer > 0) fc.textTimer = Math.max(0, fc.textTimer - dt);
    if (fc.shake > 0) fc.shake = Math.max(0, fc.shake - dt * 45);
    if (this.isPowerOn && this.lightProgress < 1) this.lightProgress = Math.min(1, this.lightProgress + dt * 1.4);

    const photoOpen = document.getElementById('photoModalOverlay').classList.contains('active');
    const blocked = !this.stageReady || this.isStageClear || this.dialogue.active || this.minigameActive || this.busy || photoOpen;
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

    if (this.photo.visible && !this.photo.collected && Math.abs(this.player.x - this.photo.x) < 85 && !blocked) {
      this.photo.collected = true;
      this.updateGoalHud();
      this.audio.play('chime');
      this.openPhotoViewer(() => {
        this.startDialogue([
          { text: '……なんだ、この<ruby>写真<rt>しゃしん</rt></ruby>は？ <ruby>大勢<rt>おおぜい</rt></ruby>の<ruby>家族<rt>かぞく</rt></ruby>に<ruby>囲<rt>かこ</rt></ruby>まれて<ruby>笑<rt>わら</rt></ruby>っている<ruby>老人<rt>ろうじん</rt></ruby>……', en: '...What is this photo? An old man smiling, surrounded by a big family...', tachie: 'komari' },
          { text: 'なぜだろう……<ruby>見知<rt>みし</rt></ruby>らぬはずなのに、この<ruby>笑顔<rt>えがお</rt></ruby>にひどく<ruby>見覚<rt>みおぼ</rt></ruby>えがある……', en: 'Why... I should not know him, yet that smile feels achingly familiar...', tachie: 'kanasi' },
          { speaker: 'SYSTEM', text: '【<ruby>家族<rt>かぞく</rt></ruby>の<ruby>写真<rt>しゃしん</rt></ruby>】が ITEM に<ruby>追加<rt>ついか</rt></ruby>されました。', en: '[Family Photo] was added to your ITEM.', tachie: 'komari', box: 'info' }
        ]);
      });
    }

    const exitCX = this.exit.x + this.exit.width / 2;
    const isNearExit = this.isPowerOn && Math.abs(this.player.x - exitCX) < 460;
    if (isNearExit !== this.exit.wasNear) { if (isNearExit) this.audio.play('shutter'); this.exit.wasNear = isNearExit; }
    const targetOpen = isNearExit ? 0.88 : 0.0;
    if (this.exit.shutterProgress < targetOpen) this.exit.shutterProgress = Math.min(targetOpen, this.exit.shutterProgress + dt * 1.5);
    else if (this.exit.shutterProgress > targetOpen) this.exit.shutterProgress = Math.max(targetOpen, this.exit.shutterProgress - dt * 1.8);

    if (this.exit.shutterProgress > 0.6 && this.player.x >= exitCX - 30 && !this.isStageClear) {
      this.isStageClear = true; try { const prev = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0; if (6 > prev) localStorage.setItem('flashHeadClearedStage', '6'); } catch (e) {}
      this.audio.playClearFanfare();
      document.getElementById('stageClearOverlay').classList.add('active');
    }

    if (blocked) { this.activeInspectTarget = null; }
    else {
      let closest = null, minD = Infinity;
      for (const pt of this.inspectPoints) {
        const d = Math.abs(this.player.x - pt.x);
        if (d <= pt.radius && d < minD) { minD = d; closest = pt; }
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

    // 1. Archive Indigo Wall (UNDER floor)
    ctx.fillStyle = '#2e4163';
    ctx.fillRect(0, this.stageOffsetY, this.width, this.floorY - this.stageOffsetY);

    ctx.save();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.18)';
    ctx.lineWidth = 3;
    for (let wx = 480; wx < this.stageWidth; wx += 480) {
      const sxLine = wx - this.cameraX;
      if (sxLine < -10 || sxLine > this.width + 10) continue;
      ctx.beginPath(); ctx.moveTo(sxLine, ceilY); ctx.lineTo(sxLine, floorTopY); ctx.stroke();
    }
    ctx.restore();

    // UV Blacklight Hidden Wall Names ("Lucy", "Elio", "Ray") — ONLY visible inside Dr. Flash's purple UV head light!
    if (this.uvActive && !this.isPowerOn) {
      const uvNames = [
        { text: 'Lucy', x: 1580, y: 555, rot: -0.05 },
        { text: 'Elio', x: 2380, y: 585, rot: 0.04 },
        { text: 'Ray', x: 4000, y: 550, rot: -0.04 }
      ];
      const lightR = 235 + this.flashCharge.value * 85;
      for (const n of uvNames) {
        const dist = Math.hypot(n.x - this.player.bulbWorldX, n.y - this.player.bulbWorldY);
        const alpha = Math.max(0, Math.min(1, 1 - (dist - lightR * 0.45) / (lightR * 0.65)));
        if (alpha <= 0.02) continue;
        const uvX = n.x - this.cameraX;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(uvX, n.y);
        ctx.rotate(n.rot);
        ctx.font = '900 62px "Impact", "Arial Black", "Rounded Mplus 1c", sans-serif';
        ctx.textAlign = 'center';
        ctx.shadowColor = '#c084fc';
        ctx.shadowBlur = 22;
        ctx.fillStyle = '#f3e8ff';
        ctx.fillText(n.text, 0, 0);
        ctx.restore();
      }
    }

    this.drawImgByHeight(this.assets.whiteboard, 1480, 470, 195);
    this.drawImgByHeight(this.assets.cameraSec, 2780, ceilY + 112, 110);

    const lightImg = this.isPowerOn ? this.assets.ceilingLightOn : this.assets.ceilingLightOff;
    [620, 2060, 4340].forEach((lx) => this.drawImgByHeight(lightImg, lx, ceilY + 48, 48));

    // Under-floor grounded props (100% natural aspect ratio!)
    const tank1Img = this.isPowerOn ? this.assets.tankNotMonster1 : this.assets.tankMonster1;
    const capImg = this.isPowerOn ? this.assets.capsuleMonster : this.assets.capsulePod;

    this.drawImgByHeight(this.assets.doorEntrance, 80, floorTopY + 14, 583);
    this.drawImgByHeight(this.assets.uvMachine, 640, floorTopY + 12, 649);
    this.drawImgByHeight(this.assets.deskLab, 1480, floorTopY + 22, 295);
    this.drawImgByHeight(tank1Img, 1920, floorTopY + 8, 569);
    this.drawImgByHeight(this.assets.machine1, 2500, floorTopY + 10, 630);
    this.drawImgByHeight(capImg, 3180, floorTopY + 20, 615);
    this.drawImgByHeight(this.assets.machine2, 4050, floorTopY + 10, 649);
    this.drawBreakerBox();
    this.drawExit();

    // 2. Floor Layer (parts/floor.png)
    const fl = this.assets.floor;
    if (fl && fl.complete && fl.naturalWidth > 0) ctx.drawImage(fl, -this.cameraX, floorTopY, this.stageWidth + 200, 220);
    else { ctx.fillStyle = '#141923'; ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY); }

    if (this.isPowerOn) this.drawMeltPuddles(floorTopY);

    // 3. Above-Floor Layer: generator_core (exact aspect ratio) + collectibles + icons + Flash!
    this.drawImgByHeight(this.assets.generatorCore, 5020, this.floorY + 16, 580);

    this.drawPhotoPickup();
    this.drawInspectIcon();
    this.drawPlayer();

    // 4. Atmosphere + Head Glow + FLASH Overlay
    this.drawDarknessAndLight();
    this.drawInspectPrompt();
    this.drawFlashOverlay();

    ctx.restore();
  }

  drawMirrorBall(worldX, ceilY) {
    const ctx = this.ctx, sx = worldX - this.cameraX;
    if (sx < -300 || sx > this.width + 300) return;
    const cy = ceilY + 110, r = 54;
    ctx.save();
    // Hanging rod
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(sx, ceilY); ctx.lineTo(sx, cy - r); ctx.stroke();
    // Ball sphere
    const grad = ctx.createRadialGradient(sx - 16, cy - 16, 6, sx, cy, r);
    grad.addColorStop(0, '#f8fafc'); grad.addColorStop(0.6, '#94a3b8'); grad.addColorStop(1, '#1e293b');
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(sx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#111827'; ctx.lineWidth = 4; ctx.stroke();
    // Facet grid lines
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)'; ctx.lineWidth = 2;
    for (let dy = -36; dy <= 36; dy += 18) {
      const half = Math.sqrt(Math.max(0, r * r - dy * dy));
      ctx.beginPath(); ctx.moveTo(sx - half, cy + dy); ctx.lineTo(sx + half, cy + dy); ctx.stroke();
    }
    // Sparkling light dots across the room when powered!
    if (this.isPowerOn) {
      for (let i = 0; i < 14; i++) {
        const ang = this.mirrorAngle + i * 0.45;
        const dx = Math.cos(ang) * (160 + (i % 4) * 130);
        const dy = 90 + Math.sin(ang * 1.3) * 180 + (i % 3) * 90;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.72)' : 'rgba(224, 242, 254, 0.72)';
        ctx.beginPath(); ctx.arc(sx + dx, cy + dy, 6 + (i % 3) * 2, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  drawMeltPuddles(floorTopY) {
    const puddles = [
      { img: this.assets.melt1, x: 2100, w: 230 },
      { img: this.assets.melt2, x: 4680, w: 230 }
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
    const b = this.breaker, sx = b.x - this.cameraX - b.w / 2, sy = b.y - b.h / 2;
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
    const pulse = 0.85 + 0.15 * Math.sin(performance.now() * 0.008);
    if (openProg > 0.02) {
      const openH = ex.height * openProg, openTop = y + (ex.height - openH);
      ctx.save();
      // Ominous pulsing crimson-red light foreshadowing Stage 7's horror chase!
      const grad = ctx.createLinearGradient(x, openTop, x, this.floorY);
      grad.addColorStop(0, `rgba(254, 202, 202, ${0.95 * pulse})`);
      grad.addColorStop(0.35, `rgba(220, 38, 38, ${0.92 * pulse})`);
      grad.addColorStop(1, `rgba(127, 29, 29, ${0.95 * pulse})`);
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
      const openH = ex.height * openProg, doorTop = this.floorY - openH, rayLeft = x - 140 - openH * 0.45;
      const rayGrad = ctx.createLinearGradient(x + ex.width * 0.15, doorTop, rayLeft, this.floorY);
      rayGrad.addColorStop(0, `rgba(220, 38, 38, ${0.48 * openProg * pulse})`);
      rayGrad.addColorStop(1, 'rgba(153, 27, 27, 0)');
      ctx.fillStyle = rayGrad;
      ctx.beginPath(); ctx.moveTo(x, doorTop); ctx.lineTo(x + ex.width, doorTop); ctx.lineTo(x + ex.width, this.floorY); ctx.lineTo(rayLeft, this.floorY); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  drawPhotoPickup() {
    if (!this.photo.visible || this.photo.collected) return;
    const sx = this.photo.x - this.cameraX, bob = Math.sin(performance.now() * 0.005) * 6;
    const ctx = this.ctx;
    ctx.save();
    ctx.shadowColor = '#fde68a'; ctx.shadowBlur = 20;
    ctx.translate(sx, this.floorY - 46 + bob);
    ctx.rotate(-0.12);
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#111827'; ctx.lineWidth = 4;
    ctx.fillRect(-38, -32, 76, 68); ctx.strokeRect(-38, -32, 76, 68);
    ctx.fillStyle = '#fde68a'; ctx.fillRect(-30, -24, 60, 42);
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
    const hx = this.player.bulbWorldX - this.cameraX, hy = this.player.bulbWorldY;
    const r = 210 + this.flashCharge.value * 85 + Math.sin(this.player.glowPulse) * 4;

    // Purple UV Blacklight aura behind/around head light when UV mode is active (turns OFF once room power is restored!)
    if (this.uvActive && !this.isPowerOn) {
      this.ctx.save();
      const uvGrad = this.ctx.createRadialGradient(hx, hy, r * 0.15, hx, hy, r * 1.15);
      uvGrad.addColorStop(0, 'rgba(192, 132, 252, 0.34)');
      uvGrad.addColorStop(0.55, 'rgba(139, 92, 246, 0.22)');
      uvGrad.addColorStop(1, 'rgba(109, 40, 217, 0)');
      this.ctx.fillStyle = uvGrad;
      this.ctx.beginPath();
      this.ctx.arc(hx, hy, r * 1.15, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }

    const visibility = Math.max(this.lightProgress, this.flashCharge.visionAlpha * 0.92);
    const dark = Math.max(0, 0.78 * (1 - visibility));
    if (dark <= 0.01) return;
    if (!this.darkCanvas) { this.darkCanvas = document.createElement('canvas'); this.darkCanvas.width = this.width; this.darkCanvas.height = this.height; }
    const d = this.darkCanvas.getContext('2d');
    d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, this.width, this.height);
    d.fillStyle = `rgba(6, 10, 20, ${dark})`; d.fillRect(0, 0, this.width, this.height);
    d.globalCompositeOperation = 'destination-out';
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
  window.stage6Game = new Stage6Game();
});
