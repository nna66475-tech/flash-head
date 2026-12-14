try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 3 [視覚野: 力をためてFLASH・瞬間視認と惨劇の残像]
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
      osc.start(now); osc.stop(now + 0.2);
    } catch (e) {}
  }

  playBubbleSE() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const base = 260 + Math.random() * 140;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 2.1, now + 0.09);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.13 * this.seVolume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.12);
    } catch (e) {}
  }

  playCrankSE(progress = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const freq = 220 + progress * 240;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + 0.055);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14 * this.seVolume, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.065);
    } catch (e) {}
  }

  playClearFanfare() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      [440, 554.37, 659.25, 880].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0, now + idx * 0.12);
        gain.gain.linearRampToValueAtTime(0.2 * this.seVolume, now + idx * 0.12 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.6);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.12); osc.stop(now + idx * 0.12 + 0.62);
      });
    } catch (e) {}
  }
}

class Stage3Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.audio = new AudioController();
    this.width = 1920;
    this.height = 1080;

    // User-created parts from ../parts/ (strictly unmodified)
    this.assets = {
      floor: this.loadImage(PARTS + 'floor.png'),
      doorEntrance: this.loadImage(PARTS + 'door_entrance.png'),
      exit1: this.loadImage(PARTS + 'exit1.png'),
      exit2: this.loadImage(PARTS + 'exit2.png'),
      breakerBox: this.loadImage(PARTS + 'breaker_box.png'),
      ceilingLightOff: this.loadImage(PARTS + 'ceiling_light_off.png'),
      ceilingLightOn: this.loadImage(PARTS + 'ceiling_light_on.png'),
      tankMonster2: this.loadImage(PARTS + 'tank_monster_2.png'),
      tankNotMonster2: this.loadImage(PARTS + 'tank_notmonster_2.png'),
      tankBroken: this.loadImage(PARTS + 'tank_monster_broken.png'),
      capsulePod: this.loadImage(PARTS + 'capsule_pod.png'),
      capsuleMonster: this.loadImage(PARTS + 'monster_change_capsule_pod.png'),
      melt1: this.loadImage(PARTS + 'melt1.png'),
      melt2: this.loadImage(PARTS + 'melt2.png'),
      uvMachine: this.loadImage(PARTS + 'uv_machine.png'),
      machine2: this.loadImage(PARTS + 'machine2.png'),
      cameraSec: this.loadImage(PARTS + 'camera_security.png'),
      window: this.loadImage(PARTS + 'wall_window.png'),
      cautionSign: this.loadImage(PARTS + 'wall_sign_caution.png'),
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
      miniGameClear: this.loadImage(S1 + 'stage_1/mini_game_clear.png'),
      help1: this.loadImage(S1 + 'stage_1/help1.png'),
      help2: this.loadImage(S1 + 'stage_1/help2.png'),
      help3: this.loadImage(S1 + 'stage_1/help3.png')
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

    this.stageWidth = 7240;
    this.stageOffsetY = 70;
    this.floorY = 965;
    this.charScale = 0.38;
    this.exitScale = 0.82;

    this.battery = { max: 3, current: 2 };
    try {
      const saved = localStorage.getItem('flashHeadBattery');
      if (saved !== null) this.battery.current = Math.max(0, Math.min(3, parseInt(saved, 10)));
    } catch (e) {}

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
    this.updateBatteryUI();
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

    // Stage 3 Core Mechanic: Hold-to-Charge FLASH -> Momentary Full Vision & Afterimage
    this.flashCharge = {
      holding: false,
      keyLocked: false, // Prevents rapid-firing while key/button stays held down
      value: 0, // 0..1
      lastSound: 0,
      visionAlpha: 0, // 0..1: momentarily reveals the dark room, bridges & tragic broken cells!
      whiteAlpha: 0,
      textTimer: 0,
      shake: 0,
      firstUsed: false
    };

    // 2 Broken-Circuit Floor Gaps that can ONLY be safely crossed while illuminated by FLASH vision (or after full power)
    this.gaps = [
      { x1: 2230, x2: 2530, warned: false },
      { x1: 4210, x2: 4510, warned: false }
    ];

    // Breaker Box with 3 movable #e2c340 levers
    this.breaker = { x: 5610, y: 585, w: 220, h: 236, isOn: false, leverProgress: 0 };

    this.isPowerOn = false;
    this.lightProgress = 0;
    this.exit = { x: 6700, width: 488 * this.exitScale, height: 805 * this.exitScale, shutterProgress: 0, wasNear: false };
    // Researcher's Memo (replaces Report in Stage 3 per user story!)
    this.memo = { x: 6610, visible: false, collected: false };

    this.busy = false;
    this.isStageClear = false;
    this.stageReady = false;
    this.activeInspectTarget = null;

    // 3 Tasks using completed Stage 1 minigame panels
    this.inspectPoints = [
      {
        id: 'visual_server',
        x: 1770,
        y: 620,
        radius: 260,
        name: '観測記録サーバー',
        taskType: 'signal',
        completed: false,
        text: '「<ruby>暗室区画<rt>あんしつくかく</rt></ruby>・<ruby>観測<rt>かんそく</rt></ruby>ログ」……『<ruby>視界<rt>しかい</rt></ruby>が<ruby>急速<rt>きゅうそく</rt></ruby>に<ruby>暗転<rt>あんてん</rt></ruby>している。<ruby>光<rt>ひかり</rt></ruby>が<ruby>失<rt>うしな</rt></ruby>われ<ruby>己<rt>おのれ</rt></ruby>の<ruby>足元<rt>あしもと</rt></ruby>すら<ruby>見<rt>み</rt></ruby>えない』と<ruby>残<rt>のこ</rt></ruby>されている。',
        en: '"Darkroom Sector - Observation Log"... "Visibility is rapidly fading to pitch black. Light is lost and we cannot even see our own footing."',
        tachie: 'ikari2'
      },
      {
        id: 'broken_tank_tragedy',
        x: 3714,
        y: 635,
        radius: 280,
        name: '割れた水槽',
        taskType: 'bubble',
        completed: false,
        text: '<ruby>水槽<rt>すいそう</rt></ruby>がバラバラだ……。なんだか、この<ruby>研究所<rt>けんきゅうじょ</rt></ruby>ぜんたいが<ruby>壊<rt>こわ</rt></ruby>れかけてるみたいだな……？',
        en: 'The tank is shattered... Feels like this whole lab is starting to fall apart...',
        tachie: 'kanasi'
      },
      {
        id: 'visual_breaker',
        x: 5610,
        y: 585,
        radius: 240,
        name: 'ブレーカー',
        taskType: 'distill',
        completed: false,
        text: 'よし、<ruby>電気<rt>でんき</rt></ruby>ついたぞ！ <ruby>明<rt>あか</rt></ruby>るくなって<ruby>出口<rt>でぐち</rt></ruby>も<ruby>開<rt>あ</rt></ruby>いたな！',
        en: 'Alright, power is back! The lights are on and the exit is open!',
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
          { text: 'うぐっ……なんだこの<ruby>暗<rt>くら</rt></ruby>さは！<ruby>頭<rt>あたま</rt></ruby>の<ruby>光<rt>ひかり</rt></ruby>まで<ruby>弱<rt>よわ</rt></ruby>くなっているぞ……', en: 'Ugh... What is this darkness?! Even the glow from my head is fading...', tachie: 'aseri' },
          { text: 'しかし、この<ruby>頭<rt>あたま</rt></ruby>に<ruby>慣<rt>な</rt></ruby>れてきてコントロールできるようになってきたぞ', en: 'Still, I am getting used to this head and learning how to control it.', tachie: 'metumuri' },
          { text: '<ruby>力<rt>ちから</rt></ruby>をためればまたあの『FLASH』ができるかもしれない（Fキー<ruby>長押<rt>ながお</rt></ruby>し）', en: 'If I build up power, I might be able to unleash that [FLASH] again! (Hold F)', tachie: 'niyari' }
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
      el.textContent = this.memo.collected
        ? '電源復旧完了！右端の出口から次の区画へ進め'
        : '電源復旧完了！落ちている「研究員のメモ」を拾って出口へ向かえ';
    } else {
      el.textContent = 'Fキー(または上部チャージバー)長押しでFLASHし、足場を照らしながら奥のブレーカーを復旧せよ';
    }
  }

  setupFlashChargeUI() {
    const btn = document.getElementById('flashChargeBtn');
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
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
    fc.keyLocked = fromHold; // Lock only when auto-fired while still holding F / button
    fc.value = 0;
    fc.visionAlpha = 1.0; // Full bright moment, fades smoothly over ~3.6 seconds
    fc.whiteAlpha = 0.85;
    fc.textTimer = 1.1;
    fc.shake = 16;

    const btn = document.getElementById('flashChargeBtn');
    const fill = document.getElementById('flashChargeFill');
    if (btn) btn.classList.remove('charging');
    if (fill) fill.style.width = '0%';

    this.audio.playFlashBurst();
    this.honeTimer = 0.65;

    if (!fc.firstUsed) {
      fc.firstUsed = true;
      setTimeout(() => {
        if (!this.dialogue.active && !this.minigameActive && !this.isStageClear) {
          this.startDialogue([
            { text: '...！この<ruby>部屋<rt>へや</rt></ruby>は<ruby>損壊<rt>そんかい</rt></ruby>がより<ruby>激<rt>はげ</rt></ruby>しいようだな', en: '...This room seems to have suffered even heavier damage.', tachie: 'aseri' },
            { text: '<ruby>閃光<rt>せんこう</rt></ruby>の<ruby>残像<rt>ざんぞう</rt></ruby>が<ruby>残<rt>のこ</rt></ruby>っている<ruby>間<rt>あいだ</rt></ruby>に<ruby>足場<rt>あしば</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>り、<ruby>奥<rt>おく</rt></ruby>のブレーカーを<ruby>復旧<rt>ふっきゅう</rt></ruby>せねば！', en: 'I must cross the gaps while the afterimage lasts and restore the breaker ahead!', tachie: 'ikari1' }
          ]);
        }
      }, 650);
    }

    // Power breaker with FLASH! when standing near it
    if (this.breaker && !this.breaker.isOn && Math.abs(this.player.x - this.breaker.x) <= 280) {
      this.breaker.isOn = true;
      this.isPowerOn = true;
      if (this.memo) this.memo.visible = true;
      const bt = this.inspectPoints.find((p) => p.id === 'visual_breaker');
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
    if (hintEl) hintEl.classList.remove('typing');
  }

  startTypewriter(item) {
    this.stopTypewriter();
    const textEl = document.getElementById('dialogueText');
    const enTextEl = document.getElementById('dialogueEnText');
    const hintEl = document.querySelector('#dialogueBox .dialogue-hint');

    const jpSpans = textEl ? this.buildTypewriterSpans(item.text || '', textEl) : [];
    const enSpans = enTextEl ? this.buildTypewriterSpans(item.en || '', enTextEl) : [];
    this.dialogue.jpSpans = jpSpans;
    this.dialogue.enSpans = enSpans;

    if (!jpSpans.length && !enSpans.length) { if (hintEl) hintEl.classList.remove('typing'); return; }
    this.dialogue.isTyping = true;
    if (hintEl) hintEl.classList.add('typing');

    let jpIdx = 0, enIdx = 0, lastSound = 0;
    const totalJp = Math.max(1, jpSpans.length), totalEn = enSpans.length;
    const silent = /^[\s　、。,.…・!！?？「」『』（）()【】\-ー]+$/;

    const step = () => {
      if (!this.dialogue.active || !this.dialogue.isTyping) { this.stopTypewriter(); return; }
      if (jpIdx < jpSpans.length) {
        const cur = jpSpans[jpIdx++];
        cur.el.classList.add('shown');
        const now = performance.now();
        if (!silent.test(cur.char) && now - lastSound >= 85) { this.audio.play('messageShow'); lastSound = now; }
      }
      const targetEn = jpIdx >= jpSpans.length ? totalEn : Math.floor((jpIdx / totalJp) * totalEn);
      while (enIdx < targetEn && enIdx < enSpans.length) enSpans[enIdx++].el.classList.add('shown');
      if (jpIdx >= jpSpans.length && enIdx >= enSpans.length) this.finishTypewriter();
    };
    step();
    if (this.dialogue.isTyping) this.dialogue.typingTimer = setInterval(step, 34);
  }

  advanceDialogue(isUserAdvance = true) {
    if (!this.dialogue.active) return;
    if (isUserAdvance && this.dialogue.isTyping) { this.audio.init(); this.finishTypewriter(); return; }
    if (isUserAdvance) { this.audio.init(); this.audio.play('dialogueNext'); }
    this.dialogue.index++;
    if (this.dialogue.index >= this.dialogue.queue.length) {
      this.stopTypewriter();
      this.dialogue.active = false;
      document.getElementById('dialogueContainer').classList.add('hidden');
      const cb = this.dialogue.onComplete; this.dialogue.onComplete = null;
      if (cb) cb();
      return;
    }
    const item = this.dialogue.queue[this.dialogue.index];
    const bgImg = document.querySelector('#dialogueBox .dialogue-bg-img');
    if (bgImg) {
      const useInfoBox = item.box === 'info' || item.speaker === 'SYSTEM' || item.speaker === '研究員のメモ';
      bgImg.src = useInfoBox ? `${S1}stage_1/message_box_2.png` : `${S1}stage_1/message_box.png`;
    }
    document.getElementById('dialogueSpeaker').textContent = item.speaker || 'フラッシュ';
    if (item.tachie) document.getElementById('tachieImg').src = `${S1}tachie/${item.tachie}.png`;
    this.startTypewriter(item);
  }

  // ===================== Inputs & Modals =====================
  setupInputs() {
    window.addEventListener('pointerdown', () => this.audio.init(), { once: true });

    window.addEventListener('keydown', (e) => {
      this.audio.init();

      const helpOv = document.getElementById('helpModalOverlay');
      if (helpOv && helpOv.classList.contains('active')) {
        if (e.code === 'Escape') { e.preventDefault(); helpOv.classList.remove('active'); }
        else if (e.code === 'ArrowRight') { e.preventDefault(); if (this.changeHelpPage) this.changeHelpPage(1); }
        else if (e.code === 'ArrowLeft') { e.preventDefault(); if (this.changeHelpPage) this.changeHelpPage(-1); }
        return;
      }
      if (e.code === 'Escape' && this.minigameActive) { e.preventDefault(); this.closeMinigame(); return; }
      if (this.dialogue.active && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); this.advanceDialogue(); return; }
      if (this.minigameActive || this.busy || this.isStageClear) return;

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
      document.getElementById('itemCardMemo3').classList.toggle('locked', !this.memo.collected);
      ov.classList.add('active');
    });
    document.getElementById('itemBtnBack').addEventListener('click', (e) => { e.stopPropagation(); ov.classList.remove('active'); });
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.remove('active'); });

    const r1 = document.getElementById('itemCardReport1');
    if (r1) r1.addEventListener('click', (e) => {
      e.stopPropagation();
      ov.classList.remove('active');
      this.startDialogue([
        { speaker: '報告書①', text: '『いきなりブレーカーが<ruby>落<rt>お</rt></ruby>ち、<ruby>研究所<rt>けんきゅうじょ</rt></ruby>は<ruby>大<rt>だい</rt></ruby>パニックです。<ruby>助<rt>たす</rt></ruby>けて、だれか、このままじゃ……』', en: '"Suddenly the breaker tripped and the lab is in total panic. Somebody help, at this rate..."', tachie: 'komari', box: 'info' }
      ]);
    });
    const r2 = document.getElementById('itemCardReport2');
    if (r2) r2.addEventListener('click', (e) => {
      e.stopPropagation();
      ov.classList.remove('active');
      this.startDialogue([
        { speaker: '報告書②', text: 'ニューロン（<ruby>神経細胞<rt>しんけいさいぼう</rt></ruby>）は、<ruby>脳<rt>のう</rt></ruby>や<ruby>神経系<rt>しんけいけい</rt></ruby>を<ruby>構成<rt>こうせい</rt></ruby>する、<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>伝達<rt>でんたつ</rt></ruby>する<ruby>細胞<rt>さいぼう</rt></ruby>。', en: 'Neurons (nerve cells) are cells that make up the brain and nervous system, transmitting information.', tachie: 'komari', box: 'info' },
        { speaker: '報告書②', text: '<ruby>電気信号<rt>でんきしんごう</rt></ruby>（<ruby>活動電位<rt>かつどうでんい</rt></ruby>）を<ruby>発生<rt>はっせい</rt></ruby>させ、<ruby>神経線維<rt>しんけいせんい</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じて<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>える。', en: 'They generate electrical signals (action potentials) and carry information through nerve fibers.', tachie: 'komari', box: 'info' },
        { speaker: '報告書②', text: 'シナプスを<ruby>介<rt>かい</rt></ruby>してほかのニューロンとつながり、<ruby>思考<rt>しこう</rt></ruby>・<ruby>記憶<rt>きおく</rt></ruby>・<ruby>運動<rt>うんどう</rt></ruby>などを<ruby>支<rt>ささ</rt></ruby>えている。', en: 'Connected to other neurons via synapses, they support thought, memory, and movement.', tachie: 'ikari2', box: 'info' }
      ]);
    });
    const m3 = document.getElementById('itemCardMemo3');
    if (m3) m3.addEventListener('click', (e) => {
      e.stopPropagation();
      ov.classList.remove('active');
      this.startDialogue([
        { speaker: '研究員のメモ', text: '『もうここはダメなのかもしれない。<ruby>目<rt>め</rt></ruby>が<ruby>霞<rt>かす</rt></ruby>んで、<ruby>仲間<rt>なかま</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>さえ<ruby>見<rt>み</rt></ruby>えない……』', en: '"Maybe this place is finished. My sight is blurring..."', tachie: 'kanasi', box: 'info' }
      ]);
    });
  }

  setupClear() {
    document.getElementById('clearBtnReset').addEventListener('click', () => this.resetStage());
    document.getElementById('clearBtnNext').addEventListener('click', () => {
      window.location.href = '../stage_4/index.html';
    });
  }

  updateBatteryUI() {
    [1, 2, 3].forEach((i) => {
      const m = document.getElementById('batteryMask' + i);
      if (m) m.classList.toggle('depleted', this.battery.current < i);
    });
  }

  // ===================== Mini-Game Tasks (Completed Panels) =====================
  setupMinigameModal() {
    const ov = document.getElementById('minigameModalOverlay');
    const card = document.getElementById('minigameModalCard');
    if (ov) ov.addEventListener('click', (e) => { if (e.target === ov) this.closeMinigame(); });
    if (card) card.addEventListener('click', (e) => e.stopPropagation());
  }

  openMinigame(target) {
    this.audio.init(); this.audio.playStep();
    this.minigameActive = true;
    this.currentMinigame = { target, completed: false };
    this.keys.w = this.keys.a = false;
    if (this.minigameCleanup) { this.minigameCleanup(); this.minigameCleanup = null; }
    document.getElementById('minigameModalOverlay').classList.add('active');
    const body = document.getElementById('minigameBody');
    body.innerHTML = '';
    if (target.id === 'visual_breaker' || target.taskType === 'breaker_push') this.initBreakerPushGame(body);
    else if (target.taskType === 'signal') this.initSignalGame(body);
    else if (target.taskType === 'bubble') this.initBubbleGame(body);
    else if (target.taskType === 'distill') this.initDistillGame(body);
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
      if (target.id === 'visual_breaker') {
        this.breaker.isOn = true;
        this.isPowerOn = true;
        this.memo.visible = true;
        this.audio.play('chime');
      }
      this.updateGoalHud();
      this.startDialogue([
        { speaker: 'フラッシュ', text: target.text, en: target.en, tachie: target.tachie || 'tujou', box: 'info' }
      ]);
    }, 1500);
  }

  initSignalGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage">
        <img src="${S1}stage_1/mini_game1.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="signalCloseBtn" class="signal-close-btn">✕</button>
        <div id="signalOrbsLayer" class="signal-orbs-layer"></div>
        <img src="${S1}stage_1/mouse.png" alt="マウス" class="minigame-mouse-guide is-bottom-left" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay"><img src="${S1}stage_1/mini_game_clear.png" class="signal-clear-img" draggable="false"></div>
      </div>`;
    container.querySelector('#signalCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const layer = container.querySelector('#signalOrbsLayer');
    const pal = [{ id: 'yellow', hex: '#e2c340' }, { id: 'blue', hex: '#407cc0' }, { id: 'red', hex: '#d84550' }];
    const perms = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
    const li = Math.floor(Math.random() * perms.length);
    const rCands = perms.filter((_, i) => i !== li);
    const tOrder = perms[li].map((i) => pal[i]);
    const pOrder = rCands[Math.floor(Math.random() * rCands.length)].map((i) => pal[i]);
    const SY = ['26.95%', '46.25%', '65.55%'];
    tOrder.forEach((c, i) => { const o = document.createElement('div'); o.className = 'signal-orb is-target'; o.style.left = '24.93%'; o.style.top = SY[i]; o.style.backgroundColor = c.hex; layer.appendChild(o); });
    let sel = null, sw = false;
    const swap = (a, b) => {
      sw = true; const sa = +a.dataset.slot, sb = +b.dataset.slot;
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const dy = (rb.top + rb.height/2) - (ra.top + ra.height/2);
      const ax = Math.max((Math.min(ra.width, rb.width) || 80)*0.58, Math.abs(dy)*0.28);
      const t = pOrder[sa]; pOrder[sa] = pOrder[sb]; pOrder[sb] = t;
      a.dataset.slot = String(sb); b.dataset.slot = String(sa);
      a.style.top = SY[sb]; b.style.top = SY[sa]; a.style.zIndex = '6'; b.style.zIndex = '5';
      this.audio.playSwapSE();
      const d = 340;
      const a1 = a.animate([{ transform: `translate(-50%, calc(-50% + ${-dy}px)) scale(1.06) rotate(0deg)` }, { transform: `translate(calc(-50% + ${ax}px), calc(-50% + ${-dy*0.5}px)) scale(1.14) rotate(180deg)`, offset: 0.5 }, { transform: 'translate(-50%, -50%) scale(1) rotate(360deg)' }], { duration: d, easing: 'cubic-bezier(0.34,1.25,0.64,1)' });
      const a2 = b.animate([{ transform: `translate(-50%, calc(-50% + ${dy}px)) scale(1) rotate(0deg)` }, { transform: `translate(calc(-50% - ${ax}px), calc(-50% + ${dy*0.5}px)) scale(0.92) rotate(-180deg)`, offset: 0.5 }, { transform: 'translate(-50%, -50%) scale(1) rotate(-360deg)' }], { duration: d, easing: 'cubic-bezier(0.34,1.25,0.64,1)' });
      Promise.all([a1.finished, a2.finished]).catch(() => {}).then(() => { a.style.zIndex = ''; b.style.zIndex = ''; sw = false; if (pOrder.every((c, i) => c.id === tOrder[i].id)) this.onMinigameComplete(); });
    };
    pOrder.forEach((c, i) => {
      const o = document.createElement('div'); o.setAttribute('role', 'button'); o.className = 'signal-orb is-playable';
      o.dataset.slot = String(i); o.style.left = '75.03%'; o.style.top = SY[i]; o.style.backgroundColor = c.hex;
      o.addEventListener('click', (e) => {
        e.stopPropagation(); if (sw || !this.currentMinigame || this.currentMinigame.completed) return;
        if (!sel) { sel = o; o.classList.add('selected'); this.audio.play('dialogueNext'); }
        else if (sel === o) { o.classList.remove('selected'); sel = null; this.audio.playStep(); }
        else { const f = sel; f.classList.remove('selected'); sel = null; swap(f, o); }
      });
      layer.appendChild(o);
    });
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

    // Update Hold-to-Charge FLASH & Momentary Vision Afterimage
    const fc = this.flashCharge;
    if (fc.holding && !this.dialogue.active && !this.minigameActive && !this.isStageClear) {
      fc.value = Math.min(1, fc.value + dt * 0.78); // ~1.3s full charge
      const fill = document.getElementById('flashChargeFill');
      if (fill) fill.style.width = `${fc.value * 100}%`;
      const now = performance.now();
      
      if (fc.value >= 1) this.releaseFlash(true);
    }
    if (fc.visionAlpha > 0) fc.visionAlpha = Math.max(0, fc.visionAlpha - dt * 0.27); // ~3.7s lingering afterimage
    if (this.honeTimer > 0) this.honeTimer = Math.max(0, this.honeTimer - dt);
    if (fc.whiteAlpha > 0) fc.whiteAlpha = Math.max(0, fc.whiteAlpha - dt * 2.2);
    if (fc.textTimer > 0) fc.textTimer = Math.max(0, fc.textTimer - dt);
    if (fc.shake > 0) fc.shake = Math.max(0, fc.shake - dt * 45);

    if (this.isPowerOn && this.lightProgress < 1) this.lightProgress = Math.min(1, this.lightProgress + dt * 1.4);

    const blocked = !this.stageReady || this.isStageClear || this.dialogue.active || this.minigameActive || this.busy;
    if (!blocked) {
      let dir = 0;
      if (this.keys.w) dir += 1;
      if (this.keys.a) dir -= 1;
      this.player.isMoving = dir !== 0;

      if (dir) {
        let nextX = Math.max(80, Math.min(this.stageWidth - 100, this.player.x + dir * this.player.speed));
        // Prevent walking blindly into broken floor gaps unless illuminated by FLASH vision or full power
        const canSeeBridges = this.isPowerOn || fc.visionAlpha > 0.14;
        if (!canSeeBridges) {
          for (const g of this.gaps) {
            if (nextX > g.x1 - 24 && nextX < g.x2 + 24) {
              nextX = this.player.x <= g.x1 ? Math.min(nextX, g.x1 - 26) : Math.max(nextX, g.x2 + 26);
              if (!g.warned) {
                g.warned = true;
                this.startDialogue([
                  { text: 'おっと！<ruby>暗<rt>くら</rt></ruby>すぎて<ruby>足場<rt>あしば</rt></ruby>が<ruby>見<rt>み</rt></ruby>えん！Fキー<ruby>長押<rt>ながお</rt></ruby>しでFLASHして<ruby>道<rt>みち</rt></ruby>を<ruby>照<rt>て</rt></ruby>らそう！', en: 'Whoa! It is too dark to see the footing! Hold F to FLASH and reveal the path!', tachie: 'aseri' }
                ]);
              }
            }
          }
        }
        this.player.x = nextX;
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

    const s = this.charScale;
    const fb = this.frameBounds[this.anim.frame];
    this.player.bulbWorldX = this.player.x + (fb.ringX + this.bulbOffsetX - 480) * s * this.player.facing;
    this.player.bulbWorldY = this.floorY - (1250 - (fb.ringY + this.bulbOffsetY)) * s;

    const targetCam = Math.max(0, Math.min(this.stageWidth - this.width, this.player.x - 960));
    this.cameraX += (targetCam - this.cameraX) * 0.12;

    // Researcher's Memo pickup (replaces Report in Stage 3)
    if (this.memo.visible && !this.memo.collected && Math.abs(this.player.x - this.memo.x) < 85 && !blocked) {
      this.memo.collected = true;
      this.updateGoalHud();
      this.startDialogue([
        { text: 'これは……<ruby>報告書<rt>ほうこくしょ</rt></ruby>ではなく、<ruby>誰<rt>だれ</rt></ruby>かが<ruby>残<rt>のこ</rt></ruby>した<ruby>殴<rt>なぐ</rt></ruby>り<ruby>書<rt>が</rt></ruby>きのメモか？', en: 'This is not a report... it is a hastily scribbled memo?', tachie: 'komari' },
        { speaker: '研究員のメモ', text: '『もうここはダメなのかもしれない。<ruby>復旧<rt>ふっきゅう</rt></ruby>が<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わず、データもボロボロだ。...だれか、<ruby>助<rt>たす</rt></ruby>けてくれ......』', en: '"Maybe this place is finished. Recovery will not make it in time, and the data is falling apart... Somebody, please help..."', tachie: 'kanasi', box: 'info' },
        { speaker: 'SYSTEM', text: '【<ruby>研究員<rt>けんきゅういん</rt></ruby>のメモ】が ITEM に<ruby>追加<rt>ついか</rt></ruby>されました。', en: '[Researcher\'s Memo] was added to your ITEM.', tachie: 'kanasi', box: 'info' }
      ]);
    }

    // Exit shutter
    const exitCX = this.exit.x + this.exit.width / 2;
    const isNearExit = this.isPowerOn && Math.abs(this.player.x - exitCX) < 460;
    if (isNearExit !== this.exit.wasNear) { if (isNearExit) this.audio.play('shutter'); this.exit.wasNear = isNearExit; }
    const targetOpen = isNearExit ? 0.88 : 0.0;
    if (this.exit.shutterProgress < targetOpen) this.exit.shutterProgress = Math.min(targetOpen, this.exit.shutterProgress + dt * 1.5);
    else if (this.exit.shutterProgress > targetOpen) this.exit.shutterProgress = Math.max(targetOpen, this.exit.shutterProgress - dt * 1.8);

    if (this.exit.shutterProgress > 0.6 && this.player.x >= exitCX - 30 && !this.isStageClear) {
      this.isStageClear = true; try { const prev = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0; if (3 > prev) localStorage.setItem('flashHeadClearedStage', '3'); } catch (e) {}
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

    // 1. Visual Cortex Darker Blue-Slate Wall + user-created parts/
    // Layer Rule: Everything EXCEPT [machine_server, machine1, generator_core] & Flash sits UNDER the floor layer!
    const ceilY = 148; // cleanly below top header bar
    const floorTopY = this.floorY - 22; // 943: top edge of parts/floor.png

    ctx.fillStyle = '#336199';
    ctx.fillRect(0, this.stageOffsetY, this.width, this.floorY - this.stageOffsetY);

    // Subtle clean laboratory wall panel seams (no cluttered wires)
    ctx.save();
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.16)';
    ctx.lineWidth = 3;
    for (let wx = 480; wx < this.stageWidth; wx += 480) {
      const sxLine = wx - this.cameraX;
      if (sxLine < -10 || sxLine > this.width + 10) continue;
      ctx.beginPath();
      ctx.moveTo(sxLine, ceilY);
      ctx.lineTo(sxLine, floorTopY);
      ctx.stroke();
    }
    ctx.restore();

    this.drawImg(this.assets.window, 5480, 235, 260, 167);
    this.drawImg(this.assets.cautionSign, 2265, 520, 230, 156);
    this.drawImg(this.assets.cautionSign, 4245, 520, 230, 156);
    this.drawImg(this.assets.cameraSec, 1680, ceilY + 2, 150, 111);
    this.drawImg(this.assets.cameraSec, 3640, ceilY + 2, 150, 111);

    const lightImg = this.isPowerOn ? this.assets.ceilingLightOn : this.assets.ceilingLightOff;
    [700, 2740, 4800, 6000].forEach((lx) => this.drawImg(lightImg, lx, ceilY, 440, 48));

    // Under-floor grounded props (bold ~0.8x reference scale, tucked cleanly behind floorTopY, ZERO overlap!)
    // Before power: capsule_pod & tank_monster_2. After power: monsters liquefy -> monster_change_capsule_pod & tank_notmonster_2!
    const showBridges = this.flashCharge.visionAlpha > 0.08 || this.isPowerOn;
    const capImg = this.isPowerOn ? this.assets.capsuleMonster : this.assets.capsulePod;
    const tank2Img = this.isPowerOn ? this.assets.tankNotMonster2 : this.assets.tankMonster2;

    this.drawImg(this.assets.doorEntrance, 80, floorTopY + 14 - 583, 345, 583);
    this.drawImg(capImg, 540, floorTopY + 20 - 615, 781, 615);
    this.drawImg(this.assets.machine2, 1540, floorTopY + 10 - 649, 463, 649);
    this.drawImg(tank2Img, 2650, floorTopY + 8 - 583, 577, 583);
    this.drawImg(this.assets.tankBroken, 3330, floorTopY + 10 - 593, 767, 593);
    this.drawImg(capImg, 4630, floorTopY + 20 - 615, 781, 615);
    this.drawBreakerBox();
    this.drawImg(this.assets.uvMachine, 5810, floorTopY + 12 - 649, 717, 649);
    this.drawExit();

    // 2. Floor Layer (parts/floor.png) + Broken Floor Gaps & Illuminated Stepping Bridges
    const fl = this.assets.floor;
    if (fl && fl.complete && fl.naturalWidth > 0) ctx.drawImage(fl, -this.cameraX, floorTopY, this.stageWidth + 200, 220);
    else { ctx.fillStyle = '#141923'; ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY); }

    this.drawFloorGaps(showBridges);

    // Splattered liquid puddles (melt1 / melt2) flush on floorTopY:
    // Entrance area is already ruined from the start; deeper tank puddles appear after power liquefies them
    this.drawMeltPuddles(floorTopY);

    // 3. Above-Floor Layer: collectibles + icons + Flash!
    this.drawMemo();
    this.drawInspectIcon();
    this.drawPlayer();

    // 3. Heavy Visual Cortex Darkness + Weak Head Light + Momentary FLASH Reveal!
    this.drawDarknessAndFlashVision();

    // 4. Foreground Prompts & Momentary White Flash + Comic "FLASH!"
    this.drawInspectPrompt();
    this.drawFlashOverlay();

    ctx.restore();
  }

  drawMeltPuddles(floorTopY) {
    // Entrance area puddles are present from the start to show the ruined state immediately
    const entrancePuddles = [
      { img: this.assets.melt1, x: 250, w: 230 },
      { img: this.assets.melt2, x: 465, w: 190 }
    ];
    // Deeper puddles appear after power restores and liquefies the tanks/capsules
    const postPowerPuddles = [
      { img: this.assets.melt1, x: 1430, w: 220 },
      { img: this.assets.melt2, x: 2940, w: 260 },
      { img: this.assets.melt1, x: 3710, w: 250 },
      { img: this.assets.melt2, x: 5600, w: 240 }
    ];

    const drawList = (list, alpha) => {
      if (alpha <= 0.01) return;
      this.ctx.save();
      this.ctx.globalAlpha = alpha;
      for (const p of list) {
        const img = p.img;
        if (!img || !img.complete || !img.naturalWidth) continue;
        const sx = p.x - this.cameraX;
        if (sx < -400 || sx > this.width + 400) continue;
        const h = p.w * (img.naturalHeight / img.naturalWidth);
        this.ctx.drawImage(img, sx - p.w / 2, floorTopY - h + 2, p.w, h);
      }
      this.ctx.restore();
    };

    drawList(entrancePuddles, 1.0);
    if (this.isPowerOn) {
      drawList(postPowerPuddles, Math.min(1, this.lightProgress * 1.2));
    }
  }

  drawFloorGaps(showBridges) {
    const ctx = this.ctx;
    const floorTopY = this.floorY - 22;
    for (const g of this.gaps) {
      const gx = g.x1 - this.cameraX;
      const gw = g.x2 - g.x1;
      if (gx > this.width + 120 || gx + gw < -120) continue;

      // 1. Deep collapsed chasm cutting through floor.png with jagged broken concrete/metal lips
      ctx.save();
      const pitGrad = ctx.createLinearGradient(0, floorTopY, 0, floorTopY + 170);
      pitGrad.addColorStop(0, '#070b14');
      pitGrad.addColorStop(0.55, '#03050a');
      pitGrad.addColorStop(1, '#010205');
      ctx.fillStyle = pitGrad;
      ctx.beginPath();
      ctx.moveTo(gx, floorTopY);
      ctx.lineTo(gx + gw, floorTopY);
      ctx.lineTo(gx + gw - 14, floorTopY + 42);
      ctx.lineTo(gx + gw + 8, floorTopY + 86);
      ctx.lineTo(gx + gw - 8, floorTopY + 175);
      ctx.lineTo(gx + 10, floorTopY + 175);
      ctx.lineTo(gx - 8, floorTopY + 92);
      ctx.lineTo(gx + 14, floorTopY + 44);
      ctx.closePath();
      ctx.fill();

      // Broken left & right edge highlights + dangling severed wires
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(gx, floorTopY);
      ctx.lineTo(gx + 14, floorTopY + 44);
      ctx.lineTo(gx - 8, floorTopY + 92);
      ctx.moveTo(gx + gw, floorTopY);
      ctx.lineTo(gx + gw - 14, floorTopY + 42);
      ctx.lineTo(gx + gw + 8, floorTopY + 86);
      ctx.stroke();

      // Dangling broken yellow/dark cables from broken floor lips
      ctx.strokeStyle = '#e2c340';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(gx + 8, floorTopY + 26);
      ctx.quadraticCurveTo(gx + 34, floorTopY + 54, gx + 22, floorTopY + 88);
      ctx.moveTo(gx + gw - 8, floorTopY + 28);
      ctx.quadraticCurveTo(gx + gw - 36, floorTopY + 58, gx + gw - 20, floorTopY + 92);
      ctx.stroke();
      ctx.restore();

      // 2. Walkable Emergency Catwalk Bridge (clearly revealed during FLASH afterimage or when powered)
      if (showBridges) {
        const alpha = this.isPowerOn ? 1.0 : Math.min(1, this.flashCharge.visionAlpha * 1.45);
        ctx.save();
        ctx.globalAlpha = alpha;

        // Subtle golden glow under the materialized catwalk
        const glow = ctx.createLinearGradient(0, floorTopY - 4, 0, floorTopY + 44);
        glow.addColorStop(0, 'rgba(226, 195, 64, 0.36)');
        glow.addColorStop(1, 'rgba(226, 195, 64, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(gx - 6, floorTopY, gw + 12, 44);

        // Steel truss frame spanning cleanly across the pit
        const bx = gx - 10;
        const bw = gw + 20;
        const by = floorTopY;
        const bh = 26;

        ctx.fillStyle = '#1e293b';
        ctx.fillRect(bx, by + 6, bw, bh - 4);

        // Diagonal truss struts
        ctx.strokeStyle = '#e2c340';
        ctx.lineWidth = 3;
        const segs = 6;
        const segW = bw / segs;
        ctx.beginPath();
        for (let i = 0; i < segs; i++) {
          const sx1 = bx + i * segW;
          const sx2 = sx1 + segW;
          ctx.moveTo(sx1, by + bh);
          ctx.lineTo(sx2, by + 8);
          ctx.moveTo(sx1, by + 8);
          ctx.lineTo(sx2, by + bh);
        }
        ctx.stroke();

        // Top solid yellow walkable deck bar with bold comic outline
        ctx.fillStyle = '#e2c340';
        ctx.fillRect(bx, by, bw, 10);
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 3.5;
        ctx.strokeRect(bx, by, bw, 10);
        ctx.strokeRect(bx, by + 10, bw, bh - 8);

        // Side anchor bolts
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(bx + 6, by + 3, 6, 4);
        ctx.fillRect(bx + bw - 12, by + 3, 6, 4);

        ctx.restore();
      }
    }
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
    const leverW = b.w * 0.135;
    const leverH = b.h * 0.175;
    const topRatio = 0.58 - this.breaker.leverProgress * 0.34;
    const leverY = sy + b.h * topRatio;
    slotCenters.forEach((r) => {
      const lx = sx + b.w * r - leverW / 2;
      ctx.fillStyle = '#e2c340';
      ctx.fillRect(lx, leverY, leverW, leverH);
      ctx.strokeStyle = '#111827'; ctx.lineWidth = 3;
      ctx.strokeRect(lx, leverY, leverW, leverH);
      ctx.fillStyle = '#111827';
      ctx.fillRect(lx + 4, leverY + leverH / 2 - 1.5, leverW - 8, 3);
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

  drawMemo() {
    if (!this.memo.visible || this.memo.collected) return;
    const img = this.assets.hokokusho;
    if (!img.complete || !img.naturalWidth) return;
    const sx = this.memo.x - this.cameraX, bob = Math.sin(performance.now() * 0.005) * 6;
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

  drawDarknessAndFlashVision() {
    // Pitch black darkness normally; momentarily lifted by FLASH visionAlpha, permanently lifted when powered!
    const visibility = Math.max(this.lightProgress, this.flashCharge.visionAlpha * 0.92);
    const dark = Math.max(0, 0.96 * (1 - visibility));
    if (dark <= 0.01) return;

    if (!this.darkCanvas) {
      this.darkCanvas = document.createElement('canvas');
      this.darkCanvas.width = this.width; this.darkCanvas.height = this.height;
    }
    const d = this.darkCanvas.getContext('2d');
    d.globalCompositeOperation = 'source-over';
    d.clearRect(0, 0, this.width, this.height);
    d.fillStyle = `rgba(3, 5, 11, ${dark})`;
    d.fillRect(0, 0, this.width, this.height);

    d.globalCompositeOperation = 'destination-out';
    const hx = this.player.bulbWorldX - this.cameraX;
    const hy = this.player.bulbWorldY;
    // Narrow dimmed head glow normally (145px), swells while charging FLASH!
    const r = 145 + this.flashCharge.value * 95 + Math.sin(this.player.glowPulse) * 4;
    const grad = d.createRadialGradient(hx, hy, r * 0.65, hx, hy, r);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.7, 'rgba(0,0,0,0.92)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    d.fillStyle = grad;
    d.beginPath(); d.arc(hx, hy, r, 0, Math.PI * 2); d.fill();

    this.ctx.drawImage(this.darkCanvas, 0, 0);

    // Charging golden aura around head while holding F
    if (this.flashCharge.value > 0.02) {
      this.ctx.save();
      const auraR = 40 + this.flashCharge.value * 95;
      const ag = this.ctx.createRadialGradient(hx, hy, 5, hx, hy, auraR);
      ag.addColorStop(0, `rgba(254, 240, 138, ${0.75 * this.flashCharge.value})`);
      ag.addColorStop(1, 'rgba(226, 195, 64, 0)');
      this.ctx.fillStyle = ag;
      this.ctx.beginPath(); this.ctx.arc(hx, hy, auraR, 0, Math.PI * 2); this.ctx.fill();
      this.ctx.restore();
    }
  }

  drawFlashOverlay() {
    const fc = this.flashCharge;
    const ctx = this.ctx;
    if (fc.whiteAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 255, 255, ${fc.whiteAlpha})`;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }
    const img = this.assets.flashText;
    if (fc.textTimer > 0 && img && img.complete && img.naturalWidth > 0) {
      const elapsed = 1.1 - fc.textTimer;
      // Snappy pop-in bounce (0.35 -> 1.06 -> 1.0) matching Stage 1 feel
      let popScale = 1.0;
      if (elapsed < 0.14) popScale = 0.35 + (elapsed / 0.14) * 0.72;
      else if (elapsed < 0.24) popScale = 1.07 - ((elapsed - 0.14) / 0.10) * 0.07;

      const fade = Math.min(1, fc.textTimer / 0.32);
      const drawW = 540;
      const drawH = drawW * (img.naturalHeight / img.naturalWidth);

      // Shifted strongly right of Dr. Flash's head so "FLASH!" bursts cleanly from above his head out to the right
      const hx = this.player.bulbWorldX - this.cameraX;
      const hy = this.player.bulbWorldY;
      const textX = Math.max(drawW / 2 + 24, Math.min(this.width - drawW / 2 - 24, hx + 185));
      const textY = Math.max(160 + drawH / 2, this.floorY - 565);

      ctx.save();
      // Brief radial flash starburst at head bulb during initial burst
      if (elapsed < 0.45) {
        const starAlpha = Math.max(0, 1 - elapsed / 0.45) * 0.85;
        ctx.save();
        ctx.globalAlpha = starAlpha;
        ctx.translate(hx, hy - 20);
        const spikes = 12;
        const outerR = 165 * popScale;
        const innerR = 52 * popScale;
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const ang = (i * Math.PI) / spikes - Math.PI / 2;
          const r = i % 2 === 0 ? outerR : innerR;
          if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
          else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
        }
        ctx.closePath();
        const sg = ctx.createRadialGradient(0, 0, 10, 0, 0, outerR);
        sg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        sg.addColorStop(0.55, 'rgba(254, 240, 138, 0.8)');
        sg.addColorStop(1, 'rgba(226, 195, 64, 0)');
        ctx.fillStyle = sg;
        ctx.fill();
        ctx.restore();
      }

      ctx.globalAlpha = fade;
      ctx.translate(textX, textY);
      ctx.scale(popScale, popScale);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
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
  window.stage3Game = new Stage3Game();
});
