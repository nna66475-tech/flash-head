// FLASH HEAD - STAGE 1 [Full Stage Gameplay Engine]
// Native 1920 x 1080 Resolution with Horizontal Scrolling & Darkness System

class AudioController {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.ambientGain = null;
    this.ambientOsc = null;

    // Volume settings (0.0 to 1.0)
    this.bgmVolume = 0.28;
    this.seVolume = 0.50;

    // BGM: FLUSH HEAD.wav (Moderate volume as requested)
    this.bgm = new Audio('FLUSH HEAD.wav');
    this.bgm.loop = true;
    this.bgm.volume = this.bgmVolume;

    // Shutter Open/Close SE: SE/カーソル移動5.mp3
    this.shutterSE = new Audio('SE/カーソル移動5.mp3');
    this.shutterSE.volume = this.seVolume;

    // Stage Title Card Jingle SE
    this.titleSE = new Audio('SE/決定ボタンを押す14.mp3');
    this.titleSE.volume = this.seVolume;

    // Head Radial Chime SE: Angel08-1(Chime-High-Long).mp3
    this.chimeSE = new Audio('SE/Angel08-1(Chime-High-Long).mp3');
    this.chimeSE.loop = false;
    this.chimeSE.volume = this.seVolume;

    // Dialogue Next/Advance SE: SE/決定ボタンを押す2.mp3
    this.dialogueNextSE = new Audio('SE/決定ボタンを押す2.mp3');
    this.dialogueNextSE.volume = this.seVolume;

    // Dialogue Message Show SE: SE/メッセージ表示音1.mp3
    this.messageShowSE = new Audio('SE/メッセージ表示音1.mp3');
    this.messageShowSE.volume = this.seVolume;
  }

  setBgmVolume(val) {
    this.bgmVolume = Math.max(0, Math.min(1, val));
    if (this.bgm) {
      this.bgm.volume = this.bgmVolume;
    }
  }

  setSeVolume(val) {
    this.seVolume = Math.max(0, Math.min(1, val));
    if (this.shutterSE) this.shutterSE.volume = this.seVolume;
    if (this.titleSE) this.titleSE.volume = this.seVolume;
    if (this.chimeSE) this.chimeSE.volume = this.seVolume;
    if (this.dialogueNextSE) this.dialogueNextSE.volume = this.seVolume;
    if (this.messageShowSE) this.messageShowSE.volume = this.seVolume;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.startAmbient();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.startBgm();
  }

  startBgm() {
    if (!this.enabled || !this.bgm) return;
    if (this.bgm.paused) {
      this.bgm.play().catch(() => {
        // Autoplay may wait for user interaction
      });
    }
  }

  stopBgm() {
    if (this.bgm) {
      this.bgm.pause();
    }
  }

  playShutterSE() {
    if (!this.enabled || !this.shutterSE) return;
    try {
      this.shutterSE.currentTime = 0;
      this.shutterSE.play().catch(() => {});
    } catch (e) {}
  }

  playTitleSE() {
    if (!this.enabled || !this.titleSE) return;
    try {
      this.titleSE.currentTime = 0;
      const p = this.titleSE.play();
      if (p && p.catch) {
        p.catch(() => {
          const retry = () => {
            this.titleSE.currentTime = 0;
            this.titleSE.play().catch(() => {});
            window.removeEventListener('pointerdown', retry);
            window.removeEventListener('keydown', retry);
          };
          window.addEventListener('pointerdown', retry, { once: true });
          window.addEventListener('keydown', retry, { once: true });
        });
      }
    } catch (e) {}
  }

  playChimeSE() {
    if (!this.enabled || !this.chimeSE) return;
    try {
      this.chimeSE.currentTime = 0;
      this.chimeSE.play().catch(() => {});
    } catch (e) {}
  }

  playDialogueNextSE() {
    if (!this.enabled || !this.dialogueNextSE) return;
    try {
      this.dialogueNextSE.currentTime = 0;
      this.dialogueNextSE.play().catch(() => {});
    } catch (e) {}
  }

  playMessageShowSE() {
    if (!this.enabled || !this.messageShowSE) return;
    try {
      this.messageShowSE.volume = this.seVolume * 0.65;
      this.messageShowSE.currentTime = 0;
      this.messageShowSE.play().catch(() => {});
    } catch (e) {}
  }

  stopMessageShowSE() {
    if (!this.messageShowSE) return;
    try {
      this.messageShowSE.pause();
      this.messageShowSE.currentTime = 0;
    } catch (e) {}
  }

  startAmbient() {
    if (!this.enabled || !this.ctx || this.ambientOsc) return;
    try {
      this.ambientOsc = this.ctx.createOscillator();
      this.ambientGain = this.ctx.createGain();
      this.ambientOsc.type = 'sine';
      this.ambientOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // Low lab hum
      this.ambientGain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      this.ambientOsc.connect(this.ambientGain);
      this.ambientGain.connect(this.ctx.destination);
      this.ambientOsc.start();
    } catch (e) {}
  }

  playStep() {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(75, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(25, this.ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.09);
    } catch (e) {}
  }

  playSwitch() {
    if (!this.enabled || !this.ctx) return;
    try {
      // Heavy mechanical button clunk
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(60, this.ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.13);
    } catch (e) {}
  }

  playFlashImpact() {
    if (!this.enabled || !this.ctx) return;
    try {
      // Big comic boom + electricity crackle
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = 'square';
      osc1.frequency.setValueAtTime(150, now);
      osc1.frequency.exponentialRampToValueAtTime(40, now + 0.4);
      gain1.gain.setValueAtTime(0.3, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc1.start();
      osc1.stop(now + 0.46);

      // Light flicker buzz
      for (let i = 0; i < 4; i++) {
        const spark = this.ctx.createOscillator();
        const sg = this.ctx.createGain();
        spark.type = 'sawtooth';
        spark.frequency.setValueAtTime(400 + Math.random() * 500, now + i * 0.08);
        sg.gain.setValueAtTime(0.12, now + i * 0.08);
        sg.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.06);
        spark.connect(sg);
        sg.connect(this.ctx.destination);
        spark.start(now + i * 0.08);
        spark.stop(now + i * 0.08 + 0.07);
      }
    } catch (e) {}
  }

  playShutter() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.linearRampToValueAtTime(260, now + 0.5);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(now + 0.52);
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
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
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
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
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
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    } catch (e) {}
  }

  playChargeTickSE(progress = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const freq = 240 + progress * 520;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.12, now + 0.08);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11 * this.seVolume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch (e) {}
  }

  playClearFanfare() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const notes = [440, 554.37, 659.25, 880]; // A, C#, E, A
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0, now + idx * 0.12);
        gain.gain.linearRampToValueAtTime(0.2, now + idx * 0.12 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.6);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.62);
      });
    } catch (e) {}
  }
}

// Spark Particle System
class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  addSpark(x, y, color = '#f6e05e', count = 5) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.03,
        size: 2.5 + Math.random() * 3.5,
        color
      });
    }
  }

  update() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  draw(ctx, cameraX) {
    // Particle rendering disabled per request
  }
}

// Stage 1 Main Game Engine
class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.audio = new AudioController();
    this.particles = new ParticleSystem();

    // Native resolution
    this.width = 1920;
    this.height = 1080;

    // Load Assets
    this.assets = {
      back: this.loadImage('stage_1/back.png'),
      button1: this.loadImage('stage_1/bottun1.png'),
      button2: this.loadImage('stage_1/bottun2.png'),
      exit1: this.loadImage('stage_1/exit1.png'),
      exit2: this.loadImage('stage_1/exit2.png'),
      hokokusho: this.loadImage('stage_1/hokokusho.png'),
      kiken: this.loadImage('stage_1/kiken.png'),
      flashText: this.loadImage('stage_1/flash.png'),
      miniGame1: this.loadImage('stage_1/mini_game1.png'),
      miniGame2: this.loadImage('stage_1/mini_game2.png'),
      miniGame3: this.loadImage('stage_1/mini_game3.png'),
      mawasu: this.loadImage('stage_1/mawasu.png'),
      game3UI: this.loadImage('stage_1/game3_UI.png'),
      mouseUI: this.loadImage('stage_1/mouse.png'),
      miniGame4: this.loadImage('stage_1/mini_game4.png'),
      charge1: this.loadImage('stage_1/charge1.png'),
      charge2: this.loadImage('stage_1/charge2.png'),
      help1: this.loadImage('stage_1/help1.png'),
      help2: this.loadImage('stage_1/help2.png'),
      help3: this.loadImage('stage_1/help3.png'),
      miniGameClear: this.loadImage('stage_1/mini_game_clear.png'),
      messageBox2: this.loadImage('stage_1/message_box_2.png')
    };

    // Load Character Walk Frames
    this.walkSprites = [];
    for (let i = 1; i <= 8; i++) {
      this.walkSprites.push(this.loadImage(`flash_walk/flash_${i}.png`));
    }

    // Frame sample ring centers for head lightbulb
    this.frameBounds = [
      { minY: 112, maxY: 1252, ringX: 503.3, ringY: 196.0 }, // Frame 1
      { minY: 156, maxY: 1252, ringX: 489.8, ringY: 242.0 }, // Frame 2 (Down)
      { minY: 124, maxY: 1252, ringX: 485.3, ringY: 210.0 }, // Frame 3
      { minY: 96,  maxY: 1248, ringX: 495.4, ringY: 182.6 }, // Frame 4 (Up)
      { minY: 116, maxY: 1244, ringX: 499.9, ringY: 201.0 }, // Frame 5
      { minY: 156, maxY: 1268, ringX: 489.8, ringY: 242.0 }, // Frame 6 (Down)
      { minY: 156, maxY: 1260, ringX: 489.8, ringY: 242.0 }, // Frame 7
      { minY: 124, maxY: 1236, ringX: 491.4, ringY: 208.6 }  // Frame 8
    ];

    // Stage Geometry Settings (Shifted down so top of back.png is fully visible under header)
    this.stageScale = 1.0;
    this.stageWidth = 4555;
    this.stageOffsetY = 70; // shifts scene down so top laboratory elements are not hidden by header
    this.floorY = 895 + this.stageOffsetY; // 965: ground stays on screen, bottom excess naturally trims

    // Camera
    this.cameraX = 0;

    // Player (Dr. Flash)
    this.charScale = 0.38; // further enlarged Dr. Flash (~480px tall)
    this.player = {
      x: 280,
      width: 140,
      speed: 5.5,
      facing: 1, // 1: right, -1: left
      isMoving: false,
      wasMoving: false,
      glowPulse: 0,
      bulbWorldX: 0,
      bulbWorldY: 0
    };

    // Animation Controller
    this.anim = {
      fps: 9,
      timer: 0,
      currentFrame: 0
    };
    this.bulbOffsetX = 40; // slightly rightward offset
    this.bulbOffsetY = 55; // lowered toward head/forehead center to eliminate top margin void

    // Controls
    this.keys = {
      w: false,
      a: false,
      d: false
    };

    // Stage 1 Gimmick: Power Switch Button
    // Placed around the middle of stage (floorY = 895)
    this.buttonScale = 0.9;
    this.button = {
      x: 2250,
      width: 234 * this.buttonScale,
      height1: 150 * this.buttonScale,
      height2: 70 * this.buttonScale,
      isPressed: false
    };

    // Stage 1 Exit (Doorway & Rolling Shutter at rightmost edge)
    this.exitScale = 0.82;
    this.exit = {
      x: 3980,
      width: 493 * this.exitScale,
      height: 809 * this.exitScale,
      shutterProgress: 0.0, // 0.0: closed, 1.0: fully open
      wasNear: false
    };

    // Collectible Item: 報告書 (hokokusho) - placed in front of shutter
    this.hokokushoItem = {
      x: 3700,       // just before the exit shutter (exit.x = 3980)
      collected: false,
      pickupRadius: 80
    };

    // Dialogue & Story System
    this.dialogue = {
      active: false,
      queue: [],
      currentIndex: -1,
      currentLine: null,
      onComplete: null
    };

    // Special head glow boost for 「！？なんだこの頭は...」
    this.headGlowBoost = 0; // 0.0 to 1.0

    // Radial Stripes Head Light Effect
    this.radialStripes = {
      active: false,
      state: 'idle', // 'idle' | 'expanding' | 'rotating' | 'shrinking'
      radius: 0,
      maxRadius: 2400, // Covers entire 1920x1080 canvas from head
      angle: 0,
      alpha: 0,
      stripesCount: 16, // 16 dark & 16 bright rays alternating
      onShrunkCallback: null
    };

    // Flags for triggered story events
    this.dialogueTriggered = {
      intro: false,
      afterButton: false,
      afterHokokusho: false
    };

    // Lighting & Power System
    this.isPowerOn = false;
    this.lightProgress = 0.0; // 0.0: Pitch black darkness, 1.0: Full laboratory illumination
    this.flickerTimer = 0;

    // Comic "FLASH!" Effect Popup State
    this.comicFlash = {
      active: false,
      timer: 0,
      duration: 2.0,
      scale: 0,
      alpha: 1,
      shake: 0
    };

    // Battery / Power Meter (Max 3 cells, depletes by 1 upon FLASH! impact)
    this.battery = {
      max: 3,
      current: 3
    };

    // Game Flow States
    this.isStageClear = false;
    this.clearFadeAlpha = 0;

    // Inspect (調べる) Points for Stage 1 with Mini-Game Task definitions
    // Coordinates (x, y) represent the exact visual center of each motif on back.png (+ stageOffsetY = 70)
    this.inspectPoints = [
      {
        id: 'tank_yellow_cylinder',
        x: 3228, // Exact center of the twin large yellow cylinder tanks (2754..3704)
        y: 598,  // Vertical center (528 + stageOffsetY 70)
        radius: 360,
        name: '黄色い謎の液体',
        taskType: 'bubble',
        taskTitle: 'TASK // BUBBLE SHIFT',
        taskDesc: '▲▼ボタンで泡を反対側（上⇔下）へ移動させよ！',
        completed: false,
        text: 'なんだこの<ruby>黄色<rt>きいろ</rt></ruby>い<ruby>液体<rt>えきたい</rt></ruby>！？ なんだか<ruby>生温<rt>なまぬる</rt></ruby>くて、ドクドク動いてる気がするぞ…！',
        en: 'What is this yellow liquid?! It feels warm and kind of pulsing...!',
        tachie: 'komari'
      },
      {
        id: 'tank_filter',
        x: 954,  // Exact center of the yellow filter tank (817..1091)
        y: 558,  // Vertical center (488 + stageOffsetY 70)
        radius: 260,
        name: '黄色い液体',
        taskType: 'distill',
        taskTitle: 'TASK // DISTILLATION',
        taskDesc: 'マウスまたは矢印キーでハンドルを回して100%まで蒸留せよ！',
        completed: false,
        text: 'フィルターに<ruby>細<rt>ほそ</rt></ruby>い<ruby>糸<rt>いと</rt></ruby>みたいなものがびっしりだ。<ruby>機械<rt>きかい</rt></ruby>のコードじゃなさそうだが…？',
        en: 'Tiny threads are tangled all over the filter. They do not look like wires...',
        tachie: 'tujou'
      },
      {
        id: 'black_machine',
        x: 1934, // Exact center of the black machine (1644..2225)
        y: 615,  // Vertical center (545 + stageOffsetY 70)
        radius: 260,
        name: '謎の機械',
        taskType: 'signal',
        taskTitle: 'TASK // SIGNAL ALIGN',
        taskDesc: '右の丸を2つタップして入れ替え、左と同じ並び順にせよ！',
        completed: false,
        text: 'この<ruby>機械<rt>きかい</rt></ruby>、<ruby>電気<rt>でんき</rt></ruby>が<ruby>奥<rt>おく</rt></ruby>までずーっとつながってるみたいだぞ！',
        en: 'Looks like the power from this machine runs all the way into the back!',
        tachie: 'ikari1'
      }
    ];
    this.activeInspectTarget = null;
    this.minigameActive = false;
    this.currentMinigame = null;

    // Setup input and UI
    this.flashCharge = { holding: false, keyLocked: false, value: 0, whiteAlpha: 0 };
    // New Prototype Systems: FLASH Ammo Limit (4), A/B Toggle Walls + Sensor Switch Box, Report Fragments (4)
    this.flashAmmo = { current: 4, max: 4, emptyWarnTimer: 0 };
    this.toggleState = 0; // 0: A=ON / B=OFF, 1: A=OFF / B=ON
    this.toggleWalls = [
      { x: 2680, w: 64, group: 'A' },
      { x: 3120, w: 64, group: 'B' }
    ];
    this.switchBoxes = [
      { x: 2480, y: 660, targetX: 2680, targetY: 660 }
    ];
    this.rechargeStations = [];
    this.worldFragment = { x: 2900, collected: false };
    this.reportFragments = { count: 0, total: 4, toastText: '', toastTimer: 0 };
    this.flashChargeAudio = new Audio('../SE/nc94573_『キュイーン!!』(エネルギーが溜まっていく).mp3');
    this.flashChargeAudio.volume = 0.5;
    this.flashShutterAudio = new Audio('../SE/カメラのシャッター3.mp3');
    this.flashShutterAudio.volume = 0.55;
    this.honeImg = new Image();
    this.honeImg.src = '../hone.png';
    this.honeTimer = 0;
    this.kakeraImg = new Image();
    this.kakeraImg.src = '../parts/houkokusho_kakera.png';
    this.setupInputs();
    this.setupUI();
    this.setupFlashChargeUI();
    this.setupHomeScreen();

    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  setupHomeScreen() {
    const homeOv = document.getElementById('homeTitleOverlay');
    const btnStart = document.getElementById('homeBtnStart');
    const btnHelp = document.getElementById('homeBtnHelp');
    const btnSelect = document.getElementById('homeBtnStageSelect');
    const btnLang = document.getElementById('homeBtnLang');
    const selectOv = document.getElementById('stageSelectOverlay');
    const selectGrid = document.getElementById('stageSelectGrid');
    const selectClose = document.getElementById('stageSelectClose');
    const menuHome = document.getElementById('menuBtnHome');

    const applyLang = (lang) => {
      const isEn = lang === 'en';
      document.body.classList.toggle('lang-en', isEn);
      if (btnLang) btnLang.textContent = isEn ? 'LANGUAGE: English' : 'LANGUAGE: 日本語';
      if (btnHelp) btnHelp.textContent = isEn ? 'HOW TO PLAY' : '遊び方';
      if (btnSelect) btnSelect.textContent = isEn ? 'STAGE SELECT' : 'ステージ選択';
      if (selectClose) selectClose.textContent = isEn ? 'BACK' : '戻る';
      const stTitle = selectOv ? selectOv.querySelector('.stage-select-title') : null;
      if (stTitle) stTitle.textContent = isEn ? 'STAGE SELECT' : 'STAGE SELECT // ステージ選択';
    };
    const savedLang = (() => { try { return localStorage.getItem('flashHeadLang') || 'ja'; } catch (e) { return 'ja'; } })();
    applyLang(savedLang);
    if (btnLang) {
      btnLang.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.init();
        this.audio.playDialogueNextSE();
        const next = document.body.classList.contains('lang-en') ? 'ja' : 'en';
        try { localStorage.setItem('flashHeadLang', next); } catch (err) {}
        applyLang(next);
      });
    }

    if (menuHome) {
      menuHome.addEventListener('click', (e) => {
        e.stopPropagation();
        window.location.href = 'index.html';
      });
    }

    if (btnStart && homeOv) {
      btnStart.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.init();
        homeOv.classList.remove('active');
        this.showStageTitleCard(() => {
          if (!this.dialogueTriggered.intro) this.playIntroDialogue();
        });
      });
    }

    if (btnHelp) {
      btnHelp.addEventListener('click', (e) => {
        e.stopPropagation();
        const headerHelp = document.getElementById('headerBtnHelp');
        if (headerHelp) headerHelp.click();
      });
    }

    if (btnSelect && selectOv && selectGrid) {
      const devToggle = document.getElementById('stageSelectDevToggle');
      const renderStageSelect = () => {
        let cleared = 0;
        let devMode = false;
        try {
          cleared = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0;
          devMode = localStorage.getItem('flashHeadDevMode') === '1';
        } catch (err) {}
        if (devToggle) {
          devToggle.textContent = devMode ? '🔧 開発者モード: ON (全解放)' : '🔧 開発者モード: OFF';
          devToggle.style.background = devMode ? '#b45309' : '#334155';
          devToggle.style.borderColor = devMode ? '#facc15' : '#94a3b8';
        }
        selectGrid.innerHTML = '';
        for (let i = 1; i <= 10; i++) {
          const unlocked = devMode || i === 1 || cleared >= i - 1;
          const b = document.createElement('button');
          b.className = 'stage-select-btn' + (unlocked ? '' : ' locked');
          b.textContent = unlocked ? `STAGE ${i}` : `🔒 STAGE ${i}`;
          b.disabled = !unlocked;
          if (unlocked) {
            b.addEventListener('click', () => {
              if (i === 1) {
                selectOv.classList.remove('active');
                if (btnStart) btnStart.click();
              } else {
                window.location.href = `../stage_${i}/index.html`;
              }
            });
          }
          selectGrid.appendChild(b);
        }
      };

      if (devToggle) {
        devToggle.addEventListener('click', (e) => {
          e.stopPropagation();
          this.audio.init();
          this.audio.playDialogueNextSE();
          const cur = (() => { try { return localStorage.getItem('flashHeadDevMode') === '1'; } catch (err) { return false; } })();
          try { localStorage.setItem('flashHeadDevMode', cur ? '0' : '1'); } catch (err) {}
          renderStageSelect();
        });
      }

      btnSelect.addEventListener('click', (e) => {
        e.stopPropagation();
        this.audio.init();
        this.audio.playDialogueNextSE();
        renderStageSelect();
        selectOv.classList.add('active');
      });
    }

    if (selectClose && selectOv) {
      selectClose.addEventListener('click', (e) => {
        e.stopPropagation();
        selectOv.classList.remove('active');
      });
    }
  }

  loadImage(src) {
    const img = new Image();
    img.src = src;
    return img;
  }

  setupInputs() {
    const triggerAudio = () => this.audio.init();
    window.addEventListener('pointerdown', triggerAudio, { once: true });

    window.addEventListener('keydown', (e) => {
      this.audio.init();

      // If radial stripes are active, lock all keys except Space (when rotating)
      if (this.radialStripes.active) {
        if (this.radialStripes.state === 'rotating' && e.code === 'Space') {
          e.preventDefault();
          this.triggerRadialStripesShrink();
        }
        return;
      }

      // Close zoomed report overlay on E or Escape
      const rzOv = document.getElementById('reportZoomOverlay');
      if (rzOv && rzOv.classList.contains('active')) {
        if (e.key.toLowerCase() === 'e' || e.code === 'Escape') {
          e.preventDefault();
          rzOv.classList.remove('active');
          rzOv.style.display = 'none';
        }
        return;
      }

      // Close minigame on ESC
      if (e.code === 'Escape' && this.minigameActive) {
        e.preventDefault();
        this.closeMinigame();
        return;
      }

      // Handle HELP modal keyboard navigation when open
      const helpOverlay = document.getElementById('helpModalOverlay');
      if (helpOverlay && helpOverlay.classList.contains('active')) {
        if (e.code === 'Escape') {
          e.preventDefault();
          helpOverlay.classList.remove('active');
        } else if (e.code === 'ArrowRight') {
          e.preventDefault();
          if (this.changeHelpPage) this.changeHelpPage(1);
        } else if (e.code === 'ArrowLeft') {
          e.preventDefault();
          if (this.changeHelpPage) this.changeHelpPage(-1);
        }
        return;
      }

      // Advance dialogue on Space or Enter
      if (this.dialogue.active && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        this.advanceDialogue();
        return;
      }

      // Stage 1: Hold F to charge FLASH!
      if (!this.dialogue.active && !this.minigameActive && !this.isStageClear && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (!e.repeat && !this.flashCharge.holding && !this.flashCharge.keyLocked) {
          this.startFlashCharge();
        }
        return;
      }

      // Trigger inspect on Space or Enter or E key if an inspect target is active
      if (!this.dialogue.active && !this.minigameActive && this.activeInspectTarget && (e.code === 'Space' || e.code === 'Enter' || e.key.toLowerCase() === 'e')) {
        e.preventDefault();
        this.triggerInspect();
        return;
      }
      const k = e.key.toLowerCase();
      if (k === 'w' || k === 'd' || k === 'arrowright') this.keys.w = true;
      if (k === 'a' || k === 'arrowleft') this.keys.a = true;
    });

    window.addEventListener('keyup', (e) => {
      const k = e.key.toLowerCase();
      if (k === 'f') this.stopFlashCharge();
      if (k === 'w' || k === 'd' || k === 'arrowright') this.keys.w = false;
      if (k === 'a' || k === 'arrowleft') this.keys.a = false;
    });
  }

  setupFlashChargeUI() {
    const btn = document.getElementById('flashChargeBtn');
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this.startFlashCharge(); });
    window.addEventListener('pointerup', () => this.stopFlashCharge());
    window.addEventListener('pointercancel', () => this.stopFlashCharge());
  }

  startFlashCharge() {
    if (this.dialogue.active || this.minigameActive || this.isStageClear || this.radialStripes.active) return;
    if (this.flashCharge.keyLocked || this.flashCharge.holding) return;
    if (this.flashAmmo.current <= 0) {
      this.flashAmmo.emptyWarnTimer = 1.6;
      this.audio.playDialogueNextSE();
      return;
    }
    this.audio.init();
    this.flashCharge.holding = true;
    try { this.flashChargeAudio.currentTime = 0; this.flashChargeAudio.play().catch(() => {}); } catch (e) {}
    const btn = document.getElementById('flashChargeBtn');
    if (btn) btn.classList.add('charging');
  }

  stopFlashCharge() {
    this.flashCharge.keyLocked = false;
    if (!this.flashCharge.holding) return;
    this.flashCharge.holding = false;
    try { this.flashChargeAudio.pause(); this.flashChargeAudio.currentTime = 0; } catch (e) {}
    const btn = document.getElementById('flashChargeBtn');
    if (btn) btn.classList.remove('charging');
    if (this.flashCharge.value >= 0.45) {
      this.releaseStage1Flash(false);
    } else {
      this.flashCharge.value = 0;
      const fill = document.getElementById('flashChargeFill');
      if (fill) fill.style.width = '0%';
    }
  }

  releaseStage1Flash(fromHold = false) {
    this.flashCharge.holding = false;
    this.flashCharge.keyLocked = fromHold;
    this.flashCharge.value = 0;
    this.flashCharge.whiteAlpha = 0.78;
    this.honeTimer = 0.65;
    // Consume 1 FLASH ammo & flip A/B Toggle Walls!
    this.flashAmmo.current = Math.max(0, this.flashAmmo.current - 1);
    this.toggleState = 1 - this.toggleState;
    try { this.flashChargeAudio.pause(); this.flashChargeAudio.currentTime = 0; } catch (e) {}
    const btn = document.getElementById('flashChargeBtn');
    if (btn) btn.classList.remove('charging');
    const fill = document.getElementById('flashChargeFill');
    if (fill) fill.style.width = '0%';
    try { this.flashShutterAudio.currentTime = 0; this.flashShutterAudio.play().catch(() => {}); } catch (e) {}

    // Restore power when firing FLASH! near the power area / switch box
    const btnCenter = this.button.x + this.button.width / 2;
    if (!this.button.isPressed && Math.abs(this.player.x - btnCenter) <= 420) {
      this.triggerStage1PowerFlash();
    } else {
      this.comicFlash.active = true;
      this.comicFlash.timer = 0;
      this.comicFlash.scale = 0;
      this.comicFlash.alpha = 1;
      this.comicFlash.shake = 10;
      this.particles.addSpark(this.player.bulbWorldX, this.player.bulbWorldY, '#ffffff', 18);
    }
  }

  setupUI() {
    const btnSound = document.getElementById('btnSound');
    if (btnSound) {
      btnSound.addEventListener('click', () => {
        this.audio.init();
        this.audio.enabled = !this.audio.enabled;
        if (this.audio.enabled) {
          this.audio.startBgm();
          btnSound.textContent = '🔊 サウンド: ON';
        } else {
          this.audio.stopBgm();
          btnSound.textContent = '🔇 サウンド: OFF';
        }
      });
    }

    const bgmVol = document.getElementById('bgmVol');
    if (bgmVol) {
      bgmVol.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value) / 100;
        if (this.audio.bgm) {
          this.audio.bgm.volume = val;
        }
      });
    }

    const btnRestart = document.getElementById('btnRestart');
    if (btnRestart) {
      btnRestart.addEventListener('click', () => this.resetStage());
    }

    const btnClearRestart = document.getElementById('btnClearRestart');
    if (btnClearRestart) {
      btnClearRestart.addEventListener('click', () => this.resetStage());
    }

    // Setup Stage Clear Modal (game_clear.png) Button Handlers
    const clearBtnReset = document.getElementById('clearBtnReset');
    if (clearBtnReset) {
      clearBtnReset.addEventListener('click', () => this.resetStage());
    }

    const clearBtnNext = document.getElementById('clearBtnNext');
    if (clearBtnNext) {
      clearBtnNext.addEventListener('click', () => this.goToStage2());
    }

    // Setup dialogue click advance
    const dialogueBox = document.getElementById('dialogueBox');
    if (dialogueBox) {
      dialogueBox.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.radialStripes.active && this.radialStripes.state === 'rotating') {
          this.triggerRadialStripesShrink();
          return;
        }
        this.advanceDialogue();
      });
    }

    const dialogueContainer = document.getElementById('dialogueContainer');
    if (dialogueContainer) {
      dialogueContainer.addEventListener('click', () => {
        if (this.radialStripes.active && this.radialStripes.state === 'rotating') {
          this.triggerRadialStripesShrink();
          return;
        }
        this.advanceDialogue();
      });
    }

    // Global canvas click to shrink radial stripes if tapped anywhere on canvas
    if (this.canvas) {
      this.canvas.addEventListener('click', () => {
        if (this.radialStripes.active && this.radialStripes.state === 'rotating') {
          this.triggerRadialStripesShrink();
        }
      });
    }

    // Setup Modal Menu Event Handlers
    this.setupMenuModal();
    this.setupHelpModal();
    this.setupItemModal();
    this.setupMinigameModal();

    // Helper to test if pointer is over active inspect icon or "しらべる" bubble
    const isOverInspectTarget = (clientX, clientY) => {
      if (!this.activeInspectTarget || this.dialogue.active || this.comicFlash.active || this.isStageClear || this.minigameActive) {
        return false;
      }
      const rect = this.canvas.getBoundingClientRect();
      const cx = (clientX - rect.left) * (this.width / rect.width);
      const cy = (clientY - rect.top) * (this.height / rect.height);
      const tx = this.activeInspectTarget.x - this.cameraX;
      const ty = this.activeInspectTarget.y;
      const distIcon = Math.hypot(cx - tx, cy - ty);
      const distPrompt = Math.hypot(cx - tx, cy - (ty - 76));
      const dx = Math.abs(cx - tx);
      return distIcon < 140 || distPrompt < 110 || (dx < 150 && cy >= (ty - 140) && cy <= (this.floorY + 40));
    };

    // Global click / pointerdown to trigger inspect at the top priority
    const handleGlobalInspectClick = (e) => {
      // Don't intercept UI menu/help/item/clear/minigame modal clicks
      if (e.target && e.target.closest && e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay, #minigameModalOverlay')) {
        return;
      }
      if (isOverInspectTarget(e.clientX, e.clientY)) {
        e.stopPropagation();
        this.triggerInspect();
      }
    };
    window.addEventListener('click', handleGlobalInspectClick, true); // Use capture phase so it handles before anything else
    window.addEventListener('pointerdown', handleGlobalInspectClick, true);
    if (this.canvas) {
      this.canvas.addEventListener('pointermove', (e) => {
        this.canvas.style.cursor = isOverInspectTarget(e.clientX, e.clientY) ? 'pointer' : 'default';
      });
    }

    // Show Stage 1 Title Card first, then start tutorial dialogue
    this.showStageTitleCard(() => {
      this.playIntroDialogue();
    });
  }

  setupMenuModal() {
    const headerBtnMenu = document.getElementById('headerBtnMenu');
    const menuModalOverlay = document.getElementById('menuModalOverlay');
    const menuModalCard = document.getElementById('menuModalCard');
    const menuBtnBack = document.getElementById('menuBtnBack');
    const menuBtnReset = document.getElementById('menuBtnReset');
    const menuBtnFsOn = document.getElementById('menuBtnFsOn');
    const menuBtnFsOff = document.getElementById('menuBtnFsOff');
    const menuSliderBgm = document.getElementById('menuSliderBgm');
    const menuLabelBgm = document.getElementById('menuLabelBgm');
    const menuSliderSe = document.getElementById('menuSliderSe');
    const menuLabelSe = document.getElementById('menuLabelSe');
    const menuSliderBrightness = document.getElementById('menuSliderBrightness');
    const menuLabelBrightness = document.getElementById('menuLabelBrightness');
    const gameWrapper = document.getElementById('game-wrapper');

    const openMenu = () => {
      this.audio.init();
      if (menuModalOverlay) menuModalOverlay.classList.add('active');
    };

    const closeMenu = () => {
      if (menuModalOverlay) menuModalOverlay.classList.remove('active');
    };

    // Open when clicking MENU hotspot on header
    if (headerBtnMenu) {
      headerBtnMenu.addEventListener('click', openMenu);
    }

    // Close when clicking "戻る" button
    if (menuBtnBack) {
      menuBtnBack.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMenu();
      });
    }

    // Close when clicking outside the card (the background overlay)
    if (menuModalOverlay) {
      menuModalOverlay.addEventListener('click', (e) => {
        if (e.target === menuModalOverlay) {
          closeMenu();
        }
      });
    }

    // Prevent clicks inside card from closing
    if (menuModalCard) {
      menuModalCard.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }

    // RESET Button: Restart stage and close menu
    if (menuBtnReset) {
      menuBtnReset.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMenu();
        this.resetStage();
      });
    }

    // BGM Slider
    if (menuSliderBgm && menuLabelBgm) {
      menuSliderBgm.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        menuLabelBgm.textContent = val + '%';
        this.audio.setBgmVolume(val / 100);
      });
    }

    // SE Slider
    if (menuSliderSe && menuLabelSe) {
      menuSliderSe.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        menuLabelSe.textContent = val + '%';
        this.audio.setSeVolume(val / 100);
      });
    }

    // BRIGHTNESS Slider (adjusts gameWrapper canvas brightness filter)
    if (menuSliderBrightness && menuLabelBrightness) {
      menuSliderBrightness.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        menuLabelBrightness.textContent = val + '%';
        const canvas = document.getElementById('gameCanvas');
        if (canvas) {
          canvas.style.filter = `brightness(${val / 100})`;
        }
      });
    }

    // FULLSCREEN ON / OFF Handlers
    const updateFsButtons = () => {
      const isFs = !!document.fullscreenElement;
      if (menuBtnFsOn) menuBtnFsOn.classList.toggle('active', isFs);
      if (menuBtnFsOff) menuBtnFsOff.classList.toggle('active', !isFs);
    };

    if (menuBtnFsOn) {
      menuBtnFsOn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!document.fullscreenElement && gameWrapper) {
          gameWrapper.requestFullscreen().catch(() => {});
        }
      });
    }

    if (menuBtnFsOff) {
      menuBtnFsOff.addEventListener('click', (e) => {
        e.stopPropagation();
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      });
    }

    document.addEventListener('fullscreenchange', updateFsButtons);
    updateFsButtons();
  }

  setupHelpModal() {
    const headerBtnHelp = document.getElementById('headerBtnHelp');
    const helpOverlay = document.getElementById('helpModalOverlay');
    const helpCard = document.getElementById('helpModalCard');
    const helpImg = document.getElementById('helpModalImg');
    const helpBtnPrev = document.getElementById('helpBtnPrev');
    const helpBtnNext = document.getElementById('helpBtnNext');
    const helpBtnClose = document.getElementById('helpBtnClose');
    const helpIndicator = document.getElementById('helpPageIndicator');

    const pages = ['stage_1/help1.png', 'stage_1/help2.png', 'stage_1/help3.png'];
    let currentPage = 0;

    const renderPage = () => {
      if (helpImg) helpImg.src = pages[currentPage];
      if (helpIndicator) helpIndicator.textContent = `${currentPage + 1} / ${pages.length}`;
    };

    this.changeHelpPage = (delta) => {
      currentPage = (currentPage + delta + pages.length) % pages.length;
      renderPage();
      this.audio.playDialogueNextSE();
    };

    const openHelp = () => {
      this.audio.init();
      this.audio.playDialogueNextSE();
      currentPage = 0;
      renderPage();
      if (helpOverlay) helpOverlay.classList.add('active');
    };

    const closeHelp = () => {
      if (helpOverlay) helpOverlay.classList.remove('active');
    };

    if (headerBtnHelp) {
      headerBtnHelp.addEventListener('click', (e) => {
        e.stopPropagation();
        openHelp();
      });
    }
    if (helpBtnPrev) {
      helpBtnPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        this.changeHelpPage(-1);
      });
    }
    if (helpBtnNext) {
      helpBtnNext.addEventListener('click', (e) => {
        e.stopPropagation();
        this.changeHelpPage(1);
      });
    }
    if (helpBtnClose) {
      helpBtnClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeHelp();
      });
    }
    if (helpOverlay) {
      helpOverlay.addEventListener('click', (e) => {
        if (e.target === helpOverlay) closeHelp();
      });
    }
    if (helpCard) {
      helpCard.addEventListener('click', (e) => e.stopPropagation());
    }
  }

  setupItemModal() {
    const headerBtnItem = document.getElementById('headerBtnItem');
    const itemModalOverlay = document.getElementById('itemModalOverlay');
    const itemModalCard = document.getElementById('itemModalCard');
    const itemBtnBack = document.getElementById('itemBtnBack');
    const itemCardHokokusho = document.getElementById('itemCardHokokusho');

    const openItemModal = () => {
      this.audio.init();
      // Update item visibility
      if (itemCardHokokusho) {
        if (this.hokokushoItem && this.hokokushoItem.collected) {
          itemCardHokokusho.classList.remove('locked');
        } else {
          itemCardHokokusho.classList.add('locked');
        }
      }
      if (itemModalOverlay) itemModalOverlay.classList.add('active');
    };

    const closeItemModal = () => {
      if (itemModalOverlay) itemModalOverlay.classList.remove('active');
    };

    if (headerBtnItem) {
      headerBtnItem.addEventListener('click', openItemModal);
    }

    if (itemBtnBack) {
      itemBtnBack.addEventListener('click', (e) => {
        e.stopPropagation();
        closeItemModal();
      });
    }

    if (itemModalOverlay) {
      itemModalOverlay.addEventListener('click', (e) => {
        if (e.target === itemModalOverlay) {
          closeItemModal();
        }
      });
    }

    if (itemModalCard) {
      itemModalCard.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }

    // Detail modal / click on item (ready for future details)
    if (itemCardHokokusho) {
      itemCardHokokusho.addEventListener('click', (e) => {
        e.stopPropagation();
        if (itemModalOverlay) itemModalOverlay.classList.remove('active');
        this.openReportZoom(
          '報告書①',
          'いきなりブレーカーが落ち、研究所は大パニックです。\n助けて、だれか、このままじゃ……'
        );
      });
    }

    // Initialize Battery UI
    this.updateBatteryUI();
  }

  // =========================================================================
  // Among Us Style Mini-Game Task System
  // =========================================================================
  setupMinigameModal() {
    const minigameBtnClose = document.getElementById('minigameBtnClose');
    const minigameModalOverlay = document.getElementById('minigameModalOverlay');
    const minigameModalCard = document.getElementById('minigameModalCard');

    if (minigameBtnClose) {
      minigameBtnClose.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeMinigame();
      });
    }

    if (minigameModalOverlay) {
      minigameModalOverlay.addEventListener('click', (e) => {
        if (e.target === minigameModalOverlay) {
          this.closeMinigame();
        }
      });
    }

    if (minigameModalCard) {
      minigameModalCard.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
  }

  openMinigame(target) {
    this.audio.init();
    this.audio.playStep();
    this.minigameActive = true;
    this.currentMinigame = {
      target,
      completed: false,
      progress: 0
    };

    const overlay = document.getElementById('minigameModalOverlay');
    const modalCard = document.getElementById('minigameModalCard');
    const targetBadge = document.getElementById('minigameTargetBadge');
    const taskTitle = document.getElementById('minigameTaskTitle');
    const taskDesc = document.getElementById('minigameTaskDesc');
    const progressBar = document.getElementById('minigameProgressBar');
    const progressText = document.getElementById('minigameProgressText');
    const body = document.getElementById('minigameBody');
    const completeBanner = document.getElementById('minigameCompleteBanner');

    const isCustomPanel = target.taskType === 'signal' || target.taskType === 'bubble' || target.taskType === 'distill' || target.taskType === 'charge';
    if (modalCard) {
      modalCard.classList.toggle('is-custom-panel', isCustomPanel);
    }

    if (targetBadge) targetBadge.textContent = `TARGET: ${target.name}`;
    if (taskTitle) taskTitle.textContent = target.taskTitle || 'SYSTEM TASK';
    if (taskDesc) taskDesc.textContent = target.taskDesc || '';
    if (progressBar) progressBar.style.width = '0%';
    if (progressText) progressText.textContent = '0%';
    if (completeBanner) completeBanner.classList.remove('active');

    if (overlay) overlay.classList.add('active');

    // Clean up any previous custom minigame listeners / loops
    if (this.minigameCleanup) {
      this.minigameCleanup();
      this.minigameCleanup = null;
    }

    // Launch appropriate minigame engine
    if (body) {
      body.innerHTML = '';
      switch (target.taskType) {
        case 'pressure':
          this.initPressureGame(body, target);
          break;
        case 'filter':
          this.initFilterGame(body, target);
          break;
        case 'circuit':
          this.initCircuitGame(body, target);
          break;
        case 'signal':
          this.initSignalGame(body, target);
          break;
        case 'bubble':
          this.initBubbleGame(body, target);
          break;
        case 'distill':
          this.initDistillGame(body, target);
          break;
        case 'charge':
          this.initChargeGame(body, target);
          break;
        case 'sequence':
          this.initSequenceGame(body, target);
          break;
        default:
          this.initPressureGame(body, target);
          break;
      }
    }
  }

  closeMinigame() {
    this.minigameActive = false;
    const overlay = document.getElementById('minigameModalOverlay');
    if (overlay) overlay.classList.remove('active');
    if (this.minigameInterval) {
      clearInterval(this.minigameInterval);
      this.minigameInterval = null;
    }
    if (this.minigameCleanup) {
      this.minigameCleanup();
      this.minigameCleanup = null;
    }
  }

  onMinigameComplete() {
    if (!this.currentMinigame || this.currentMinigame.completed) return;
    this.currentMinigame.completed = true;
    const target = this.currentMinigame.target;
    target.completed = true;

    // Play fanfare / task complete sound
    this.audio.playClearFanfare();

    const completeBanner = document.getElementById('minigameCompleteBanner');
    const customClearOverlay = document.getElementById('signalClearOverlay');
    const progressBar = document.getElementById('minigameProgressBar');
    const progressText = document.getElementById('minigameProgressText');
    if (progressBar) progressBar.style.width = '100%';
    if (progressText) progressText.textContent = '100%';

    if ((target.taskType === 'signal' || target.taskType === 'bubble' || target.taskType === 'distill' || target.taskType === 'charge') && customClearOverlay) {
      customClearOverlay.classList.add('active');
    } else if (completeBanner) {
      completeBanner.classList.add('active');
    }

    // After 1.2s of triumphant banner, close modal and award Report Fragment (no forced long dialogue!)
    setTimeout(() => {
      this.closeMinigame();
      this.collectReportFragment();
      if (target.id === 'black_machine') {
        this.startDialogue([
          {
            speaker: 'フラッシュ',
            text: 'うわっ！？ <ruby>頭<rt>あたま</rt></ruby>の<ruby>中<rt>なか</rt></ruby>にエネルギーが<ruby>溜<rt>た</rt></ruby>まるぞ……！ Fキー<ruby>長押<rt>ながお</rt></ruby>しで【FLASH!】が<ruby>撃<rt>う</rt></ruby>てそうだ！',
            en: 'Whoa?! Energy is building in my head...! Hold F to unleash [FLASH!]!',
            tachie: 'tachie/niyari.png'
          }
        ]);
      }
    }, 1200);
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

  collectReportFragment() {
    if (this.reportFragments.count >= this.reportFragments.total) return;
    this.reportFragments.count++;
    if (this.reportFragments.count >= this.reportFragments.total) {
      this.hokokusho.collected = true;
      this.reportFragments.toastText = '📄 報告書①が完成！（4 / 4）';
      this.openReportZoom(
        '報告書①',
        'いきなりブレーカーが落ち、研究所は大パニックです。\n助けて、だれか、このままじゃ……'
      );
    } else {
      this.reportFragments.toastText = `📄 報告書のカケラを入手！（${this.reportFragments.count} / ${this.reportFragments.total}）`;
    }
    this.reportFragments.toastTimer = 3.2;
  }

  // -------------------------------------------------------------------------
  // POWER CHARGE (長押しチャージミニゲーム - mini_game4.png + charge1/charge2)
  // -------------------------------------------------------------------------
  initChargeGame(container, target) {
    container.innerHTML = `
      <div class="signal-game-stage charge-game-stage">
        <img src="stage_1/mini_game4.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="chargeCloseBtn" class="signal-close-btn" title="閉じる (ESC)">✕</button>
        <div id="chargePercent" class="charge-percent">0%</div>
        <div id="chargePieGauge" class="charge-pie-gauge" role="button" aria-label="チャージゲージ"></div>
        <div id="chargeActionBtn" class="charge-action-btn" role="button" aria-label="CHARGE">
          <img src="stage_1/charge1.png" alt="CHARGE" class="charge-btn-img is-up" draggable="false">
          <img src="stage_1/charge2.png" alt="CHARGE" class="charge-btn-img is-down" draggable="false">
        </div>
        <img src="stage_1/mouse.png" alt="マウス操作" class="minigame-mouse-guide is-top-right" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay">
          <img src="stage_1/mini_game_clear.png" alt="CLEAR" class="signal-clear-img" draggable="false">
        </div>
      </div>
    `;

    const closeBtn = container.querySelector('#chargeCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeMinigame();
      });
    }

    const pieGauge = container.querySelector('#chargePieGauge');
    const chargeBtn = container.querySelector('#chargeActionBtn');
    const percentEl = container.querySelector('#chargePercent');

    let progress = 0; // 0 to 100
    let isCharging = false;
    let lastSoundTime = 0;
    let rafId = null;
    let lastTs = performance.now();

    const updateVisuals = () => {
      const clamped = Math.max(0, Math.min(100, progress));
      const deg = (clamped / 100) * 360;
      pieGauge.style.background = `conic-gradient(#e2c340 0deg ${deg}deg, #f4f3f9 ${deg}deg 360deg)`;
      percentEl.textContent = `${Math.round(clamped)}%`;
    };

    const startCharge = (e) => {
      if (!this.currentMinigame || this.currentMinigame.completed) return;
      if (e) {
        e.stopPropagation();
        e.preventDefault();
      }
      if (!isCharging) {
        isCharging = true;
        chargeBtn.classList.add('pressed');
        pieGauge.classList.add('charging');
        // Small immediate press boost so single tap also feels responsive
        progress = Math.min(100, progress + 4);
        updateVisuals();
        this.audio.playChargeTickSE(progress / 100);
        lastSoundTime = performance.now();
      }
    };

    const stopCharge = () => {
      isCharging = false;
      chargeBtn.classList.remove('pressed');
      pieGauge.classList.remove('charging');
    };

    chargeBtn.addEventListener('pointerdown', startCharge);
    pieGauge.addEventListener('pointerdown', startCharge);

    const onKeyDown = (e) => {
      if (!this.minigameActive || !this.currentMinigame || this.currentMinigame.completed) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        startCharge();
      }
    };

    const onKeyUp = (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        stopCharge();
      }
    };

    window.addEventListener('pointerup', stopCharge);
    window.addEventListener('pointercancel', stopCharge);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    updateVisuals();

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (isCharging && this.currentMinigame && !this.currentMinigame.completed) {
        progress = Math.min(100, progress + dt * 44); // ~2.2s continuous hold to reach 100%
        updateVisuals();

        if (now - lastSoundTime >= 115) {
          this.audio.playChargeTickSE(progress / 100);
          lastSoundTime = now;
        }

        if (progress >= 100) {
          stopCharge();
          this.onMinigameComplete();
        }
      }

      if (this.minigameActive) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);

    this.minigameCleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointerup', stopCharge);
      window.removeEventListener('pointercancel', stopCharge);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }

  // -------------------------------------------------------------------------
  // DISTILLATION WHEEL (蒸留ハンドル回転ミニゲーム - mini_game3.png + mawasu.png)
  // -------------------------------------------------------------------------
  initDistillGame(container, target) {
    container.innerHTML = `
      <div class="signal-game-stage distill-game-stage">
        <img src="stage_1/mini_game3.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="distillCloseBtn" class="signal-close-btn" title="閉じる (ESC)">✕</button>
        <div id="distillPercent" class="distill-percent">0%</div>
        <div class="distill-bar-track">
          <div id="distillBarFill" class="distill-bar-fill"></div>
        </div>
        <img src="stage_1/mawasu.png" alt="ハンドル" id="distillWheel" class="distill-wheel" draggable="false">
        <img src="stage_1/game3_UI.png" alt="操作ガイド" class="distill-ui-guide" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay">
          <img src="stage_1/mini_game_clear.png" alt="CLEAR" class="signal-clear-img" draggable="false">
        </div>
      </div>
    `;

    const closeBtn = container.querySelector('#distillCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeMinigame();
      });
    }

    const wheel = container.querySelector('#distillWheel');
    const percentEl = container.querySelector('#distillPercent');
    const barFill = container.querySelector('#distillBarFill');

    const TARGET_ROTATION_DEG = 1080; // 3 full turns in either direction reaches 100%
    let wheelAngle = 0;
    let totalTurned = 0;
    let soundAccum = 0;

    let isDragging = false;
    let prevPointerAngle = 0;
    let keyDir = 0; // +1 clockwise, -1 counter-clockwise
    let rafId = null;
    let lastTs = performance.now();

    const applyRotation = (deltaDeg) => {
      if (!this.currentMinigame || this.currentMinigame.completed) return;
      if (Math.abs(deltaDeg) < 0.001) return;

      wheelAngle += deltaDeg;
      totalTurned = Math.min(TARGET_ROTATION_DEG, totalTurned + Math.abs(deltaDeg));

      const ratio = totalTurned / TARGET_ROTATION_DEG;
      const pct = Math.min(100, Math.round(ratio * 100));

      wheel.style.transform = `translate(-50%, -50%) rotate(${wheelAngle}deg)`;
      barFill.style.width = `${ratio * 100}%`;
      percentEl.textContent = `${pct}%`;

      soundAccum += Math.abs(deltaDeg);
      if (soundAccum >= 48) {
        soundAccum = 0;
        this.audio.playCrankSE(ratio);
      }

      if (totalTurned >= TARGET_ROTATION_DEG) {
        isDragging = false;
        keyDir = 0;
        wheel.classList.remove('dragging');
        this.onMinigameComplete();
      }
    };

    const getAngleFromWheelCenter = (clientX, clientY) => {
      const rect = wheel.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return Math.atan2(clientY - cy, clientX - cx) * (180 / Math.PI);
    };

    const onPointerDown = (e) => {
      if (!this.currentMinigame || this.currentMinigame.completed) return;
      e.stopPropagation();
      e.preventDefault();
      isDragging = true;
      wheel.classList.add('dragging');
      prevPointerAngle = getAngleFromWheelCenter(e.clientX, e.clientY);
    };

    const onPointerMove = (e) => {
      if (!isDragging || !this.currentMinigame || this.currentMinigame.completed) return;
      const curAngle = getAngleFromWheelCenter(e.clientX, e.clientY);
      let delta = curAngle - prevPointerAngle;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      prevPointerAngle = curAngle;
      // Ignore tiny jitter or unrealistic teleport jumps
      if (Math.abs(delta) < 90) {
        applyRotation(delta);
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      wheel.classList.remove('dragging');
    };

    const onWheel = (e) => {
      if (!this.minigameActive || !this.currentMinigame || this.currentMinigame.completed) return;
      e.preventDefault();
      const dir = e.deltaY >= 0 ? 1 : -1;
      applyRotation(dir * 32);
    };

    const onKeyDown = (e) => {
      if (!this.minigameActive || !this.currentMinigame || this.currentMinigame.completed) return;
      const k = e.key.toLowerCase();
      if (e.code === 'ArrowRight' || e.code === 'ArrowDown' || k === 'd' || k === 's') {
        e.preventDefault();
        keyDir = 1;
      } else if (e.code === 'ArrowLeft' || e.code === 'ArrowUp' || k === 'a' || k === 'w') {
        e.preventDefault();
        keyDir = -1;
      }
    };

    const onKeyUp = (e) => {
      const k = e.key.toLowerCase();
      if (
        e.code === 'ArrowRight' || e.code === 'ArrowDown' || k === 'd' || k === 's' ||
        e.code === 'ArrowLeft' || e.code === 'ArrowUp' || k === 'a' || k === 'w'
      ) {
        keyDir = 0;
      }
    };

    wheel.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (keyDir !== 0 && this.currentMinigame && !this.currentMinigame.completed) {
        applyRotation(keyDir * dt * 340); // ~3.2s of holding arrow key to reach 100%
      }

      if (this.minigameActive) {
        rafId = requestAnimationFrame(animate);
      }
    };
    rafId = requestAnimationFrame(animate);

    this.minigameCleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      container.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }

  // -------------------------------------------------------------------------
  // BUBBLE SHIFT (泡の上下移動ミニゲーム - mini_game2.png / 黄色い謎の液体)
  // -------------------------------------------------------------------------
  initBubbleGame(container, target) {
    container.innerHTML = `
      <div class="signal-game-stage bubble-game-stage">
        <img src="stage_1/mini_game2.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="bubbleCloseBtn" class="signal-close-btn" title="閉じる (ESC)">✕</button>
        <div id="bubbleTankArea" class="bubble-tank-area"></div>
        <div id="bubbleBtnUp" class="bubble-arrow-btn bubble-arrow-up" role="button" aria-label="泡を上に移動"></div>
        <div id="bubbleBtnDown" class="bubble-arrow-btn bubble-arrow-down" role="button" aria-label="泡を下に移動"></div>
        <img src="stage_1/mouse.png" alt="マウス操作" class="minigame-mouse-guide is-top-right" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay">
          <img src="stage_1/mini_game_clear.png" alt="CLEAR" class="signal-clear-img" draggable="false">
        </div>
      </div>
    `;

    const closeBtn = container.querySelector('#bubbleCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeMinigame();
      });
    }

    const tankArea = container.querySelector('#bubbleTankArea');
    const btnUp = container.querySelector('#bubbleBtnUp');
    const btnDown = container.querySelector('#bubbleBtnDown');

    // Randomly start bubbles at 'bottom' (move UP to clear) or 'top' (move DOWN to clear)
    const startSide = Math.random() < 0.5 ? 'bottom' : 'top';
    // normalized position yPos: 0.0 = top, 1.0 = bottom
    let targetPos = startSide === 'bottom' ? 1.0 : 0.0;
    const goalPos = startSide === 'bottom' ? 0.0 : 1.0;

    // Bubble templates modeled after the user's screenshot (varied large/medium/small white circles)
    const bubbleSpecs = [
      { size: 28, x: 22, offset: 0.02, speed: 0.095, swayAmp: 1.6, swayFreq: 2.2 },
      { size: 15, x: 16, offset: -0.14, speed: 0.135, swayAmp: 2.2, swayFreq: 3.1 },
      { size: 17, x: 52, offset: 0.06, speed: 0.120, swayAmp: 1.9, swayFreq: 2.6 },
      { size: 11, x: 55, offset: -0.22, speed: 0.155, swayAmp: 2.5, swayFreq: 3.5 },
      { size: 20, x: 78, offset: -0.02, speed: 0.105, swayAmp: 1.7, swayFreq: 2.4 },
      { size: 13, x: 67, offset: -0.09, speed: 0.140, swayAmp: 2.1, swayFreq: 2.9 },
      { size: 9,  x: 37, offset: -0.11, speed: 0.165, swayAmp: 2.4, swayFreq: 3.8 }
    ];

    // Helper: compute vertical % inside yellow tank (respecting bubble radius)
    const getBubbleTopPct = (b, pos) => {
      // Tank aspect ratio is roughly 40%*2407 : 68%*1855 = 963 : 1261 (width/height = 0.763)
      const radiusPctH = (b.size * 0.5) * 0.763;
      const topCluster = Math.max(radiusPctH + 3, 18 + b.offset * 65);
      const bottomCluster = Math.min(100 - radiusPctH - 3, 82 + b.offset * 65);
      return topCluster + (bottomCluster - topCluster) * pos;
    };

    const bubbles = bubbleSpecs.map((spec) => {
      // Add subtle random jitter so every play feels fresh while keeping great silhouette
      const size = Math.max(8, Math.min(30, spec.size + (Math.random() - 0.5) * 3));
      const x = Math.max(size * 0.58, Math.min(100 - size * 0.58, spec.x + (Math.random() - 0.5) * 10));
      const phase = Math.random() * Math.PI * 2;

      const el = document.createElement('div');
      el.className = 'bubble-orb';
      el.style.width = `${size}%`;
      el.style.left = `${x}%`;

      const b = {
        el,
        size,
        baseX: x,
        offset: spec.offset,
        speed: spec.speed,
        swayAmp: spec.swayAmp,
        swayFreq: spec.swayFreq,
        phase,
        currentPos: targetPos
      };
      el.style.top = `${getBubbleTopPct(b, targetPos)}%`;
      tankArea.appendChild(el);
      return b;
    });

    let holdDir = 0; // -1 = up, +1 = down, 0 = none
    let lastSoundTime = 0;
    let rafId = null;
    let lastTs = performance.now();

    const triggerBubbleSound = () => {
      const now = performance.now();
      if (now - lastSoundTime >= 110) {
        this.audio.playBubbleSE();
        lastSoundTime = now;
      }
    };

    const nudge = (dir) => {
      if (!this.currentMinigame || this.currentMinigame.completed) return;
      const prev = targetPos;
      targetPos = Math.max(0, Math.min(1, targetPos + dir * 0.24));
      if (Math.abs(targetPos - prev) > 0.001) {
        triggerBubbleSound();
      } else {
        // Gentle bump feedback if already at the edge
        this.audio.playStep();
      }
    };

    const startHold = (dir, btnEl) => {
      if (!this.currentMinigame || this.currentMinigame.completed) return;
      holdDir = dir;
      btnEl.classList.add('pressed');
      nudge(dir);
    };

    const stopHold = () => {
      holdDir = 0;
      btnUp.classList.remove('pressed');
      btnDown.classList.remove('pressed');
    };

    btnUp.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      startHold(-1, btnUp);
    });
    btnDown.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      startHold(1, btnDown);
    });

    const onKeyDown = (e) => {
      if (!this.minigameActive || !this.currentMinigame || this.currentMinigame.completed) return;
      if (e.code === 'ArrowUp' || e.key.toLowerCase() === 'w') {
        e.preventDefault();
        if (holdDir !== -1) startHold(-1, btnUp);
      } else if (e.code === 'ArrowDown' || e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (holdDir !== 1) startHold(1, btnDown);
      }
    };

    const onKeyUp = (e) => {
      if (e.code === 'ArrowUp' || e.key.toLowerCase() === 'w' || e.code === 'ArrowDown' || e.key.toLowerCase() === 's') {
        stopHold();
      }
    };

    window.addEventListener('pointerup', stopHold);
    window.addEventListener('pointercancel', stopHold);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (holdDir !== 0 && this.currentMinigame && !this.currentMinigame.completed) {
        const prev = targetPos;
        targetPos = Math.max(0, Math.min(1, targetPos + holdDir * dt * 0.85));
        if (Math.abs(targetPos - prev) > 0.001) {
          triggerBubbleSound();
        }
      }

      const t = now * 0.001;
      let allAtGoal = true;

      for (const b of bubbles) {
        // Smooth follow with per-bubble buoyancy lag
        const lerpRate = 1 - Math.pow(1 - b.speed, dt * 60);
        b.currentPos += (targetPos - b.currentPos) * lerpRate;

        const movingIntensity = Math.min(1, Math.abs(targetPos - b.currentPos) * 5 + (holdDir !== 0 ? 0.45 : 0));
        const swayX = Math.sin(t * b.swayFreq + b.phase) * b.swayAmp * (0.35 + movingIntensity * 0.9);
        const bobY = Math.cos(t * (b.swayFreq * 0.85) + b.phase) * 0.65;
        const topPct = getBubbleTopPct(b, b.currentPos) + bobY;

        b.el.style.left = `${b.baseX + swayX}%`;
        b.el.style.top = `${topPct}%`;

        if (Math.abs(b.currentPos - goalPos) > 0.055) {
          allAtGoal = false;
        }
      }

      // Check clear when all bubbles reach the opposite side
      if (allAtGoal && Math.abs(targetPos - goalPos) <= 0.02 && this.currentMinigame && !this.currentMinigame.completed) {
        stopHold();
        this.onMinigameComplete();
      }

      if (this.minigameActive) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    this.minigameCleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointerup', stopHold);
      window.removeEventListener('pointercancel', stopHold);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }

  // -------------------------------------------------------------------------
  // SIGNAL ALIGN (信号機並び替えミニゲーム - Stage 1 謎の機械)
  // -------------------------------------------------------------------------
  initSignalGame(container, target) {
    container.innerHTML = `
      <div class="signal-game-stage">
        <img src="stage_1/mini_game1.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="signalCloseBtn" class="signal-close-btn" title="閉じる (ESC)">✕</button>
        <div id="signalOrbsLayer" class="signal-orbs-layer"></div>
        <img src="stage_1/mouse.png" alt="マウス操作" class="minigame-mouse-guide is-bottom-left" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay">
          <img src="stage_1/mini_game_clear.png" alt="CLEAR" class="signal-clear-img" draggable="false">
        </div>
      </div>
    `;

    const closeBtn = container.querySelector('#signalCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeMinigame();
      });
    }

    const orbsLayer = container.querySelector('#signalOrbsLayer');
    const palette = [
      { id: 'yellow', hex: '#e2c340' },
      { id: 'blue',   hex: '#407cc0' },
      { id: 'red',    hex: '#d84550' }
    ];

    // All 6 permutations of [0, 1, 2]
    const perms = [
      [0, 1, 2], [0, 2, 1],
      [1, 0, 2], [1, 2, 0],
      [2, 0, 1], [2, 1, 0]
    ];

    const leftIdx = Math.floor(Math.random() * perms.length);
    const leftPerm = perms[leftIdx];
    const rightCandidates = perms.filter((_, i) => i !== leftIdx);
    const rightPerm = rightCandidates[Math.floor(Math.random() * rightCandidates.length)];

    const targetOrder = leftPerm.map((i) => palette[i]);
    const playableOrder = rightPerm.map((i) => palette[i]);

    // Measured coordinates relative to mini_game1.png (2407 x 1855)
    const LEFT_X = '24.93%';
    const RIGHT_X = '75.03%';
    const SLOT_Y = ['26.95%', '46.25%', '65.55%'];

    // Render left-side target orbs (reference)
    targetOrder.forEach((color, slotIdx) => {
      const orb = document.createElement('div');
      orb.className = 'signal-orb is-target';
      orb.style.left = LEFT_X;
      orb.style.top = SLOT_Y[slotIdx];
      orb.style.backgroundColor = color.hex;
      orbsLayer.appendChild(orb);
    });

    // Render right-side interactive orbs
    let selectedOrb = null;
    let isSwapping = false;
    const playableOrbs = new Array(3);

    const checkClear = () => {
      const isMatched = playableOrder.every((c, i) => c.id === targetOrder[i].id);
      if (isMatched) {
        this.onMinigameComplete();
      }
    };

    const swapOrbs = (orbA, orbB) => {
      isSwapping = true;
      const slotA = parseInt(orbA.dataset.slot, 10);
      const slotB = parseInt(orbB.dataset.slot, 10);

      // Measure actual pixel centers before moving (unaffected by scale transitions)
      const rectA = orbA.getBoundingClientRect();
      const rectB = orbB.getBoundingClientRect();
      const centerAY = rectA.top + rectA.height / 2;
      const centerBY = rectB.top + rectB.height / 2;
      const dy = centerBY - centerAY; // positive if B is below A
      const orbSize = Math.min(rectA.width, rectB.width) || 80;
      const arcX = Math.max(orbSize * 0.58, Math.abs(dy) * 0.28);

      // Swap logical data & slot indices
      const tmpColor = playableOrder[slotA];
      playableOrder[slotA] = playableOrder[slotB];
      playableOrder[slotB] = tmpColor;

      playableOrbs[slotA] = orbB;
      playableOrbs[slotB] = orbA;

      orbA.dataset.slot = String(slotB);
      orbB.dataset.slot = String(slotA);

      // Move to destination coordinates immediately, then animate smoothly with curved spin ("くるん")
      orbA.style.top = SLOT_Y[slotB];
      orbB.style.top = SLOT_Y[slotA];

      orbA.style.zIndex = '6';
      orbB.style.zIndex = '5';

      this.audio.playSwapSE();

      const duration = 340;
      const animA = orbA.animate([
        { transform: `translate(-50%, calc(-50% + ${-dy}px)) scale(1.06) rotate(0deg)` },
        { transform: `translate(calc(-50% + ${arcX}px), calc(-50% + ${-dy * 0.5}px)) scale(1.14) rotate(180deg)`, offset: 0.5 },
        { transform: 'translate(-50%, -50%) scale(1) rotate(360deg)' }
      ], {
        duration,
        easing: 'cubic-bezier(0.34, 1.25, 0.64, 1)'
      });

      const animB = orbB.animate([
        { transform: `translate(-50%, calc(-50% + ${dy}px)) scale(1) rotate(0deg)` },
        { transform: `translate(calc(-50% - ${arcX}px), calc(-50% + ${dy * 0.5}px)) scale(0.92) rotate(-180deg)`, offset: 0.5 },
        { transform: 'translate(-50%, -50%) scale(1) rotate(-360deg)' }
      ], {
        duration,
        easing: 'cubic-bezier(0.34, 1.25, 0.64, 1)'
      });

      Promise.all([animA.finished, animB.finished]).catch(() => {}).then(() => {
        orbA.style.zIndex = '';
        orbB.style.zIndex = '';
        isSwapping = false;
        checkClear();
      });
    };

    playableOrder.forEach((color, slotIdx) => {
      const orb = document.createElement('div');
      orb.setAttribute('role', 'button');
      orb.className = 'signal-orb is-playable';
      orb.dataset.slot = String(slotIdx);
      orb.dataset.color = color.id;
      orb.style.left = RIGHT_X;
      orb.style.top = SLOT_Y[slotIdx];
      orb.style.backgroundColor = color.hex;
      orb.setAttribute('aria-label', `右の${slotIdx + 1}番目の丸`);

      orb.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isSwapping || !this.currentMinigame || this.currentMinigame.completed) return;

        if (!selectedOrb) {
          selectedOrb = orb;
          orb.classList.add('selected');
          this.audio.playDialogueNextSE();
        } else if (selectedOrb === orb) {
          orb.classList.remove('selected');
          selectedOrb = null;
          this.audio.playStep();
        } else {
          const firstOrb = selectedOrb;
          firstOrb.classList.remove('selected');
          selectedOrb = null;
          swapOrbs(firstOrb, orb);
        }
      });

      playableOrbs[slotIdx] = orb;
      orbsLayer.appendChild(orb);
    });
  }

  // -------------------------------------------------------------------------
  // 1. PRESSURE CONTROL (圧力調整)
  // -------------------------------------------------------------------------
  initPressureGame(container, target) {
    container.innerHTML = `
      <div class="pressure-game-wrapper">
        <div class="pressure-gauge-container">
          <div class="pressure-meter-circular">
            <svg class="pressure-meter-svg" viewBox="0 0 200 200">
              <!-- Background Track -->
              <circle class="meter-track" cx="100" cy="100" r="75" stroke-dasharray="353 471" stroke-dashoffset="0"></circle>
              <!-- Green Safe Range Zone (65% to 80%) -->
              <circle class="meter-safe-zone" cx="100" cy="100" r="75" stroke-dasharray="70 471" stroke-dashoffset="-229"></circle>
            </svg>
            <div id="pressureNeedle" class="meter-needle"></div>
            <div class="meter-needle-pin"></div>
            <div id="pressureVal" class="pressure-val-display">42%</div>
          </div>
          <div id="pressureStatusTag" class="pressure-status-tag">STATUS: LOW</div>
        </div>

        <div class="pressure-controls">
          <div id="pressureValveWheel" class="pressure-valve-wheel" title="回して調整">
            <div class="valve-spoke"></div>
            <div class="valve-spoke"></div>
            <div class="valve-spoke"></div>
            <div class="valve-center-cap"></div>
          </div>
          <div class="pressure-btn-group">
            <button id="btnPressureDown" class="pressure-btn">◀ 減圧 (-5)</button>
            <button id="btnPressureUp" class="pressure-btn">加圧 (+5) ▶</button>
          </div>
        </div>
      </div>
    `;

    let currentPressure = 35 + Math.random() * 20; // Starts low (35-55%)
    let safeTime = 0;
    const requiredTime = 2.4; // Must hold within safe zone (68% - 82%) for 2.4 seconds

    const needle = container.querySelector('#pressureNeedle');
    const valText = container.querySelector('#pressureVal');
    const statusTag = container.querySelector('#pressureStatusTag');
    const pBar = document.getElementById('minigameProgressBar');
    const pText = document.getElementById('minigameProgressText');
    const wheel = container.querySelector('#pressureValveWheel');
    const btnDown = container.querySelector('#btnPressureDown');
    const btnUp = container.querySelector('#btnPressureUp');

    const updateDisplay = () => {
      // Angle: from -135deg (0%) to +135deg (100%)
      const angle = -135 + (currentPressure / 100) * 270;
      if (needle) needle.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
      if (valText) valText.textContent = `${Math.round(currentPressure)}%`;

      const isSafe = currentPressure >= 68 && currentPressure <= 82;
      if (statusTag) {
        if (isSafe) {
          statusTag.textContent = `STATUS: STABILIZING (${(requiredTime - safeTime).toFixed(1)}s)`;
          statusTag.className = 'pressure-status-tag safe';
        } else if (currentPressure < 68) {
          statusTag.textContent = 'STATUS: TOO LOW';
          statusTag.className = 'pressure-status-tag';
        } else {
          statusTag.textContent = 'STATUS: DANGER / HIGH';
          statusTag.className = 'pressure-status-tag';
        }
      }
    };

    updateDisplay();

    // Natural pressure wobble / drift
    let driftDir = -1;
    this.minigameInterval = setInterval(() => {
      if (this.currentMinigame.completed) return;

      // Slowly drifts downward or gently fluctuates
      currentPressure += (Math.random() - 0.5) * 1.4 - 0.35;
      currentPressure = Math.max(0, Math.min(100, currentPressure));

      if (currentPressure >= 68 && currentPressure <= 82) {
        safeTime += 0.08;
        const prog = Math.min(100, Math.round((safeTime / requiredTime) * 100));
        if (pBar) pBar.style.width = `${prog}%`;
        if (pText) pText.textContent = `${prog}%`;

        if (safeTime >= requiredTime) {
          clearInterval(this.minigameInterval);
          this.minigameInterval = null;
          this.onMinigameComplete();
          return;
        }
      } else {
        safeTime = Math.max(0, safeTime - 0.1);
        const prog = Math.min(100, Math.round((safeTime / requiredTime) * 100));
        if (pBar) pBar.style.width = `${prog}%`;
        if (pText) pText.textContent = `${prog}%`;
      }

      updateDisplay();
    }, 80);

    const changePressure = (amount) => {
      currentPressure = Math.max(0, Math.min(100, currentPressure + amount));
      this.audio.playStep();
      updateDisplay();
    };

    if (btnDown) btnDown.addEventListener('click', () => changePressure(-6));
    if (btnUp) btnUp.addEventListener('click', () => changePressure(6));

    // Valve wheel drag interaction
    let isDragging = false;
    let startAngle = 0;
    let wheelRotation = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      const rect = wheel.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      startAngle = Math.atan2(e.clientY - cy, e.clientX - cx);
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const rect = wheel.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const curAngle = Math.atan2(e.clientY - cy, e.clientX - cx);
      let delta = curAngle - startAngle;

      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;

      wheelRotation += (delta * 180) / Math.PI;
      wheel.style.transform = `rotate(${wheelRotation}deg)`;

      // Rotate clockwise adds pressure, counter-clockwise lowers
      changePressure(delta * 8);
      startAngle = curAngle;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    wheel.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  }

  // -------------------------------------------------------------------------
  // 2. FILTER CLEANING (フィルター清掃)
  // -------------------------------------------------------------------------
  initFilterGame(container, target) {
    container.innerHTML = `
      <div class="filter-game-wrapper">
        <div class="filter-hint-bar">CLICK OR DRAG THE BLACK DEBRIS TO REMOVE FROM FILTER</div>
        <div id="filterChamber" class="filter-chamber">
          <div class="filter-mesh-bg"></div>
        </div>
      </div>
    `;

    const chamber = container.querySelector('#filterChamber');
    const pBar = document.getElementById('minigameProgressBar');
    const pText = document.getElementById('minigameProgressText');

    const totalDebris = 6;
    let remaining = totalDebris;

    for (let i = 0; i < totalDebris; i++) {
      const debris = document.createElement('div');
      debris.className = 'filter-debris';

      // Random position inside chamber
      const posX = 40 + Math.random() * 480;
      const posY = 40 + Math.random() * 280;
      debris.style.left = `${posX}px`;
      debris.style.top = `${posY}px`;

      // Random initial size
      const scale = 0.8 + Math.random() * 0.4;
      debris.style.transform = `scale(${scale})`;

      const removeDebris = (e) => {
        e.stopPropagation();
        if (debris.dataset.removed) return;
        debris.dataset.removed = 'true';
        this.audio.playStep();

        // Animate removal out of chamber
        debris.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
        debris.style.transform = 'scale(0) translateY(-60px)';
        debris.style.opacity = '0';

        setTimeout(() => debris.remove(), 320);

        remaining--;
        const prog = Math.round(((totalDebris - remaining) / totalDebris) * 100);
        if (pBar) pBar.style.width = `${prog}%`;
        if (pText) pText.textContent = `${prog}%`;

        if (remaining <= 0) {
          this.onMinigameComplete();
        }
      };

      debris.addEventListener('click', removeDebris);
      debris.addEventListener('pointerdown', removeDebris);
      chamber.appendChild(debris);
    }
  }

  // -------------------------------------------------------------------------
  // 3. CIRCUIT REPAIR (配線修復)
  // -------------------------------------------------------------------------
  initCircuitGame(container, target) {
    container.innerHTML = `
      <div class="circuit-game-wrapper">
        <canvas id="circuitCanvas" class="circuit-canvas" width="580" height="460"></canvas>
        <div class="circuit-terminals-col" id="terminalsLeft"></div>
        <div class="circuit-terminals-col" id="terminalsRight"></div>
      </div>
    `;

    const leftCol = container.querySelector('#terminalsLeft');
    const rightCol = container.querySelector('#terminalsRight');
    const canvas = container.querySelector('#circuitCanvas');
    const ctx = canvas.getContext('2d');
    const pBar = document.getElementById('minigameProgressBar');
    const pText = document.getElementById('minigameProgressText');

    const colors = [
      { id: 'red', hex: '#ef4444' },
      { id: 'blue', hex: '#3b82f6' },
      { id: 'yellow', hex: '#eab308' },
      { id: 'green', hex: '#22c55e' }
    ];

    // Left is sorted, right is shuffled
    const leftColors = [...colors];
    const rightColors = [...colors].sort(() => Math.random() - 0.5);

    leftColors.forEach((c) => {
      const term = document.createElement('div');
      term.className = 'wire-terminal';
      term.dataset.side = 'left';
      term.dataset.color = c.id;
      term.innerHTML = '<div class="wire-terminal-pin"></div>';
      leftCol.appendChild(term);
    });

    rightColors.forEach((c) => {
      const term = document.createElement('div');
      term.className = 'wire-terminal';
      term.dataset.side = 'right';
      term.dataset.color = c.id;
      term.innerHTML = '<div class="wire-terminal-pin"></div>';
      rightCol.appendChild(term);
    });

    const connections = []; // Array of { color, startX, startY, endX, endY }
    let activeWire = null;

    const redrawWires = (mouseX = 0, mouseY = 0) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw confirmed connections
      connections.forEach((conn) => {
        const colHex = colors.find((c) => c.id === conn.color).hex;
        ctx.beginPath();
        ctx.moveTo(conn.startX, conn.startY);
        // Smooth bezier curve wire
        const midX = (conn.startX + conn.endX) / 2;
        ctx.bezierCurveTo(midX, conn.startY, midX, conn.endY, conn.endX, conn.endY);
        ctx.strokeStyle = colHex;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.shadowColor = colHex;
        ctx.shadowBlur = 12;
        ctx.stroke();
      });

      // Draw dragging wire
      if (activeWire) {
        const colHex = colors.find((c) => c.id === activeWire.color).hex;
        ctx.beginPath();
        ctx.moveTo(activeWire.startX, activeWire.startY);
        const midX = (activeWire.startX + mouseX) / 2;
        ctx.bezierCurveTo(midX, activeWire.startY, midX, mouseY, mouseX, mouseY);
        ctx.strokeStyle = colHex;
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.shadowColor = colHex;
        ctx.shadowBlur = 16;
        ctx.stroke();
      }
    };

    const getPinCoords = (terminalEl) => {
      const cardRect = container.getBoundingClientRect();
      const pin = terminalEl.querySelector('.wire-terminal-pin');
      const pinRect = pin.getBoundingClientRect();
      return {
        x: pinRect.left + pinRect.width / 2 - cardRect.left,
        y: pinRect.top + pinRect.height / 2 - cardRect.top
      };
    };

    leftCol.querySelectorAll('.wire-terminal').forEach((term) => {
      term.addEventListener('pointerdown', (e) => {
        const color = term.dataset.color;
        if (connections.some((c) => c.color === color)) return; // already connected

        const coords = getPinCoords(term);
        activeWire = {
          color,
          startX: coords.x,
          startY: coords.y,
          fromTerm: term
        };
        this.audio.playStep();
      });
    });

    const onPointerMove = (e) => {
      if (!activeWire) return;
      const cardRect = container.getBoundingClientRect();
      const mouseX = e.clientX - cardRect.left;
      const mouseY = e.clientY - cardRect.top;
      redrawWires(mouseX, mouseY);
    };

    const onPointerUp = (e) => {
      if (!activeWire) return;
      // Check if dropped onto a matching right terminal
      const elem = document.elementFromPoint(e.clientX, e.clientY);
      const rightTerm = elem ? elem.closest('.wire-terminal[data-side="right"]') : null;

      if (rightTerm && rightTerm.dataset.color === activeWire.color) {
        // Success match!
        const endCoords = getPinCoords(rightTerm);
        connections.push({
          color: activeWire.color,
          startX: activeWire.startX,
          startY: activeWire.startY,
          endX: endCoords.x,
          endY: endCoords.y
        });

        activeWire.fromTerm.classList.add('connected');
        rightTerm.classList.add('connected');
        this.audio.playSwitch();

        const prog = Math.round((connections.length / 4) * 100);
        if (pBar) pBar.style.width = `${prog}%`;
        if (pText) pText.textContent = `${prog}%`;

        if (connections.length === 4) {
          this.onMinigameComplete();
        }
      }

      activeWire = null;
      redrawWires();
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  }

  // -------------------------------------------------------------------------
  // 4. SEQUENCE INPUT (順番記憶)
  // -------------------------------------------------------------------------
  initSequenceGame(container, target) {
    container.innerHTML = `
      <div class="sequence-game-wrapper">
        <div id="seqStatusText" class="sequence-status-text">WATCH THE SEQUENCE...</div>
        <div class="sequence-buttons-grid">
          <div class="seq-btn" data-idx="0"></div>
          <div class="seq-btn" data-idx="1"></div>
          <div class="seq-btn" data-idx="2"></div>
          <div class="seq-btn" data-idx="3"></div>
        </div>
      </div>
    `;

    const btns = container.querySelectorAll('.seq-btn');
    const statusText = container.querySelector('#seqStatusText');
    const pBar = document.getElementById('minigameProgressBar');
    const pText = document.getElementById('minigameProgressText');

    // 4 step sequence
    const sequence = [
      Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 4),
      Math.floor(Math.random() * 4)
    ];

    let playerStep = 0;
    let isPlayerTurn = false;

    const playSequenceTone = (idx) => {
      const freqs = [330, 440, 554, 659];
      if (!this.audio.enabled || !this.audio.ctx) return;
      try {
        const osc = this.audio.ctx.createOscillator();
        const gain = this.audio.ctx.createGain();
        osc.frequency.value = freqs[idx] || 440;
        osc.type = 'sine';
        gain.gain.setValueAtTime(0.15, this.audio.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audio.ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(this.audio.ctx.destination);
        osc.start();
        osc.stop(this.audio.ctx.currentTime + 0.36);
      } catch (e) {}
    };

    const flashButton = (idx, delay = 0) => {
      setTimeout(() => {
        const btn = btns[idx];
        if (btn) {
          btn.classList.add('lit');
          playSequenceTone(idx);
          setTimeout(() => btn.classList.remove('lit'), 350);
        }
      }, delay);
    };

    // Play playback
    const startPlayback = () => {
      isPlayerTurn = false;
      playerStep = 0;
      if (statusText) statusText.textContent = 'WATCH THE SEQUENCE...';

      sequence.forEach((val, step) => {
        flashButton(val, 600 + step * 550);
      });

      setTimeout(() => {
        isPlayerTurn = true;
        if (statusText) statusText.textContent = 'YOUR TURN // REPEAT SEQUENCE';
      }, 600 + sequence.length * 550 + 200);
    };

    // Initial sequence run
    startPlayback();

    // Button click handling
    btns.forEach((btn) => {
      const idx = parseInt(btn.dataset.idx, 10);
      btn.addEventListener('click', () => {
        if (!isPlayerTurn) return;

        btn.classList.add('lit');
        playSequenceTone(idx);
        setTimeout(() => btn.classList.remove('lit'), 200);

        if (idx === sequence[playerStep]) {
          playerStep++;
          const prog = Math.round((playerStep / sequence.length) * 100);
          if (pBar) pBar.style.width = `${prog}%`;
          if (pText) pText.textContent = `${prog}%`;

          if (playerStep === sequence.length) {
            isPlayerTurn = false;
            if (statusText) statusText.textContent = 'VERIFIED // ACCESS GRANTED';
            this.onMinigameComplete();
          }
        } else {
          // Miss! Replay sequence
          isPlayerTurn = false;
          if (statusText) statusText.textContent = 'MISMATCH // RETRYING...';
          if (pBar) pBar.style.width = '0%';
          if (pText) pText.textContent = '0%';
          setTimeout(() => startPlayback(), 1200);
        }
      });
    });
  }

  consumeBattery() {
    // Battery depletion removed per updated header_2 / FLASH CHARGE bar spec
  }

  updateBatteryUI() {
    // There are 3 cells:
    // When current = 3: none covered
    // When current = 2: cell 3 covered
    // When current = 1: cell 3, cell 2 covered
    // When current = 0: cell 3, cell 2, cell 1 covered
    const mask1 = document.getElementById('batteryMask1');
    const mask2 = document.getElementById('batteryMask2');
    const mask3 = document.getElementById('batteryMask3');

    if (mask3) {
      if (this.battery.current < 3) {
        mask3.classList.add('depleted');
      } else {
        mask3.classList.remove('depleted');
      }
    }

    if (mask2) {
      if (this.battery.current < 2) {
        mask2.classList.add('depleted');
      } else {
        mask2.classList.remove('depleted');
      }
    }

    if (mask1) {
      if (this.battery.current < 1) {
        mask1.classList.add('depleted');
      } else {
        mask1.classList.remove('depleted');
      }
    }
  }

  startRadialStripes(onShrunkCallback = null) {
    this.keys.w = false;
    this.keys.a = false;
    this.radialStripes.active = true;
    this.radialStripes.state = 'expanding';
    this.radialStripes.radius = 260; // Start from normal light circle radius
    this.radialStripes.angle = 0;
    this.radialStripes.alpha = 1.0;
    this.radialStripes.onShrunkCallback = onShrunkCallback;
    this.audio.playChimeSE();
  }

  triggerRadialStripesShrink() {
    if (this.radialStripes.active && this.radialStripes.state === 'rotating') {
      this.radialStripes.state = 'shrinking';
    }
  }

  showStageTitleCard(callback) {
    const homeOv = document.getElementById('homeTitleOverlay');
    if (homeOv && homeOv.classList.contains('active')) return;
    const overlay = document.getElementById('stageTitleOverlay');
    if (!overlay) {
      if (callback) callback();
      return;
    }
    this.audio.playTitleSE();
    overlay.classList.add('show');
    // Display for 2.2s then fade out and proceed
    setTimeout(() => {
      overlay.classList.remove('show');
      setTimeout(() => {
        if (callback) callback();
      }, 700);
    }, 2200);
  }

  playIntroDialogue() {
    this.dialogueTriggered.intro = true;
    // Part 1: Wake up
    const part1 = [
      {
        speaker: '？？？',
        text: 'む......ここは......',
        en: 'Ngh... Where am I...?',
        tachie: 'tachie/ikari1.png'
      },
      {
        speaker: '？？？',
        text: '確か<ruby>実験<rt>じっけん</rt></ruby>に<ruby>失敗<rt>しっぱい</rt></ruby>したところまでは<ruby>覚<rt>おぼ</rt></ruby>えている......',
        en: 'If I recall correctly... the last thing I remember is the experiment failing...',
        tachie: 'tachie/ikari2.png'
      }
    ];
    this.startDialogue(part1, () => {
      // Close dialogue, dramatic burst: glow expands outward with rotating radial stripes
      this.startRadialStripes(() => {
        // Part 2: React to the glowing head after shrinking back into normal circle
        const part2 = [
          {
            speaker: '？？？',
            text: '！？なんだこの<ruby>頭<rt>あたま</rt></ruby>は...',
            en: '!? What on earth happened to my head...?',
            tachie: 'tachie/aseri.png'
          },
          {
            speaker: 'フラッシュ',
            text: 'まったく<ruby>天才<rt>てんさい</rt></ruby><ruby>博士<rt>はかせ</rt></ruby>フラッシュともあろう<ruby>私<rt>わたし</rt></ruby>が...なんて<ruby>痴態<rt>ちたい</rt></ruby>...！',
            en: 'Good grief... How utterly humiliating! For me, the genius Dr. Flash, to end up like this...!',
            tachie: 'tachie/kanasi.png'
          },
          {
            speaker: 'フラッシュ',
            text: 'おっ……【Fキー<ruby>長押<rt>ながお</rt></ruby>し】で<ruby>力<rt>ちから</rt></ruby>をためると【FLASH!】が<ruby>撃<rt>う</rt></ruby>てるぞ！ <ruby>装置<rt>そうち</rt></ruby>や<ruby>壁<rt>かべ</rt></ruby>・<ruby>足場<rt>あしば</rt></ruby>のオンオフも<ruby>切<rt>き</rt></ruby>り<ruby>替<rt>か</rt></ruby>えられそうだ！',
            en: 'Oh... Hold [F] to charge and fire [FLASH!]! I can toggle switches, walls, and platforms with it!',
            tachie: 'tachie/niyari.png',
            box: 'info'
          },
          {
            speaker: 'フラッシュ',
            text: 'とりあえずなにが<ruby>起<rt>お</rt></ruby>こったのか、<ruby>調<rt>しら</rt></ruby>べてみよう',
            en: 'For now, let us investigate what happened.',
            tachie: 'tachie/metumuri.png'
          }
        ];
        this.startDialogue(part2);
      });
    });
  }

  playButtonDialogue() {
    this.dialogueTriggered.afterButton = true;
    const lines = [
      {
        speaker: 'フラッシュ',
        text: 'なんだ<ruby>今<rt>いま</rt></ruby>のは...！',
        en: 'What was that just now...?!',
        tachie: 'tachie/ikari1.png'
      },
      {
        speaker: 'フラッシュ',
        text: '......ふむ、これも<ruby>天才<rt>てんさい</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>発明<rt>はつめい</rt></ruby>に<ruby>違<rt>ちが</rt></ruby>いない！',
        en: '...Hmm. This must be yet another stroke of genius!',
        tachie: 'tachie/metumuriniyari.png'
      },
      {
        speaker: 'フラッシュ',
        text: 'この<ruby>実験<rt>じっけん</rt></ruby>が<ruby>本当<rt>ほんとう</rt></ruby>に<ruby>成功<rt>せいこう</rt></ruby>したのか、<ruby>失敗<rt>しっぱい</rt></ruby>したのか。<ruby>今一度<rt>いまいちど</rt></ruby><ruby>確<rt>たし</rt></ruby>かめよう',
        en: "Let's take another look and determine whether this experiment was truly a success or a failure.",
        tachie: 'tachie/niyari.png'
      }
    ];
    this.startDialogue(lines);
  }

  playHokokushoDialogue() {
    this.dialogueTriggered.afterHokokusho = true;
    const lines = [
      {
        speaker: 'フラッシュ',
        text: 'ほう、これは<ruby>報告書<rt>ほうこくしょ</rt></ruby>か。<ruby>今<rt>いま</rt></ruby>すぐ<ruby>読<rt>よ</rt></ruby>んでみよう。',
        en: "Oh? A report, is it? Let me read it right now.",
        tachie: 'tachie/ikari1.png'
      },
      {
        speaker: '報告書①',
        text: '『いきなりブレーカーが<ruby>落<rt>お</rt></ruby>ち、<ruby>研究所<rt>けんきゅうじょ</rt></ruby>は<ruby>大<rt>だい</rt></ruby>パニックです。<ruby>助<rt>たす</rt></ruby>けて、だれか、このままじゃ……』',
        en: '"Suddenly the breaker tripped and the lab is in total panic. Somebody help, at this rate..."',
        tachie: 'tachie/komari.png',
        box: 'info'
      },
      {
        speaker: 'SYSTEM',
        text: '【<ruby>報告書<rt>ほうこくしょ</rt></ruby>】が ITEM に<ruby>追加<rt>ついか</rt></ruby>されました。',
        en: '[Research Report] was added to your ITEM.',
        tachie: 'tachie/ikari1.png',
        box: 'info'
      }
    ];
    this.startDialogue(lines);
  }

  startDialogue(lines, onComplete = null) {
    this.stopTypewriter();
    this.dialogue.active = true;
    this.dialogue.queue = lines;
    this.dialogue.currentIndex = -1;
    this.dialogue.onComplete = onComplete;
    this.dialogue.isTyping = false;
    this.keys.w = false;
    this.keys.a = false;
    this.player.isMoving = false;

    const container = document.getElementById('dialogueContainer');
    if (container) container.classList.remove('hidden');

    this.advanceDialogue(false);
  }

  buildTypewriterSpans(html, containerEl) {
    containerEl.innerHTML = '';
    const temp = document.createElement('div');
    temp.innerHTML = html || '';
    const spans = [];

    const walk = (node, parent) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const chars = Array.from(node.textContent || '');
        for (const ch of chars) {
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
          for (const attr of node.attributes) {
            clone.setAttribute(attr.name, attr.value);
          }
          parent.appendChild(clone);
          for (const child of Array.from(node.childNodes)) {
            walk(child, clone);
          }
        }
      }
    };

    for (const child of Array.from(temp.childNodes)) {
      walk(child, containerEl);
    }
    return spans;
  }

  stopTypewriter() {
    if (this.dialogue.typingTimer) {
      clearInterval(this.dialogue.typingTimer);
      this.dialogue.typingTimer = null;
    }
    this.dialogue.isTyping = false;
    this.audio.stopMessageShowSE();
  }

  finishTypewriter() {
    this.stopTypewriter();
    if (this.dialogue.jpSpans) {
      for (const s of this.dialogue.jpSpans) s.el.classList.add('shown');
    }
    if (this.dialogue.enSpans) {
      for (const s of this.dialogue.enSpans) s.el.classList.add('shown');
    }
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

    if (jpSpans.length === 0 && enSpans.length === 0) {
      if (hintEl) hintEl.classList.remove('typing');
      return;
    }

    this.dialogue.isTyping = true;
    if (hintEl) hintEl.classList.add('typing');

    let jpIdx = 0;
    let enIdx = 0;
    let lastSoundTime = 0;
    const totalJp = Math.max(1, jpSpans.length);
    const totalEn = enSpans.length;
    const silentPattern = /^[\s　、。,.…・!！?？「」『』（）()【】\-ー]+$/;

    const step = () => {
      if (!this.dialogue.active || !this.dialogue.isTyping) {
        this.stopTypewriter();
        return;
      }

      if (jpIdx < jpSpans.length) {
        const cur = jpSpans[jpIdx];
        cur.el.classList.add('shown');
        jpIdx++;

        const now = performance.now();
        if (!silentPattern.test(cur.char) && now - lastSoundTime >= 85) {
          this.audio.playMessageShowSE();
          lastSoundTime = now;
        }
      }

      // Sync English translation reveal smoothly with Japanese progress
      const targetEnIdx = jpIdx >= jpSpans.length
        ? totalEn
        : Math.floor((jpIdx / totalJp) * totalEn);
      while (enIdx < targetEnIdx && enIdx < enSpans.length) {
        enSpans[enIdx].el.classList.add('shown');
        enIdx++;
      }

      if (jpIdx >= jpSpans.length && enIdx >= enSpans.length) {
        this.finishTypewriter();
      }
    };

    // Reveal first character immediately for snappy response
    step();
    if (this.dialogue.isTyping) {
      this.dialogue.typingTimer = setInterval(step, 34);
    }
  }

  advanceDialogue(isUserAdvance = true) {
    if (!this.dialogue.active) return;

    // While typewriter is running, clicking / Space / Enter reveals the full line first
    if (isUserAdvance && this.dialogue.isTyping) {
      this.audio.init();
      this.finishTypewriter();
      return;
    }

    if (isUserAdvance) {
      this.audio.init();
      this.audio.playDialogueNextSE();
    }
    this.dialogue.currentIndex++;

    if (this.dialogue.currentIndex >= this.dialogue.queue.length) {
      this.closeDialogue();
      return;
    }

    const item = this.dialogue.queue[this.dialogue.currentIndex];
    this.dialogue.currentLine = item;

    // Head glow effect on dialogue line
    if (item.glow) {
      this.headGlowBoost = 1.0;
    }

    const speakerEl = document.getElementById('dialogueSpeaker');
    const tachieImg = document.getElementById('tachieImg');
    const bgImg = document.querySelector('#dialogueBox .dialogue-bg-img');

    if (bgImg) {
      const useInfoBox = item.box === 'info' || item.speaker === 'SYSTEM';
      bgImg.src = useInfoBox ? 'stage_1/message_box_2.png' : 'stage_1/message_box.png';
    }
    if (speakerEl) speakerEl.textContent = item.speaker;
    if (tachieImg && item.tachie) {
      tachieImg.src = item.tachie;
    }

    this.startTypewriter(item);
  }

  closeDialogue() {
    this.stopTypewriter();
    this.dialogue.active = false;
    this.dialogue.currentLine = null;
    const container = document.getElementById('dialogueContainer');
    if (container) container.classList.add('hidden');
    if (this.dialogue.onComplete) {
      const cb = this.dialogue.onComplete;
      this.dialogue.onComplete = null;
      cb();
    }
  }

  // Update Inspect (調べる) Points
  updateInspectState() {
    if (this.dialogue.active || this.comicFlash.active || this.isStageClear || this.minigameActive) {
      this.activeInspectTarget = null;
      return;
    }

    // Find closest inspect point within radius
    let closest = null;
    let minDistance = Infinity;
    for (const pt of this.inspectPoints) {
      const dist = Math.abs(this.player.x - pt.x);
      if (dist <= pt.radius && dist < minDistance) {
        minDistance = dist;
        closest = pt;
      }
    }
    this.activeInspectTarget = closest;
  }

  // Helper: Draw a crisp monochrome (single-color) flat thumbs-up icon inside a #d84550 circle
  drawCompletedBadge(ctx, cx, cy, radius) {
    ctx.save();

    // Red circle (#d84550)
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#d84550';
    ctx.fill();

    // Crisp monochrome white thumbs-up silhouette
    ctx.translate(cx, cy + 1);
    const s = radius / 36;
    ctx.scale(s, s);
    ctx.fillStyle = '#ffffff';

    // Cuff (left bar)
    const rx = -19, ry = -2, rw = 9, rh = 19, rr = 2.5;
    ctx.beginPath();
    ctx.moveTo(rx + rr, ry);
    ctx.lineTo(rx + rw - rr, ry);
    ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rr);
    ctx.lineTo(rx + rw, ry + rh - rr);
    ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rr, ry + rh);
    ctx.lineTo(rx + rr, ry + rh);
    ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rr);
    ctx.lineTo(rx, ry + rr);
    ctx.quadraticCurveTo(rx, ry, rx + rr, ry);
    ctx.closePath();
    ctx.fill();

    // Hand + raised thumb (monochrome solid shape)
    ctx.beginPath();
    ctx.moveTo(-7, -2);
    // Curve up along thumb back to thumb tip
    ctx.lineTo(-2, -13);
    ctx.quadraticCurveTo(0, -19, 4.5, -18.5);
    ctx.quadraticCurveTo(8, -18, 7.5, -12);
    ctx.lineTo(6, -4);
    // Top of knuckles going right
    ctx.lineTo(15.5, -4);
    ctx.quadraticCurveTo(20, -4, 19.5, 0.5);
    // Right side of curled fingers curving slightly inward at bottom
    ctx.lineTo(17.5, 12.5);
    ctx.quadraticCurveTo(16.8, 17, 12, 17);
    // Bottom of palm back to wrist
    ctx.lineTo(-4.5, 17);
    ctx.quadraticCurveTo(-7, 17, -7, 14);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Draw all hazard icons (kiken.png) or completed badges (#d84550 circle + monochrome 👍) centered on each motif
  drawInspectIcon() {
    const img = this.assets.kiken;
    const hasImg = img && img.complete && img.naturalWidth > 0;

    const ctx = this.ctx;
    const baseW = 92;
    const aspect = hasImg ? (img.naturalHeight / img.naturalWidth) : 0.88;

    for (const pt of this.inspectPoints) {
      const screenX = pt.x - this.cameraX;
      if (screenX < -150 || screenX > this.width + 150) continue;

      const isActive = (pt === this.activeInspectTarget);
      const scale = isActive ? 1.08 : 1.0;
      const screenY = pt.y; // Exact visual center of the motif

      if (pt.completed) {
        // Completed motif: #d84550 circle with monochrome 👍
        this.drawCompletedBadge(ctx, screenX, screenY, 42 * scale);
      } else if (hasImg) {
        const w = baseW * scale;
        const h = w * aspect;
        ctx.drawImage(img, screenX - w / 2, screenY - h / 2, w, h);
      }
    }
  }

  // Draw "CHECK" / "CHECKED" prompt bubble above the active hazard mark (drawn in front of darkness for crisp legibility)
  drawInspectPrompt() {
    if (!this.activeInspectTarget || this.dialogue.active || this.comicFlash.active || this.isStageClear || this.minigameActive) return;

    const pt = this.activeInspectTarget;
    const isChecked = !!pt.completed;
    const img = this.assets.kiken;
    const iconH = isChecked
      ? 42 * 1.08 * 2
      : ((img && img.complete && img.naturalWidth > 0)
        ? 92 * 1.08 * (img.naturalHeight / img.naturalWidth)
        : 86);

    const ctx = this.ctx;
    const screenX = pt.x - this.cameraX;
    const bob = Math.sin(performance.now() * 0.006) * 4;
    const labelText = isChecked ? 'CHECKED' : 'CHECK';
    const boxW = isChecked ? 160 : 136;
    const boxH = 44;
    const pointerH = 10;
    const boxX = screenX - boxW / 2;
    const boxY = pt.y - iconH / 2 - boxH - pointerH - 12 + bob;
    const r = 10;

    ctx.save();

    // Rounded speech bubble path with downward pointer
    const traceBubble = (ox, oy) => {
      const x = boxX + ox;
      const y = boxY + oy;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + boxW - r, y);
      ctx.quadraticCurveTo(x + boxW, y, x + boxW, y + r);
      ctx.lineTo(x + boxW, y + boxH - r);
      ctx.quadraticCurveTo(x + boxW, y + boxH, x + boxW - r, y + boxH);
      ctx.lineTo(screenX + ox + 9, y + boxH);
      ctx.lineTo(screenX + ox, y + boxH + pointerH);
      ctx.lineTo(screenX + ox - 9, y + boxH);
      ctx.lineTo(x + r, y + boxH);
      ctx.quadraticCurveTo(x, y + boxH, x, y + boxH - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    // Comic solid drop shadow
    traceBubble(4, 4);
    ctx.fillStyle = '#111827';
    ctx.fill();

    // Main bubble fill (#d84550 when CHECKED, #e2c340 when CHECK) + bold black outline
    traceBubble(0, 0);
    ctx.fillStyle = isChecked ? '#d84550' : '#e2c340';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#111827';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Crisp "CHECK" / "CHECKED" label
    ctx.font = '900 24px "Impact", "Arial Black", sans-serif';
    ctx.fillStyle = isChecked ? '#ffffff' : '#111827';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, screenX, boxY + boxH / 2 + 1);

    ctx.restore();
  }

  triggerInspect() {
    if (!this.activeInspectTarget || this.dialogue.active || this.comicFlash.active || this.minigameActive) return;
    const target = this.activeInspectTarget;

    // すでにCHECK済みの場所はミニゲームを起動せず、調査結果メッセージのみ再表示
    if (target.completed) {
      this.audio.init();
      this.audio.playDialogueNextSE();
      const tachieSrc = target.tachie ? `tachie/${target.tachie}.png` : 'tachie/tujou.png';
      const lines = [
        {
          speaker: 'フラッシュ',
          text: target.text,
          en: target.en,
          tachie: tachieSrc,
          box: 'info'
        }
      ];
      if (target.id === 'black_machine') {
        lines.push(
          {
            speaker: 'フラッシュ',
            text: 'うわっ！？ な、なんだ……<ruby>頭<rt>あたま</rt></ruby>の<ruby>中<rt>なか</rt></ruby>でエネルギーが<ruby>溜<rt>た</rt></ruby>まる<ruby>感覚<rt>かんかく</rt></ruby>がするぞ！？',
            en: 'Whoa?! Wh-what is this... I feel energy building up inside my head?!',
            tachie: 'tachie/aseri.png'
          },
          {
            speaker: 'フラッシュ',
            text: 'おおっ！！ <ruby>力<rt>ちから</rt></ruby>をためれば、まばゆい<ruby>閃光<rt>せんこう</rt></ruby>【FLASH!】を<ruby>放<rt>はな</rt></ruby>てるかもしれん！',
            en: 'Whoa!! If I charge up my power, I might be able to fire a dazzling [FLASH!]!',
            tachie: 'tachie/niyari.png'
          },
          {
            speaker: 'フラッシュ',
            text: 'Fキー<ruby>長押<rt>ながお</rt></ruby>しで<ruby>力<rt>ちから</rt></ruby>をためて、この<ruby>辺<rt>あた</rt></ruby>りで FLASH! を<ruby>撃<rt>う</rt></ruby>ってみよう！',
            en: 'Hold F to charge up, and fire FLASH! right around here!',
            tachie: 'tachie/tujou.png',
            box: 'info'
          }
        );
      }
      this.startDialogue(lines);
      return;
    }

    // 未確認ならミニゲームを起動
    this.openMinigame(target);
  }

  resetStage() {
    this.player.x = 280;
    this.player.facing = 1;
    this.player.isMoving = false;
    this.player.wasMoving = false;
    this.button.isPressed = false;
    this.isPowerOn = false;
    this.lightProgress = 0.0;
    this.exit.shutterProgress = 0.0;
    this.exit.wasNear = false;
    this.hokokushoItem.collected = false;
    this.headGlowBoost = 0;
    this.radialStripes.active = false;
    this.radialStripes.state = 'idle';
    this.radialStripes.radius = 0;
    this.inspectPoints.forEach((pt) => { pt.completed = false; });
    this.closeMinigame();
    this.dialogueTriggered = {
      intro: false,
      afterButton: false,
      afterHokokusho: false
    };
    this.closeDialogue();

    const itemModalOverlay = document.getElementById('itemModalOverlay');
    if (itemModalOverlay) itemModalOverlay.classList.remove('active');
    const itemCardHokokusho = document.getElementById('itemCardHokokusho');
    if (itemCardHokokusho) itemCardHokokusho.classList.add('locked');

    this.comicFlash.active = false;
    this.battery.current = this.battery.max;
    this.updateBatteryUI();
    this.isStageClear = false;
    this.clearFadeAlpha = 0;

    const overlay = document.getElementById('stageClearOverlay');
    if (overlay) overlay.classList.remove('active');

    const status = document.getElementById('powerStatus');
    if (status) {
      status.className = 'status-offline';
      status.textContent = 'POWER: OFFLINE';
    }

    this.showStageTitleCard(() => {
      this.playIntroDialogue();
    });
  }

  goToStage2() {
    // If a stage2 html exists or next stage entry is defined, navigate to it.
    // Otherwise show a stylish alert or prepare transition
    window.location.href = '../stage_2/index.html';
  }

  update(dt) {
    // Update FLASH charge bar & brief white flash
    if (this.honeTimer > 0) this.honeTimer = Math.max(0, this.honeTimer - dt);
    if (this.flashCharge) {
      if (this.flashCharge.holding && !this.dialogue.active && !this.minigameActive && !this.isStageClear) {
        this.flashCharge.value = Math.min(1, this.flashCharge.value + dt * 1.05);
        const fill = document.getElementById('flashChargeFill');
        if (fill) fill.style.width = `${this.flashCharge.value * 100}%`;
        if (this.flashCharge.value >= 1) this.releaseStage1Flash(true);
      }
      if (this.flashCharge.whiteAlpha > 0) {
        this.flashCharge.whiteAlpha = Math.max(0, this.flashCharge.whiteAlpha - dt * 2.2);
      }
    }

    // Movement Logic (Blocked during stage clear, dialogue, comic flash popup, radial stripes, or minigame)
    const isMovementBlocked = this.isStageClear || this.dialogue.active || this.comicFlash.active || this.minigameActive || this.radialStripes.active;

    if (!isMovementBlocked) {
      let moveDir = 0;
      if (this.keys.w) moveDir += 1;
      if (this.keys.a) moveDir -= 1;

      this.player.isMoving = moveDir !== 0;

      if (this.player.isMoving) {
        const nextX = this.player.x + moveDir * this.player.speed;
        let blockedByWall = false;
        for (const w of this.toggleWalls) {
          const isOn = (w.group === 'A' && this.toggleState === 0) || (w.group === 'B' && this.toggleState === 1);
          if (!isOn) continue;
          const halfP = 42;
          if (nextX + halfP > w.x - w.w / 2 && nextX - halfP < w.x + w.w / 2) {
            blockedByWall = true;
            break;
          }
        }
        if (!blockedByWall) this.player.x = nextX;
        this.player.facing = moveDir;
      }
    } else {
      this.player.isMoving = false;
    }

    // Update timers, Recharge Stations & World Report Fragment
    if (this.flashAmmo.emptyWarnTimer > 0) this.flashAmmo.emptyWarnTimer = Math.max(0, this.flashAmmo.emptyWarnTimer - dt);
    if (this.reportFragments.toastTimer > 0) this.reportFragments.toastTimer = Math.max(0, this.reportFragments.toastTimer - dt);
    for (const rs of this.rechargeStations) {
      if (rs.cooldown > 0) rs.cooldown = Math.max(0, rs.cooldown - dt);
      if (Math.abs(this.player.x - rs.x) <= rs.w * 0.55 && this.flashAmmo.current < this.flashAmmo.max && rs.cooldown <= 0) {
        this.flashAmmo.current = this.flashAmmo.max;
        rs.cooldown = 1.0;
        this.audio.playSwitch();
        this.particles.addSpark(rs.x, this.floorY - 30, '#38bdf8', 22);
      }
    }
    if (this.worldFragment && !this.worldFragment.collected && Math.abs(this.player.x - this.worldFragment.x) <= 75) {
      this.worldFragment.collected = true;
      this.audio.playClearFanfare();
      this.collectReportFragment();
    }

    // Keep within stage bounds
    const minX = 80;
    const maxX = this.stageWidth - 100;
    if (this.player.x < minX) this.player.x = minX;
    if (this.player.x > maxX) this.player.x = maxX;

    this.player.glowPulse += dt * 3.5;

    // Decay head glow boost over time
    if (this.headGlowBoost > 0) {
      this.headGlowBoost = Math.max(0, this.headGlowBoost - dt * 0.4);
    }

    // 2. Animation Cycle
    if (this.player.isMoving) {
      this.anim.timer += dt;
      const frameDuration = 1 / this.anim.fps;
      if (this.anim.timer >= frameDuration) {
        this.anim.timer -= frameDuration;
        this.anim.currentFrame = (this.anim.currentFrame + 1) % 8;

        // Step sound on footfall (down frames)
        if (this.anim.currentFrame === 1 || this.anim.currentFrame === 5) {
          this.audio.playStep();
        }
      }
    } else {
      // Stopped: reset to idle frame 1
      if (this.player.wasMoving) {
        this.anim.currentFrame = 0;
        this.anim.timer = 0;
      }
    }
    this.player.wasMoving = this.player.isMoving;

    // 3. Compute dynamic Lightbulb World Coordinates
    const s = this.charScale;
    const frameIdx = this.anim.currentFrame;
    const bounds = this.frameBounds[frameIdx];
    const anchorX = this.player.x;

    const targetRingX = bounds.ringX + this.bulbOffsetX;
    const targetRingY = bounds.ringY + this.bulbOffsetY;
    const offsetFromCenter = (targetRingX - 480) * s;

    this.player.bulbWorldX = anchorX + offsetFromCenter * this.player.facing;
    this.player.bulbWorldY = this.floorY - (1250 - targetRingY) * s;

    // 4. Smooth Camera Following
    // Center Dr. Flash on screen (target cameraX = player.x - 960)
    const targetCameraX = Math.max(0, Math.min(this.stageWidth - this.width, this.player.x - 960));
    this.cameraX += (targetCameraX - this.cameraX) * 0.12;

    // 5. Power Flash Spot (old floor button removed — player presses F near this spot to fire FLASH!)
    // (Triggered via triggerStage1PowerFlash() on F key)
    if (false && !this.button.isPressed) {
      const btnCenter = this.button.x + this.button.width / 2;
      const btnRadius = 25; // Smaller activation footprint so user can stand near and see/click inspect icon
      if (Math.abs(this.player.x - btnCenter) <= btnRadius) {
        // Trigger Button!
        this.button.isPressed = true;
        this.isPowerOn = true;
        this.audio.playSwitch();

        // Trigger Cartoon "FLASH!" Pop-up
        this.comicFlash.active = true;
        this.comicFlash.timer = 0;
        this.comicFlash.scale = 0;
        this.comicFlash.alpha = 1;
        this.comicFlash.shake = 16;
        this.audio.playFlashImpact();

        // Deplete one battery cell
        this.consumeBattery();

        // Halt player immediately at button position and snap exact coordinates
        this.player.x = btnCenter;
        this.player.isMoving = false;
        this.keys.w = false;
        this.keys.a = false;
        this.anim.currentFrame = 0;

        // Add big spark explosion at button
        this.particles.addSpark(this.button.x + this.button.width / 2, this.floorY - 20, '#e2c340', 25);
        this.particles.addSpark(this.player.bulbWorldX, this.player.bulbWorldY, '#ffffff', 20);

        // Update HUD
        const status = document.getElementById('powerStatus');
        if (status) {
          status.className = 'status-online';
          status.textContent = 'POWER: ONLINE (RESTORED)';
        }

        // Start post-button dialogue after FLASH effect settles a bit
        if (!this.dialogueTriggered.afterButton) {
          setTimeout(() => {
            this.playButtonDialogue();
          }, 1100);
        }
      }
    }

    // 5a. Hokokusho Item Pickup Logic
    if (!this.hokokushoItem.collected) {
      if (Math.abs(this.player.x - this.hokokushoItem.x) < this.hokokushoItem.pickupRadius) {
        this.hokokushoItem.collected = true;
        // Pickup spark
        this.particles.addSpark(this.hokokushoItem.x - this.cameraX, this.floorY - 80, '#e2c340', 15);

        // Play dialogue after pickup
        if (!this.dialogueTriggered.afterHokokusho) {
          setTimeout(() => {
            this.playHokokushoDialogue();
          }, 200);
        }
      }
    }

    // 6. Lighting Illumination Transition (Flicker & Fade In)
    if (this.isPowerOn) {
      if (this.lightProgress < 1.0) {
        this.lightProgress = Math.min(1.0, this.lightProgress + dt * 1.8);
      }
    }

    // 6a. Update Inspect (調べる) Points & Floating Button Position
    this.updateInspectState();

    // 7. Update Comic "FLASH!" Effect
    if (this.comicFlash.active) {
      this.comicFlash.timer += dt;
      this.comicFlash.shake = Math.max(0, this.comicFlash.shake - dt * 25);

      if (this.comicFlash.timer < 0.25) {
        // Elastic Pop-in
        const t = this.comicFlash.timer / 0.25;
        this.comicFlash.scale = this.easeOutBack(t);
      } else if (this.comicFlash.timer > 1.4) {
        // Fade out
        const t = (this.comicFlash.timer - 1.4) / 0.6;
        this.comicFlash.alpha = Math.max(0, 1 - t);
        this.comicFlash.scale = 1.0 + t * 0.2;
        if (this.comicFlash.timer >= this.comicFlash.duration) {
          this.comicFlash.active = false;
        }
      }
    }

    // 8. Exit Door Shutter Logic:
    // When power is on, shutter opens when player approaches the exit door!
    const exitCenterX = this.exit.x + this.exit.width / 2;
    const isNearExit = this.isPowerOn && Math.abs(this.player.x - exitCenterX) < 450;

    // Trigger Shutter SE on opening
    if (isNearExit !== this.exit.wasNear) {
      if (isNearExit) {
        this.audio.playShutterSE();
      }
      this.exit.wasNear = isNearExit;
    }

    // Smooth open animation when near exit
    // Max shutterProgress is 0.88 so the rolled-up shutter bottom/slats remain visible at the top!
    const targetProgress = isNearExit ? 0.88 : 0.0;
    if (this.exit.shutterProgress < targetProgress) {
      this.exit.shutterProgress = Math.min(targetProgress, this.exit.shutterProgress + dt * 1.5);
    } else if (this.exit.shutterProgress > targetProgress) {
      this.exit.shutterProgress = Math.max(targetProgress, this.exit.shutterProgress - dt * 1.8);
    }

    // 9. Stage Clear Condition (Walked into exit while shutter is raised)
    if (this.exit.shutterProgress > 0.6 && this.player.x >= exitCenterX - 30 && !this.isStageClear) {
      this.isStageClear = true;
      try {
        const prev = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0;
        if (1 > prev) localStorage.setItem('flashHeadClearedStage', '1');
      } catch (e) {}
      this.audio.playClearFanfare();
      const overlay = document.getElementById('stageClearOverlay');
      if (overlay) overlay.classList.add('active');
    }

    // 10. Update Radial Stripes Light Effect
    if (this.radialStripes.active) {
      // Continuous rotation
      this.radialStripes.angle += dt * 0.75; // Smooth cinematic rotation

      if (this.radialStripes.state === 'expanding') {
        // "ファ～" smooth expansion from head
        const expandSpeed = 1600;
        this.radialStripes.radius = Math.min(this.radialStripes.maxRadius, this.radialStripes.radius + dt * expandSpeed);
        if (this.radialStripes.radius >= this.radialStripes.maxRadius) {
          this.radialStripes.state = 'rotating';
        }
      } else if (this.radialStripes.state === 'shrinking') {
        // Shrink back into normal circle radius (260)
        const targetRadius = 260;
        const shrinkSpeed = 3200;
        this.radialStripes.radius = Math.max(targetRadius, this.radialStripes.radius - dt * shrinkSpeed);
        if (this.radialStripes.radius <= targetRadius) {
          this.radialStripes.active = false;
          this.radialStripes.state = 'idle';
          this.radialStripes.radius = 0;
          if (this.radialStripes.onShrunkCallback) {
            const cb = this.radialStripes.onShrunkCallback;
            this.radialStripes.onShrunkCallback = null;
            cb();
          }
        }
      }
    }

    // 10. Particles update
    this.particles.update();
  }

  easeOutBack(x) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Camera Shake from Flash Impact
    let shakeX = 0;
    let shakeY = 0;
    if (this.comicFlash.active && this.comicFlash.shake > 0) {
      shakeX = (Math.random() - 0.5) * this.comicFlash.shake;
      shakeY = (Math.random() - 0.5) * this.comicFlash.shake;
    }

    this.ctx.save();
    this.ctx.translate(shakeX, shakeY);

    // 1. Draw Scrolling Laboratory Background (back.png)
    this.drawBackground();

    // 2. Draw Exit 1 (Back Doorway Passage) & Exit 2 (Rolling Shutter)
    this.drawExit();
    // Draw Hokokusho image placed at button position
    this.drawHokokusho();
    // 3. Draw Floor Button / Silhouette + Recharge Stations + A/B Toggle Walls + World Fragment
    this.drawButton();
    this.drawPrototypeGimmicks();

    // 3.5. Draw Inspect (kiken.png) icon BEHIND Dr. Flash
    this.drawInspectIcon();

    // 4. Draw Player (Dr. Flash Walking Animation)
    this.drawPlayer();

    // 5. Draw Particles
    this.particles.draw(this.ctx, this.cameraX);

    // 6. Draw Pitch Darkness & Bulb Light Mask
    this.drawDarknessAndLights();

    // 6.5. Draw White Flash & Comic "FLASH!" Pop-up ABOVE darkness (same as Stages 3-8)
    if (this.comicFlash.active || (this.flashCharge && this.flashCharge.whiteAlpha > 0)) {
      this.drawComicFlash();
    }

    // 7. Draw "しらべる" prompt above active hazard mark + Prototype HUD (FLASH ammo & fragments)
    this.drawInspectPrompt();
    this.drawPrototypeHud();

    this.ctx.restore();
  }

  drawBackground() {
    const ctx = this.ctx;
    const bg = this.assets.back;

    if (bg.complete && bg.naturalWidth > 0) {
      // Draw background shifted by cameraX and stageOffsetY
      const drawW = bg.naturalWidth;
      const drawH = bg.naturalHeight;
      ctx.drawImage(bg, -this.cameraX, this.stageOffsetY, drawW, drawH);
    } else {
      // Dark fallback
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY);
    }
  }

  drawExit() {
    const ctx = this.ctx;
    const ex = this.exit;
    const screenX = ex.x - this.cameraX;
    const screenY = this.floorY - ex.height;

    // シャッターが開いた割合（shutterProgress）に応じて出口の奥から光が溢れ出す
    const openProg = Math.max(0, Math.min(1, ex.shutterProgress));

    // 0. シャッターの奥・内側の眩しい光の空間（開いている隙間を真っ白〜淡い光で満たす）
    // ドア枠・壁（this.floorY）より下に突き出ないよう、底面を this.floorY にピッタリ合わせる
    if (openProg > 0.02) {
      const openHeight = ex.height * openProg;
      const openTop = screenY + (ex.height - openHeight);

      ctx.save();
      // 内側の発光背景
      const doorGrad = ctx.createLinearGradient(screenX, openTop, screenX, this.floorY);
      doorGrad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
      doorGrad.addColorStop(0.35, 'rgba(250, 252, 255, 0.98)');
      doorGrad.addColorStop(0.85, 'rgba(230, 245, 255, 0.95)');
      doorGrad.addColorStop(1, 'rgba(215, 235, 255, 0.92)');

      ctx.fillStyle = doorGrad;
      ctx.fillRect(screenX + 2, openTop, ex.width - 4, this.floorY - openTop);

      // 内側の強いコアグロー
      ctx.shadowColor = 'rgba(220, 240, 255, 0.9)';
      ctx.shadowBlur = 30 * openProg;
      ctx.fillRect(screenX + 8, openTop + 4, ex.width - 16, Math.max(0, this.floorY - openTop - 4));
      ctx.restore();
    }

    // 1. Draw Exit 1 (Back Interior Doorway)
    if (this.assets.exit1.complete && this.assets.exit1.naturalWidth > 0) {
      ctx.drawImage(this.assets.exit1, screenX, screenY, ex.width, ex.height);
    }

    // 2. Draw Exit 2 (Rolling Shutter) rising upwards
    if (this.assets.exit2.complete && this.assets.exit2.naturalWidth > 0) {
      ctx.save();
      // Clip to doorway frame so shutter hides cleanly into ceiling
      ctx.beginPath();
      ctx.rect(screenX, screenY, ex.width, ex.height);
      ctx.clip();

      // Shutter slides up as progress increases
      const shutterOffsetY = -ex.height * ex.shutterProgress;
      ctx.drawImage(this.assets.exit2, screenX, screenY + shutterOffsetY, ex.width, ex.height);

      ctx.restore();
    }

    // 3. シャッター手前・床・部屋側へ拡散する神々しい光芒（ゴッドレイ＆床面ライト）
    if (openProg > 0.05) {
      this.drawExitRays(screenX, screenY, ex.width, ex.height, openProg);
    }
  }

  // 出口から前方・床へ差し込む光のエフェクト（ドア開口部から左斜め前方へ一直線に広がる光）
  drawExitRays(screenX, screenY, width, height, openProg) {
    const ctx = this.ctx;
    ctx.save();

    const openHeight = height * openProg;
    const doorBottom = this.floorY;
    // シャッター下端の位置（光の射出元の天頂）
    const doorTop = screenY + (height - openHeight);

    // ドア開口部の座標
    const doorTopLeft = screenX;
    const doorTopRight = screenX + width;
    const doorBottomLeft = screenX;
    const doorBottomRight = screenX + width;

    // 出口から部屋の手前・左側へ伸びる光の台形の投射先
    // ※床面ぴったり（doorBottom）から手前に向けて広げる（床下に突き抜けないようにする）
    const spreadX = 420 * openProg; // 床面での左方向への光の伸び
    const rayFloorLeft = screenX - spreadX;

    // 1. 出口から射出されるシャープで美しい光の台形ビーム（床面 doorBottom に正確に接地）
    const beamGrad = ctx.createLinearGradient(doorTopRight, doorTop, rayFloorLeft, doorBottom);
    beamGrad.addColorStop(0, `rgba(255, 255, 255, ${0.85 * openProg})`);
    beamGrad.addColorStop(0.25, `rgba(240, 248, 255, ${0.65 * openProg})`);
    beamGrad.addColorStop(0.65, `rgba(215, 238, 255, ${0.35 * openProg})`);
    beamGrad.addColorStop(1, 'rgba(190, 225, 255, 0.0)');

    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(doorTopLeft, doorTop);
    ctx.lineTo(rayFloorLeft, doorBottom);
    ctx.lineTo(doorBottomRight, doorBottom);
    ctx.lineTo(doorTopRight, doorTop);
    ctx.closePath();
    ctx.fill();

    // 2. 床面での光の接地・強い反射（ドア足元から床面へのグラデーション）
    const floorSpotGrad = ctx.createLinearGradient(screenX, doorBottom, rayFloorLeft, doorBottom);
    floorSpotGrad.addColorStop(0, `rgba(255, 255, 255, ${0.70 * openProg})`);
    floorSpotGrad.addColorStop(0.5, `rgba(225, 242, 255, ${0.35 * openProg})`);
    floorSpotGrad.addColorStop(1, 'rgba(200, 230, 255, 0.0)');

    ctx.fillStyle = floorSpotGrad;
    ctx.beginPath();
    ctx.moveTo(doorBottomLeft, doorBottom);
    ctx.lineTo(rayFloorLeft, doorBottom);
    ctx.lineTo(doorBottomRight, doorBottom);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  triggerStage1PowerFlash() {
    if (this.button.isPressed) return;
    const btnCenter = this.button.x + this.button.width / 2;
    this.button.isPressed = true;
    this.isPowerOn = true;
    this.audio.playSwitch();

    this.comicFlash.active = true;
    this.comicFlash.timer = 0;
    this.comicFlash.scale = 0;
    this.comicFlash.alpha = 1;
    this.comicFlash.shake = 16;
    this.audio.playFlashImpact();

    this.consumeBattery();

    this.player.isMoving = false;
    this.keys.w = false;
    this.keys.a = false;
    this.anim.currentFrame = 0;

    this.particles.addSpark(btnCenter, this.floorY - 20, '#e2c340', 25);
    this.particles.addSpark(this.player.bulbWorldX, this.player.bulbWorldY, '#ffffff', 20);

    const status = document.getElementById('powerStatus');
    if (status) {
      status.className = 'status-online';
      status.textContent = 'POWER: ONLINE (RESTORED)';
    }

    setTimeout(() => {
      if (!this.dialogueTriggered.button) {
        this.dialogueTriggered.button = true;
        this.playPostButtonDialogue();
      }
    }, 1100);
  }

  drawButton() {
    // Removed silhouette & old floor button
  }

  drawPrototypeGimmicks() {
    const ctx = this.ctx;
    const t = performance.now() * 0.004;

    // 1. Recharge Stations
    for (const rs of this.rechargeStations) {
      const sx = rs.x - this.cameraX;
      if (sx < -200 || sx > this.width + 200) continue;
      const pulse = 0.65 + 0.35 * Math.sin(t * 1.4);
      ctx.save();
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.fillRect(sx - rs.w / 2, this.floorY - 22, rs.w, 22);
      ctx.strokeRect(sx - rs.w / 2, this.floorY - 22, rs.w, 22);
      // Upward energy glow
      const g = ctx.createLinearGradient(sx, this.floorY - 22, sx, this.floorY - 170);
      g.addColorStop(0, `rgba(56, 189, 248, ${0.42 * pulse})`);
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(sx - rs.w / 2 + 8, this.floorY - 170, rs.w - 16, 148);
      ctx.fillStyle = '#e0f2fe';
      ctx.font = '900 18px "Hiragino Kaku Gothic ProN", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ 充電スポット', sx, this.floorY - 34);
      ctx.restore();
    }

    // 2. Mechanical Light-Sensor Switch Boxes (OFF = dark / ON = glowing mint-green + dashed signal line)
    if (this.switchBoxes) {
      for (const sb of this.switchBoxes) {
        const sx = sb.x - this.cameraX;
        const tx = sb.targetX - this.cameraX;
        if (sx < -200 || sx > this.width + 200) continue;
        const isLit = this.toggleState === 1;
        ctx.save();

        // Outer metallic housing (bright white outline when Dr. Flash is nearby!)
        const isNear = Math.abs(this.player.x - sb.x) <= 260;
        if (isNear) {
          ctx.save();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 7;
          ctx.shadowColor = '#ffffff';
          ctx.shadowBlur = 20;
          ctx.strokeRect(sx - 58, sb.y - 66, 116, 132);
          ctx.restore();
        }
        ctx.fillStyle = '#a89f91';
        ctx.strokeStyle = isNear ? '#ffffff' : '#334155';
        ctx.lineWidth = 4;
        ctx.fillRect(sx - 54, sb.y - 62, 108, 124);
        ctx.strokeRect(sx - 54, sb.y - 62, 108, 124);

        // Inner dark octagonal recess + glowing mint-green rim when ON
        ctx.fillStyle = isLit ? '#1e3a34' : '#1e293b';
        ctx.strokeStyle = isLit ? '#6ee7b7' : '#475569';
        ctx.lineWidth = isLit ? 5 : 3;
        if (isLit) { ctx.shadowColor = '#6ee7b7'; ctx.shadowBlur = 22; }
        ctx.beginPath();
        ctx.roundRect(sx - 40, sb.y - 44, 80, 88, 14);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Circular sensor lens
        ctx.fillStyle = isLit ? '#f8fafc' : '#475569';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(sx, sb.y - 12, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Status bar below lens
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(sx - 30, sb.y + 18, 60, 18, 6);
        ctx.fill();
        ctx.fillStyle = isLit ? '#ef4444' : '#475569';
        ctx.font = '900 11px "Impact", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isLit ? 'ON' : 'OFF', sx, sb.y + 31);
        ctx.restore();
      }
    }

    // 3. A/B FLASH Toggle Walls
    for (const w of this.toggleWalls) {
      const sx = w.x - this.cameraX;
      if (sx < -150 || sx > this.width + 150) continue;
      const isOn = (w.group === 'A' && this.toggleState === 0) || (w.group === 'B' && this.toggleState === 1);
      const col = w.group === 'A' ? '#e2c340' : '#38bdf8';
      const wallTop = 210;
      const wallH = this.floorY - wallTop;
      ctx.save();
      if (isOn) {
        ctx.fillStyle = w.group === 'A' ? 'rgba(226, 195, 64, 0.32)' : 'rgba(56, 189, 248, 0.32)';
        ctx.strokeStyle = col;
        ctx.lineWidth = 5;
        ctx.fillRect(sx - w.w / 2, wallTop, w.w, wallH);
        ctx.strokeRect(sx - w.w / 2, wallTop, w.w, wallH);
        // Diagonal stripes
        ctx.fillStyle = col;
        ctx.font = '900 30px "Impact", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(w.group, sx, wallTop + wallH / 2);
      } else {
        ctx.setLineDash([12, 10]);
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.32;
        ctx.lineWidth = 3;
        ctx.strokeRect(sx - w.w / 2, wallTop, w.w, wallH);
        ctx.fillStyle = col;
        ctx.font = '900 22px "Impact", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('OFF', sx, wallTop + wallH / 2);
      }
      ctx.restore();
    }

    // 3. World Report Fragment (parts/houkokusho_kakera.png)
    if (this.worldFragment && !this.worldFragment.collected) {
      const fx = this.worldFragment.x - this.cameraX;
      if (fx > -120 && fx < this.width + 120) {
        const fy = this.floorY - 115 + Math.sin(t * 1.5) * 10;
        ctx.save();
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 18;
        if (this.kakeraImg && this.kakeraImg.complete && this.kakeraImg.naturalWidth > 0) {
          const kh = 76;
          const kw = kh * (this.kakeraImg.naturalWidth / this.kakeraImg.naturalHeight);
          ctx.drawImage(this.kakeraImg, fx - kw / 2, fy - kh / 2, kw, kh);
        } else {
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(fx - 20, fy - 26, 40, 52);
        }
        ctx.restore();
      }
    }
  }

  drawPrototypeHud() {
    const ctx = this.ctx;
    ctx.save();
    // Top-right compact badge: FLASH Ammo (⚡⚡⚡⚡)
    const x = this.width - 340, y = 152, w = 310, h = 50;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.strokeStyle = this.flashAmmo.emptyWarnTimer > 0 ? '#ef4444' : 'rgba(226, 195, 64, 0.65)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 12);
    ctx.fill();
    ctx.stroke();

    ctx.font = '900 20px "Hiragino Kaku Gothic ProN", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('FLASH残量:', x + 16, y + 32);
    for (let i = 0; i < this.flashAmmo.max; i++) {
      ctx.fillStyle = i < this.flashAmmo.current ? '#facc15' : '#334155';
      ctx.fillText('⚡', x + 142 + i * 36, y + 32);
    }

    if (this.flashAmmo.emptyWarnTimer > 0) {
      ctx.fillStyle = '#ef4444';
      ctx.font = '900 22px "Hiragino Kaku Gothic ProN", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('⚡ 残量ゼロ！ 充電スポットへ戻ろう！', this.width / 2, 235);
    }

    if (this.reportFragments.toastTimer > 0) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeStyle = '#e2c340';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(this.width / 2 - 270, 215, 540, 52, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = '900 22px "Hiragino Kaku Gothic ProN", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(this.reportFragments.toastText, this.width / 2, 249);
    }
    ctx.restore();
  }

  _unusedDrawButton() {
    const ctx = this.ctx;
    const btn = this.button;
    const screenX = btn.x - this.cameraX;

    if (!btn.isPressed) {
      // button1.png (Up, PUSH: protruding ~65px from ground)
      const h = btn.height1;
      const screenY = this.floorY - 65;
      if (this.assets.button1.complete && this.assets.button1.naturalWidth > 0) {
        ctx.drawImage(this.assets.button1, screenX, screenY, btn.width, h);
      }
    } else {
      // button2.png (Down, Pressed: protruding ~32px from ground)
      const h = btn.height2;
      const screenY = this.floorY - 32;
      if (this.assets.button2.complete && this.assets.button2.naturalWidth > 0) {
        ctx.drawImage(this.assets.button2, screenX, screenY, btn.width, h);
      }
    }
  }

  drawHokokusho() {
    if (this.hokokushoItem.collected) return;
    const ctx = this.ctx;
    const img = this.assets.hokokusho;
    if (!img || !(img.complete && img.naturalWidth > 0)) return;

    // Slightly larger pickup item
    const drawH = 110;
    const drawW = img.naturalWidth * (drawH / img.naturalHeight);

    // Bob up and down gently
    const bob = Math.sin(performance.now() / 400) * 5;

    const screenX = this.hokokushoItem.x - this.cameraX - drawW / 2;
    const screenY = this.floorY - drawH - 15 + bob;

    // Draw item clearly without glow
    ctx.drawImage(img, screenX, screenY, drawW, drawH);
  }

  drawPlayer() {
    const ctx = this.ctx;
    const s = this.charScale;
    const frameIdx = this.anim.currentFrame;
    const baseSprite = this.walkSprites[frameIdx];
    const hasHone = this.honeTimer > 0 && this.honeImg && this.honeImg.complete && this.honeImg.naturalWidth > 0;
    const honeAlpha = hasHone ? Math.min(1, this.honeTimer / 0.25) : 0;
    const jitterX = (hasHone && this.honeTimer > 0.35) ? (Math.random() - 0.5) * 10 : 0;
    const jitterY = (hasHone && this.honeTimer > 0.35) ? (Math.random() - 0.5) * 6 : 0;

    const screenAnchorX = this.player.x - this.cameraX + jitterX;
    const drawH = 1280 * s;
    const drawW = 960 * s;
    const originX = 480 * s;
    const originY = 1250 * s;

    ctx.save();
    ctx.translate(screenAnchorX, this.floorY + jitterY);
    ctx.scale(this.player.facing, 1);

    if (honeAlpha < 1) {
      if (baseSprite && baseSprite.complete && baseSprite.naturalWidth > 0) {
        ctx.drawImage(baseSprite, -originX, -originY, drawW, drawH);
      } else {
        ctx.fillStyle = '#f6e05e';
        ctx.fillRect(-25, -120, 50, 120);
      }
    }
    if (hasHone && honeAlpha > 0) {
      const hW = drawH * (this.honeImg.naturalWidth / this.honeImg.naturalHeight);
      ctx.globalAlpha = honeAlpha;
      ctx.drawImage(this.honeImg, -hW / 2, -originY, hW, drawH);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  drawDarknessAndLights() {
    const ctx = this.ctx;
    const p = this.player;

    const headScreenX = p.bulbWorldX - this.cameraX;
    const headScreenY = p.bulbWorldY;

    // Dark mask canvas
    const darkCanvas = document.createElement('canvas');
    darkCanvas.width = this.width;
    darkCanvas.height = this.height;
    const dctx = darkCanvas.getContext('2d');

    // How dark is the room?
    // Before switch: 0.88 (moderately dark, matching stage 2). After switch: fades to 0.0 (full light)
    const darknessLevel = Math.max(0, 0.88 * (1.0 - this.lightProgress));

    if (darknessLevel > 0.01) {
      dctx.fillStyle = `rgba(5, 8, 16, ${darknessLevel})`;
      dctx.fillRect(0, 0, this.width, this.height);

      if (this.radialStripes.active) {
        // Special Radial Stripes Cutout centered on head
        const rs = this.radialStripes;
        const totalSlices = rs.stripesCount * 2;
        const sliceAngle = (Math.PI * 2) / totalSlices;

        dctx.globalCompositeOperation = 'destination-out';

        // 1. Bright rays (carve out 80% transparent so background shows through clearly with golden warmth)
        dctx.fillStyle = 'rgba(0, 0, 0, 0.88)';
        for (let i = 0; i < totalSlices; i += 2) {
          const startAngle = rs.angle + i * sliceAngle;
          const endAngle = startAngle + sliceAngle;
          dctx.beginPath();
          dctx.moveTo(headScreenX, headScreenY);
          dctx.arc(headScreenX, headScreenY, rs.radius, startAngle, endAngle);
          dctx.closePath();
          dctx.fill();
        }

        // 2. Dim / shadow rays (carve out 35% so it looks slightly darker shadow behind, partially visible)
        dctx.fillStyle = 'rgba(0, 0, 0, 0.40)';
        for (let i = 1; i < totalSlices; i += 2) {
          const startAngle = rs.angle + i * sliceAngle;
          const endAngle = startAngle + sliceAngle;
          dctx.beginPath();
          dctx.moveTo(headScreenX, headScreenY);
          dctx.arc(headScreenX, headScreenY, rs.radius, startAngle, endAngle);
          dctx.closePath();
          dctx.fill();
        }

        // Inner core circle cutout (head area stays 100% visible)
        dctx.fillStyle = 'rgba(0, 0, 0, 1.0)';
        dctx.beginPath();
        dctx.arc(headScreenX, headScreenY, Math.min(260, rs.radius), 0, Math.PI * 2);
        dctx.fill();
      } else {
        // Standard Circle Light Cutout (Carve out Dr. Flash's head lightbulb circle: slightly smaller, lowered, with a subtle soft edge)
        const pulse = Math.sin(p.glowPulse) * 0.05;
        const boostExtra = this.headGlowBoost * 240;
        const bulbRadius = 210 + pulse * 12 + boostExtra;

        dctx.globalCompositeOperation = 'destination-out';
        
        // 外周のぼかし（中心〜75%は完全透過、外側25%にかけて滑らかにフェード）
        const grad = dctx.createRadialGradient(
          headScreenX, headScreenY, bulbRadius * 0.72,
          headScreenX, headScreenY, bulbRadius
        );
        grad.addColorStop(0, 'rgba(0, 0, 0, 1.0)');
        grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.96)');
        grad.addColorStop(0.85, 'rgba(0, 0, 0, 0.65)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');

        dctx.fillStyle = grad;
        dctx.beginPath();
        dctx.arc(headScreenX, headScreenY, bulbRadius, 0, Math.PI * 2);
        dctx.fill();
      }

      // 3. 出口シャッターが開いている場合、暗闇マスクからも出口開口部および光の拡散エリアを切り抜く
      if (this.exit.shutterProgress > 0.02) {
        const ex = this.exit;
        const screenX = ex.x - this.cameraX;
        const openProg = this.exit.shutterProgress;
        const openHeight = ex.height * openProg;
        const openTop = this.floorY - openHeight;

        dctx.globalCompositeOperation = 'destination-out';

        // 出口開口部を完全透過（100%明るい）
        dctx.fillStyle = '#000000';
        dctx.fillRect(screenX, openTop, ex.width, openHeight + 10);

        // 出口手前・床面への光芒の透過グラデーション
        const exitLightFade = dctx.createRadialGradient(
          screenX + ex.width * 0.4, this.floorY - openHeight * 0.4,
          openHeight * 0.3,
          screenX + ex.width * 0.4, this.floorY - openHeight * 0.3,
          ex.width * 1.6
        );
        exitLightFade.addColorStop(0, 'rgba(0, 0, 0, 0.95)');
        exitLightFade.addColorStop(0.5, 'rgba(0, 0, 0, 0.6)');
        exitLightFade.addColorStop(1, 'rgba(0, 0, 0, 0)');
        dctx.fillStyle = exitLightFade;
        dctx.fillRect(screenX - 350 * openProg, this.floorY - ex.height - 50, ex.width + 450 * openProg, ex.height + 120);
      }

      // Render darkness mask onto main canvas
      ctx.drawImage(darkCanvas, 0, 0);
    }
  }

  drawComicFlash() {
    const ctx = this.ctx;
    const cf = this.comicFlash;
    const img = this.assets.flashText;

    if (!img || !img.complete || img.naturalWidth <= 0) return;

    ctx.save();
    ctx.globalAlpha = cf.alpha;

    // Exact same positioning as Stages 3-8 so arched "FLASH!" bursts cleanly above & right of Dr. Flash's head
    const drawW = 540;
    const drawH = drawW * (img.naturalHeight / img.naturalWidth);

    const hx = (this.player.bulbWorldX || this.player.x) - this.cameraX;
    const hy = this.player.bulbWorldY || (this.floorY - 360);
    const targetCenterX = Math.max(drawW / 2 + 24, Math.min(this.width - drawW / 2 - 24, hx + 185));
    const targetCenterY = Math.max(drawH / 2 + 120, hy - 150);

    // Brief full-screen white flash burst
    if (this.flashCharge && this.flashCharge.whiteAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = this.flashCharge.whiteAlpha;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    ctx.save();
    ctx.translate(targetCenterX, targetCenterY);
    ctx.scale(cf.scale, cf.scale);
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();

    ctx.restore();
  }

  drawStarburst(ctx, cx, cy, outerRadius, innerRadius, points, color1, color2) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const angle = (i * Math.PI) / points - Math.PI / 2;
      const r = i % 2 === 0 ? outerRadius : innerRadius;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();

    // Radial burst gradient
    const grad = ctx.createRadialGradient(cx, cy, innerRadius * 0.3, cx, cy, outerRadius);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.4, color1);
    grad.addColorStop(1, color2);
    ctx.fillStyle = grad;

    ctx.shadowBlur = 35;
    ctx.shadowColor = color1;
    ctx.fill();

    // Dark comic outline on starburst
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 12;
    ctx.stroke();

    ctx.restore();
  }

  loop(timestamp) {
    const dt = Math.min(0.1, (timestamp - this.lastTime) / 1000);
    this.lastTime = timestamp;

    this.update(dt);
    this.draw();

    requestAnimationFrame((t) => this.loop(t));
  }
}

// Start Game on page load
window.addEventListener('DOMContentLoaded', () => {
  window.game = new Game();
});
