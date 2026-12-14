try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 2 [一次運動野: 基本アクション・鏡の反射パズル]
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

  setBgmVolume(v) {
    this.bgmVolume = Math.max(0, Math.min(1, v));
    this.bgm.volume = this.bgmVolume;
  }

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

  playMirrorClick() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16 * this.seVolume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.12);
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
      osc.connect(gain); gain.connect(this.ctx.destination);
      osc.start(now); osc.stop(now + 0.1);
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

class Stage2Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.audio = new AudioController();
    this.width = 1920;
    this.height = 1080;

    // Load user-created parts from ../parts/ (never recreating existing parts)
    this.assets = {
      floor: this.loadImage(PARTS + 'floor.png'),
      doorEntrance: this.loadImage(PARTS + 'door_entrance.png'),
      exit1: this.loadImage(PARTS + 'exit1.png'),
      exit2: this.loadImage(PARTS + 'exit2.png'),
      breakerBox: this.loadImage(PARTS + 'breaker_box.png'),
      solarPanelOff: this.loadImage(PARTS + 'solar_panel_off.png'),
      ceilingLightOff: this.loadImage(PARTS + 'ceiling_light_off.png'),
      ceilingLightOn: this.loadImage(PARTS + 'ceiling_light_on.png'),
      tankMonster1: this.loadImage(PARTS + 'tank_monster_1.png'),
      machine1: this.loadImage(PARTS + 'machine1_front.png'),
      machine2: this.loadImage(PARTS + 'machine2.png'),
      deskLab: this.loadImage(PARTS + 'desk_lab.png'),
      whiteboard: this.loadImage(PARTS + 'wall_whiteboard.png'),
      window: this.loadImage(PARTS + 'wall_window.png'),
      cautionSign: this.loadImage(PARTS + 'wall_sign_caution.png'),
      cable1: this.loadImage(PARTS + 'Cable1.png'),
      cable2: this.loadImage(PARTS + 'Cable2.png'),
      pipeYellow1: this.loadImage(PARTS + 'pipe_yellow1.png'),
      pipeYellow3: this.loadImage(PARTS + 'pipe_yellow3.png'),
      pipeBlack1: this.loadImage(PARTS + 'pipe_black1.png'),
      pipeWhite: this.loadImage(PARTS + 'pipe_white.png'),
      // Shared Stage 1 UI assets
      kiken: this.loadImage(S1 + 'stage_1/kiken.png'),
      hokokusho: this.loadImage(S1 + 'stage_1/hokokusho.png'),
      messageBox2: this.loadImage(S1 + 'stage_1/message_box_2.png'),
      miniGame1: this.loadImage(S1 + 'stage_1/mini_game1.png'),
      miniGame2: this.loadImage(S1 + 'stage_1/mini_game2.png'),
      miniGame4: this.loadImage(S1 + 'stage_1/mini_game4.png'),
      charge1: this.loadImage(S1 + 'stage_1/charge1.png'),
      charge2: this.loadImage(S1 + 'stage_1/charge2.png'),
      mouseUI: this.loadImage(S1 + 'stage_1/mouse.png'),
      miniGameClear: this.loadImage(S1 + 'stage_1/mini_game_clear.png'),
      help1: this.loadImage(S1 + 'stage_1/help1.png'),
      help2: this.loadImage(S1 + 'stage_1/help2.png'),
      help3: this.loadImage(S1 + 'stage_1/help3.png')
    };

    this.walkSprites = [];
    for (let i = 1; i <= 8; i++) {
      this.walkSprites.push(this.loadImage(`${S1}flash_walk/flash_${i}.png`));
    }

    this.frameBounds = [
      { ringX: 503.3, ringY: 196.0 }, { ringX: 489.8, ringY: 242.0 },
      { ringX: 485.3, ringY: 210.0 }, { ringX: 495.4, ringY: 182.6 },
      { ringX: 499.9, ringY: 201.0 }, { ringX: 489.8, ringY: 242.0 },
      { ringX: 489.8, ringY: 242.0 }, { ringX: 491.4, ringY: 208.6 }
    ];
    this.bulbOffsetX = 40;
    this.bulbOffsetY = 55;

    // Geometry
    this.stageWidth = 4800;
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
    this.setupMinigameModal();
    this.setupClear();
    this.updateBatteryUI();
    this.updateGoalHud();

    this.lastTime = performance.now();
    this.startStage();
    requestAnimationFrame((t) => this.loop(t));
  }

  loadImage(src) {
    const img = new Image();
    img.src = src;
    return img;
  }

  initState() {
    this.player = { x: 260, speed: 5.5, facing: 1, isMoving: false, wasMoving: false, bulbWorldX: 0, bulbWorldY: 0, glowPulse: 0 };
    this.anim = { fps: 9, timer: 0, frame: 0 };
    this.cameraX = 0;
    this.flashCharge = { holding: false, keyLocked: false, value: 0, whiteAlpha: 0 };
    this.honeImg = new Image();
    this.honeImg.src = '../hone.png';
    this.honeTimer = 0;
    this.kakeraImg = new Image();
    this.kakeraImg.src = '../parts/houkokusho_kakera.png';
    // New Prototype Systems: FLASH Ammo Limit (4), Recharge Stations, A/B Toggle Walls + Sensor Switch Box, Light-Link Nodes, Report Fragments (4)
    this.flashAmmo = { current: 4, max: 4, emptyWarnTimer: 0 };
    this.toggleState = 0; // 0: A=ON / B=OFF, 1: A=OFF / B=ON
    this.toggleWalls = [
      { x: 1320, w: 64, group: 'A' },
      { x: 2150, w: 64, group: 'B' },
      { x: 3180, w: 64, group: 'A' }
    ];
    this.switchBoxes = [
      { x: 1140, y: 660, targetX: 1320, targetY: 660 },
      { x: 1970, y: 660, targetX: 2150, targetY: 660 }
    ];
    this.togglePlatforms = [
      { x: 2560, y: 760, w: 220, h: 28, group: 'A' }
    ];
    this.rechargeStations = [
      { x: 520, w: 140, cooldown: 0 },
      { x: 2420, w: 140, cooldown: 0 }
    ];
    this.lightNodes = [
      { x: 1620, y: 470, lit: false },
      { x: 2880, y: 470, lit: false }
    ];
    this.worldFragment = { x: 2660, collected: false };
    this.reportFragments = { count: 0, total: 4, toastText: '', toastTimer: 0 };

    // Breaker (#e2c340 movable levers on parts/breaker_box.png)
    this.breaker = {
      x: 840,
      y: 590,
      w: 175,
      h: 187,
      isOn: false,
      leverProgress: 0 // 0 = down (OFF), 1 = up (ON)
    };

    // Light emitter nozzle on parts/machine2.png
    this.emitter = { x: 1620, y: 650 };

    // 2 Rotatable Mirrors + 1 Fixed Ceiling Relay Mirror -> Target Solar Panel (parts/solar_panel_off.png)
    this.mirrors = [
      { id: 'mirrorA', name: '鏡 A', x: 2240, y: 650, state: 0, correctState: 1 },
      { id: 'mirrorB', name: '鏡 B', x: 3020, y: 650, state: 0, correctState: 2 }
    ];
    this.ceilingRelay = { x: 2630, y: 245 };
    this.solarTarget = { x: 3650, y: 310, w: 320, h: 160, charge: 0 };

    this.isPowerOn = false;
    this.poweringUp = false;
    this.lightProgress = 0;
    this.exit = { x: 4240, width: 488 * this.exitScale, height: 805 * this.exitScale, shutterProgress: 0, wasNear: false };
    this.report = { x: 3960, visible: false, collected: false };

    this.busy = false;
    this.isStageClear = false;
    this.stageReady = false;
    this.activeInspectTarget = null;
    this.activeMirrorTarget = null;
    this.monsterTalkDone = false;

    // 3 Task / Inspect points using completed Stage 1 minigame panels
    this.inspectPoints = [
      {
        id: 'breaker_task',
        x: 840,
        y: 590,
        radius: 230,
        name: 'ブレーカー箱',
        taskType: 'charge',
        completed: false,
        text: 'マシンの<ruby>電源<rt>でんげん</rt></ruby>が<ruby>入<rt>はい</rt></ruby>ったぞ。<ruby>右<rt>みぎ</rt></ruby>の<ruby>投光装置<rt>とうこうそうち</rt></ruby>から<ruby>光<rt>ひかり</rt></ruby>が<ruby>放<rt>はな</rt></ruby>たれたな。なにか<ruby>反射<rt>はんしゃ</rt></ruby>してないか...？あれは...<ruby>鏡<rt>かがみ</rt></ruby>か？',
        en: 'The machine is powered on! Light is beaming from the projector on the right. Is something reflecting it... a mirror?',
        tachie: 'niyari'
      },
      {
        id: 'monster_tank_task',
        x: 1120,
        y: 620,
        radius: 210,
        name: '化け物入りの水槽',
        taskType: 'bubble',
        completed: false,
        text: '<ruby>薄気味悪<rt>うすきみわる</rt></ruby>い<ruby>怪物<rt>かいぶつ</rt></ruby>にしか<ruby>見<rt>み</rt></ruby>えないな。まったく、なんなんだ？こんな<ruby>研究<rt>けんきゅう</rt></ruby>した<ruby>覚<rt>おぼ</rt></ruby>えはないが...',
        en: 'It only looks like a creepy monster to me. What on earth is this? I have no memory of researching anything like this...',
        tachie: 'komari'
      },
      {
        id: 'motor_machine_task',
        x: 3440,
        y: 650,
        radius: 220,
        name: '光のしかけ',
        taskType: 'signal',
        completed: false,
        text: 'なるほど！2<ruby>枚<rt>まい</rt></ruby>の<ruby>鏡<rt>かがみ</rt></ruby>をうまく<ruby>向<rt>む</rt></ruby>けて、<ruby>右上<rt>みぎうえ</rt></ruby>のソーラーパネルに<ruby>光<rt>ひかり</rt></ruby>を<ruby>届<rt>とど</rt></ruby>ければ<ruby>電気<rt>でんき</rt></ruby>がつくんだな！',
        en: 'Aha! Aim the two mirrors so the light bounces into the solar panel up right!',
        tachie: 'metumuri'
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
          { text: 'ここも<ruby>電気<rt>でんき</rt></ruby>が<ruby>落<rt>お</rt></ruby>ちているな……コードもあちこち<ruby>切<rt>き</rt></ruby>れているようだ', en: 'The power is out here too... and cables are severed all over the place.', tachie: 'ikari1' },
          { text: 'ひとまず、<ruby>壁<rt>かべ</rt></ruby>のスイッチを<ruby>押<rt>お</rt></ruby>してみよう', en: 'For now, let us try pressing the wall switch.', tachie: 'metumuri' }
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
      el.textContent = this.report.collected
        ? '通電完了！右端の出口シャッターから次の区画へ進め'
        : '通電完了！報告書②を拾って右端の出口へ向かえ';
    } else if (!this.breaker.isOn) {
      el.textContent = '壁のスイッチを調べて電気を通してみよう！';
    } else {
      el.textContent = '通電させるために反射を利用しよう！';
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
    if (this.dialogue && this.dialogue.typingTimer) {
      clearInterval(this.dialogue.typingTimer);
      this.dialogue.typingTimer = null;
    }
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

    if (!jpSpans.length && !enSpans.length) {
      if (hintEl) hintEl.classList.remove('typing');
      return;
    }
    this.dialogue.isTyping = true;
    if (hintEl) hintEl.classList.add('typing');

    let jpIdx = 0, enIdx = 0, lastSound = 0;
    const totalJp = Math.max(1, jpSpans.length);
    const totalEn = enSpans.length;
    const silent = /^[\s　、。,.…・!！?？「」『』（）()【】\-ー]+$/;

    const step = () => {
      if (!this.dialogue.active || !this.dialogue.isTyping) { this.stopTypewriter(); return; }
      if (jpIdx < jpSpans.length) {
        const cur = jpSpans[jpIdx++];
        cur.el.classList.add('shown');
        const now = performance.now();
        if (!silent.test(cur.char) && now - lastSound >= 85) {
          this.audio.play('messageShow');
          lastSound = now;
        }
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
    if (isUserAdvance && this.dialogue.isTyping) {
      this.audio.init();
      this.finishTypewriter();
      return;
    }
    if (isUserAdvance) {
      this.audio.init();
      this.audio.play('dialogueNext');
    }
    this.dialogue.index++;
    if (this.dialogue.index >= this.dialogue.queue.length) {
      this.stopTypewriter();
      this.dialogue.active = false;
      document.getElementById('dialogueContainer').classList.add('hidden');
      const cb = this.dialogue.onComplete;
      this.dialogue.onComplete = null;
      if (cb) cb();
      return;
    }
    const item = this.dialogue.queue[this.dialogue.index];
    const bgImg = document.querySelector('#dialogueBox .dialogue-bg-img');
    if (bgImg) {
      const useInfoBox = item.box === 'info' || item.speaker === 'SYSTEM';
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

      if (this.dialogue.active && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        this.advanceDialogue();
        return;
      }

      const rzOv = document.getElementById('reportZoomOverlay');
      if (rzOv && rzOv.classList.contains('active')) {
        if (e.key.toLowerCase() === 'e' || e.code === 'Escape') {
          e.preventDefault();
          rzOv.classList.remove('active');
          rzOv.style.display = 'none';
        }
        return;
      }

      if (this.minigameActive || this.busy || this.isStageClear) return;

      // Hold F to charge FLASH! (powers breaker when nearby, or sends light through aligned mirrors!)
      if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        if (!e.repeat && !this.flashCharge.holding && !this.flashCharge.keyLocked) {
          this.startFlashCharge();
        }
        return;
      }

      // Rotate mirror (Space only) or trigger inspect
      if (e.code === 'Space' && this.activeMirrorTarget) {
        e.preventDefault();
        this.rotateMirror(this.activeMirrorTarget);
        return;
      }
      if ((e.code === 'Space' || e.code === 'Enter' || e.key.toLowerCase() === 'e') && this.activeInspectTarget) {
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

    window.addEventListener('click', (e) => {
      if (e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay, #minigameModalOverlay')) return;
      if (this.dialogue.active) this.advanceDialogue();
    });

    const getHitAction = (clientX, clientY) => {
      if (this.dialogue.active || this.minigameActive || this.busy || this.isStageClear) return null;
      const rect = this.canvas.getBoundingClientRect();
      const cx = (clientX - rect.left) * (this.width / rect.width);
      const cy = (clientY - rect.top) * (this.height / rect.height);

      if (this.activeMirrorTarget) {
        const mx = this.activeMirrorTarget.x - this.cameraX;
        const my = this.activeMirrorTarget.y;
        if (Math.hypot(cx - mx, cy - my) < 150 || Math.hypot(cx - mx, cy - (my - 140)) < 110) {
          return { type: 'mirror', target: this.activeMirrorTarget };
        }
      }
      if (this.activeInspectTarget) {
        const tx = this.activeInspectTarget.x - this.cameraX;
        const ty = this.activeInspectTarget.y;
        const dx = Math.abs(cx - tx);
        if (Math.hypot(cx - tx, cy - ty) < 140 || Math.hypot(cx - tx, cy - (ty - 76)) < 110 || (dx < 145 && cy >= (ty - 140) && cy <= (this.floorY + 40))) {
          return { type: 'inspect', target: this.activeInspectTarget };
        }
      }
      return null;
    };

    window.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('#headerBtnMenu, #headerBtnHelp, #headerBtnItem, #menuModalOverlay, #helpModalOverlay, #itemModalOverlay, #stageClearOverlay, #minigameModalOverlay')) return;
      const hit = getHitAction(e.clientX, e.clientY);
      if (!hit) return;
      e.stopPropagation();
      if (hit.type === 'mirror') this.rotateMirror(hit.target);
      else if (hit.type === 'inspect') this.triggerInspect();
    }, true);

    this.canvas.addEventListener('pointermove', (e) => {
      this.canvas.style.cursor = getHitAction(e.clientX, e.clientY) ? 'pointer' : 'default';
    });
  }

  setupHelp() {
    const btn = document.getElementById('headerBtnHelp');
    const ov = document.getElementById('helpModalOverlay');
    const card = document.getElementById('helpModalCard');
    const img = document.getElementById('helpModalImg');
    const prev = document.getElementById('helpBtnPrev');
    const next = document.getElementById('helpBtnNext');
    const close = document.getElementById('helpBtnClose');
    const ind = document.getElementById('helpPageIndicator');
    const pages = [S1 + 'stage_1/help1.png', S1 + 'stage_1/help2.png', S1 + 'stage_1/help3.png'];
    let idx = 0;

    const render = () => {
      if (img) img.src = pages[idx];
      if (ind) ind.textContent = `${idx + 1} / ${pages.length}`;
    };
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

  setupItem() {
    const ov = document.getElementById('itemModalOverlay');
    document.getElementById('headerBtnItem').addEventListener('click', () => {
      document.getElementById('itemCardReport2').classList.toggle('locked', !this.report.collected);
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
  }

  setupClear() {
    document.getElementById('clearBtnReset').addEventListener('click', () => this.resetStage());
    document.getElementById('clearBtnNext').addEventListener('click', () => {
      window.location.href = '../stage_3/index.html';
    });
  }

  updateBatteryUI() {
    [1, 2, 3].forEach((i) => {
      const m = document.getElementById('batteryMask' + i);
      if (m) m.classList.toggle('depleted', this.battery.current < i);
    });
  }

  // ===================== Mini-Game Tasks (Reuse Completed Stage 1 Tasks) =====================
  setupMinigameModal() {
    const ov = document.getElementById('minigameModalOverlay');
    const card = document.getElementById('minigameModalCard');
    if (ov) ov.addEventListener('click', (e) => { if (e.target === ov) this.closeMinigame(); });
    if (card) card.addEventListener('click', (e) => e.stopPropagation());
  }

  openMinigame(target) {
    this.audio.init();
    this.audio.playStep();
    this.minigameActive = true;
    this.currentMinigame = { target, completed: false };
    this.keys.w = this.keys.a = false;
    if (this.minigameCleanup) { this.minigameCleanup(); this.minigameCleanup = null; }

    document.getElementById('minigameModalOverlay').classList.add('active');
    const body = document.getElementById('minigameBody');
    body.innerHTML = '';
    if (target.id === 'breaker_task' || target.taskType === 'breaker_push') this.initBreakerPushGame(body);
    else if (target.taskType === 'charge') this.initChargeGame(body);
    else if (target.taskType === 'bubble') this.initBubbleGame(body);
    else if (target.taskType === 'signal') this.initSignalGame(body);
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
      if (target.id === 'breaker_task') {
        this.breaker.isOn = true;
        this.audio.play('chime');
      }
      this.collectReportFragment();
      this.updateGoalHud();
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
      this.report.collected = true;
      this.reportFragments.toastText = '📄 報告書②が完成！（4 / 4）';
      this.openReportZoom(
        '報告書②',
        'ニューロン（神経細胞）は、脳や神経系を構成する、情報を伝達する細胞。\n\n電気信号（活動電位）を発生させ、神経線維を通じて情報を伝える。\n\nシナプスを介してほかのニューロンとつながり、思考・記憶・運動などを支えている。'
      );
    } else {
      this.reportFragments.toastText = `📄 報告書のカケラを入手！（${this.reportFragments.count} / ${this.reportFragments.total}）`;
    }
    this.reportFragments.toastTimer = 3.2;
  }

  // Completed Task: Charge (mini_game4 + charge1/2)
  initChargeGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage charge-game-stage">
        <img src="${S1}stage_1/mini_game4.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="chargeCloseBtn" class="signal-close-btn" title="閉じる (ESC)">✕</button>
        <div id="chargePercent" class="charge-percent">0%</div>
        <div id="chargePieGauge" class="charge-pie-gauge" role="button"></div>
        <div id="chargeActionBtn" class="charge-action-btn" role="button">
          <img src="${S1}stage_1/charge1.png" alt="CHARGE" class="charge-btn-img is-up" draggable="false">
          <img src="${S1}stage_1/charge2.png" alt="CHARGE" class="charge-btn-img is-down" draggable="false">
        </div>
        <img src="${S1}stage_1/mouse.png" alt="マウス操作" class="minigame-mouse-guide is-top-right" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay">
          <img src="${S1}stage_1/mini_game_clear.png" alt="CLEAR" class="signal-clear-img" draggable="false">
        </div>
      </div>
    `;
    container.querySelector('#chargeCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const pie = container.querySelector('#chargePieGauge');
    const btn = container.querySelector('#chargeActionBtn');
    const pctEl = container.querySelector('#chargePercent');
    let progress = 0, charging = false, lastSnd = 0, raf = null, lastTs = performance.now();

    const upd = () => {
      const c = Math.max(0, Math.min(100, progress));
      const deg = (c / 100) * 360;
      pie.style.background = `conic-gradient(#e2c340 0deg ${deg}deg, #f4f3f9 ${deg}deg 360deg)`;
      pctEl.textContent = `${Math.round(c)}%`;
    };
    const startC = (e) => {
      if (!this.currentMinigame || this.currentMinigame.completed) return;
      if (e) { e.stopPropagation(); e.preventDefault(); }
      if (!charging) {
        charging = true; btn.classList.add('pressed'); pie.classList.add('charging');
        progress = Math.min(100, progress + 4); upd();
        this.audio.playChargeTickSE(progress / 100); lastSnd = performance.now();
      }
    };
    const stopC = () => { charging = false; btn.classList.remove('pressed'); pie.classList.remove('charging'); };

    btn.addEventListener('pointerdown', startC);
    pie.addEventListener('pointerdown', startC);
    const onKD = (e) => { if (this.minigameActive && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); startC(); } };
    const onKU = (e) => { if (e.code === 'Space' || e.code === 'Enter') stopC(); };
    window.addEventListener('pointerup', stopC);
    window.addEventListener('pointercancel', stopC);
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);
    upd();

    const anim = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000); lastTs = now;
      if (charging && this.currentMinigame && !this.currentMinigame.completed) {
        progress = Math.min(100, progress + dt * 45); upd();
        if (now - lastSnd >= 115) { this.audio.playChargeTickSE(progress / 100); lastSnd = now; }
        if (progress >= 100) { stopC(); this.onMinigameComplete(); }
      }
      if (this.minigameActive) raf = requestAnimationFrame(anim);
    };
    raf = requestAnimationFrame(anim);
    this.minigameCleanup = () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointerup', stopC); window.removeEventListener('pointercancel', stopC);
      window.removeEventListener('keydown', onKD); window.removeEventListener('keyup', onKU);
    };
  }

  // Completed Task: Bubble Shift (mini_game2)
  initBubbleGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage bubble-game-stage">
        <img src="${S1}stage_1/mini_game2.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="bubbleCloseBtn" class="signal-close-btn" title="閉じる (ESC)">✕</button>
        <div id="bubbleTankArea" class="bubble-tank-area"></div>
        <div id="bubbleBtnUp" class="bubble-arrow-btn bubble-arrow-up" role="button"></div>
        <div id="bubbleBtnDown" class="bubble-arrow-btn bubble-arrow-down" role="button"></div>
        <img src="${S1}stage_1/mouse.png" alt="マウス操作" class="minigame-mouse-guide is-top-right" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay">
          <img src="${S1}stage_1/mini_game_clear.png" alt="CLEAR" class="signal-clear-img" draggable="false">
        </div>
      </div>
    `;
    container.querySelector('#bubbleCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const tankArea = container.querySelector('#bubbleTankArea');
    const btnUp = container.querySelector('#bubbleBtnUp');
    const btnDown = container.querySelector('#bubbleBtnDown');
    const startSide = Math.random() < 0.5 ? 'bottom' : 'top';
    let targetPos = startSide === 'bottom' ? 1.0 : 0.0;
    const goalPos = startSide === 'bottom' ? 0.0 : 1.0;

    const specs = [
      { size: 28, x: 22, offset: 0.02, speed: 0.095, swayAmp: 1.6, swayFreq: 2.2 },
      { size: 15, x: 16, offset: -0.14, speed: 0.135, swayAmp: 2.2, swayFreq: 3.1 },
      { size: 17, x: 52, offset: 0.06, speed: 0.120, swayAmp: 1.9, swayFreq: 2.6 },
      { size: 11, x: 55, offset: -0.22, speed: 0.155, swayAmp: 2.5, swayFreq: 3.5 },
      { size: 20, x: 78, offset: -0.02, speed: 0.105, swayAmp: 1.7, swayFreq: 2.4 },
      { size: 13, x: 67, offset: -0.09, speed: 0.140, swayAmp: 2.1, swayFreq: 2.9 },
      { size: 9,  x: 37, offset: -0.11, speed: 0.165, swayAmp: 2.4, swayFreq: 3.8 }
    ];
    const getTopPct = (b, pos) => {
      const rPctH = (b.size * 0.5) * 0.763;
      const topC = Math.max(rPctH + 3, 18 + b.offset * 65);
      const botC = Math.min(100 - rPctH - 3, 82 + b.offset * 65);
      return topC + (botC - topC) * pos;
    };
    const bubbles = specs.map((spec) => {
      const size = Math.max(8, Math.min(30, spec.size + (Math.random() - 0.5) * 3));
      const x = Math.max(size * 0.58, Math.min(100 - size * 0.58, spec.x + (Math.random() - 0.5) * 10));
      const el = document.createElement('div');
      el.className = 'bubble-orb';
      el.style.width = `${size}%`; el.style.left = `${x}%`;
      const b = { el, size, baseX: x, offset: spec.offset, speed: spec.speed, swayAmp: spec.swayAmp, swayFreq: spec.swayFreq, phase: Math.random() * Math.PI * 2, currentPos: targetPos };
      el.style.top = `${getTopPct(b, targetPos)}%`;
      tankArea.appendChild(el);
      return b;
    });

    let holdDir = 0, lastSnd = 0, raf = null, lastTs = performance.now();
    const playBub = () => { const now = performance.now(); if (now - lastSnd >= 110) { this.audio.playBubbleSE(); lastSnd = now; } };
    const startH = (dir, el) => {
      if (!this.currentMinigame || this.currentMinigame.completed) return;
      holdDir = dir; el.classList.add('pressed');
      const prev = targetPos;
      targetPos = Math.max(0, Math.min(1, targetPos + dir * 0.24));
      if (Math.abs(targetPos - prev) > 0.001) playBub(); else this.audio.playStep();
    };
    const stopH = () => { holdDir = 0; btnUp.classList.remove('pressed'); btnDown.classList.remove('pressed'); };
    btnUp.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); startH(-1, btnUp); });
    btnDown.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); startH(1, btnDown); });
    const onKD = (e) => {
      if (!this.minigameActive) return;
      if (e.code === 'ArrowUp' || e.key.toLowerCase() === 'w') { e.preventDefault(); if (holdDir !== -1) startH(-1, btnUp); }
      else if (e.code === 'ArrowDown' || e.key.toLowerCase() === 's') { e.preventDefault(); if (holdDir !== 1) startH(1, btnDown); }
    };
    const onKU = (e) => { if (e.code === 'ArrowUp' || e.key.toLowerCase() === 'w' || e.code === 'ArrowDown' || e.key.toLowerCase() === 's') stopH(); };
    window.addEventListener('pointerup', stopH); window.addEventListener('pointercancel', stopH);
    window.addEventListener('keydown', onKD); window.addEventListener('keyup', onKU);

    const anim = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000); lastTs = now;
      if (holdDir !== 0 && this.currentMinigame && !this.currentMinigame.completed) {
        const prev = targetPos;
        targetPos = Math.max(0, Math.min(1, targetPos + holdDir * dt * 0.85));
        if (Math.abs(targetPos - prev) > 0.001) playBub();
      }
      const t = now * 0.001;
      let done = true;
      for (const b of bubbles) {
        b.currentPos += (targetPos - b.currentPos) * (1 - Math.pow(1 - b.speed, dt * 60));
        const mv = Math.min(1, Math.abs(targetPos - b.currentPos) * 5 + (holdDir !== 0 ? 0.45 : 0));
        b.el.style.left = `${b.baseX + Math.sin(t * b.swayFreq + b.phase) * b.swayAmp * (0.35 + mv * 0.9)}%`;
        b.el.style.top = `${getTopPct(b, b.currentPos) + Math.cos(t * (b.swayFreq * 0.85) + b.phase) * 0.65}%`;
        if (Math.abs(b.currentPos - goalPos) > 0.055) done = false;
      }
      if (done && Math.abs(targetPos - goalPos) <= 0.02 && this.currentMinigame && !this.currentMinigame.completed) { stopH(); this.onMinigameComplete(); }
      if (this.minigameActive) raf = requestAnimationFrame(anim);
    };
    raf = requestAnimationFrame(anim);
    this.minigameCleanup = () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('pointerup', stopH); window.removeEventListener('pointercancel', stopH);
      window.removeEventListener('keydown', onKD); window.removeEventListener('keyup', onKU);
    };
  }

  // Completed Task: Signal Align (mini_game1)
  initSignalGame(container) {
    container.innerHTML = `
      <div class="signal-game-stage">
        <img src="${S1}stage_1/mini_game1.png" alt="TASK" class="signal-bg-img" draggable="false">
        <button type="button" id="signalCloseBtn" class="signal-close-btn" title="閉じる (ESC)">✕</button>
        <div id="signalOrbsLayer" class="signal-orbs-layer"></div>
        <img src="${S1}stage_1/mouse.png" alt="マウス操作" class="minigame-mouse-guide is-bottom-left" draggable="false">
        <div id="signalClearOverlay" class="signal-clear-overlay">
          <img src="${S1}stage_1/mini_game_clear.png" alt="CLEAR" class="signal-clear-img" draggable="false">
        </div>
      </div>
    `;
    container.querySelector('#signalCloseBtn').addEventListener('click', (e) => { e.stopPropagation(); this.closeMinigame(); });
    const layer = container.querySelector('#signalOrbsLayer');
    const palette = [{ id: 'yellow', hex: '#e2c340' }, { id: 'blue', hex: '#407cc0' }, { id: 'red', hex: '#d84550' }];
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    const li = Math.floor(Math.random() * perms.length);
    const rCands = perms.filter((_, i) => i !== li);
    const targetOrder = perms[li].map((i) => palette[i]);
    const playOrder = rCands[Math.floor(Math.random() * rCands.length)].map((i) => palette[i]);
    const SLOT_Y = ['26.95%', '46.25%', '65.55%'];

    targetOrder.forEach((c, idx) => {
      const o = document.createElement('div');
      o.className = 'signal-orb is-target';
      o.style.left = '24.93%'; o.style.top = SLOT_Y[idx]; o.style.backgroundColor = c.hex;
      layer.appendChild(o);
    });

    let sel = null, swapping = false;
    const swap = (a, b) => {
      swapping = true;
      const sa = parseInt(a.dataset.slot, 10), sb = parseInt(b.dataset.slot, 10);
      const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      const dy = (rb.top + rb.height / 2) - (ra.top + ra.height / 2);
      const arcX = Math.max((Math.min(ra.width, rb.width) || 80) * 0.58, Math.abs(dy) * 0.28);
      const tmp = playOrder[sa]; playOrder[sa] = playOrder[sb]; playOrder[sb] = tmp;
      a.dataset.slot = String(sb); b.dataset.slot = String(sa);
      a.style.top = SLOT_Y[sb]; b.style.top = SLOT_Y[sa];
      a.style.zIndex = '6'; b.style.zIndex = '5';
      this.audio.playSwapSE();
      const dur = 340;
      const a1 = a.animate([
        { transform: `translate(-50%, calc(-50% + ${-dy}px)) scale(1.06) rotate(0deg)` },
        { transform: `translate(calc(-50% + ${arcX}px), calc(-50% + ${-dy * 0.5}px)) scale(1.14) rotate(180deg)`, offset: 0.5 },
        { transform: 'translate(-50%, -50%) scale(1) rotate(360deg)' }
      ], { duration: dur, easing: 'cubic-bezier(0.34, 1.25, 0.64, 1)' });
      const a2 = b.animate([
        { transform: `translate(-50%, calc(-50% + ${dy}px)) scale(1) rotate(0deg)` },
        { transform: `translate(calc(-50% - ${arcX}px), calc(-50% + ${dy * 0.5}px)) scale(0.92) rotate(-180deg)`, offset: 0.5 },
        { transform: 'translate(-50%, -50%) scale(1) rotate(-360deg)' }
      ], { duration: dur, easing: 'cubic-bezier(0.34, 1.25, 0.64, 1)' });
      Promise.all([a1.finished, a2.finished]).catch(() => {}).then(() => {
        a.style.zIndex = ''; b.style.zIndex = ''; swapping = false;
        if (playOrder.every((c, i) => c.id === targetOrder[i].id)) this.onMinigameComplete();
      });
    };

    playOrder.forEach((c, idx) => {
      const o = document.createElement('div');
      o.setAttribute('role', 'button');
      o.className = 'signal-orb is-playable';
      o.dataset.slot = String(idx);
      o.style.left = '75.03%'; o.style.top = SLOT_Y[idx]; o.style.backgroundColor = c.hex;
      o.addEventListener('click', (e) => {
        e.stopPropagation();
        if (swapping || !this.currentMinigame || this.currentMinigame.completed) return;
        if (!sel) { sel = o; o.classList.add('selected'); this.audio.play('dialogueNext'); }
        else if (sel === o) { o.classList.remove('selected'); sel = null; this.audio.playStep(); }
        else { const f = sel; f.classList.remove('selected'); sel = null; swap(f, o); }
      });
      layer.appendChild(o);
    });
  }

  // ===================== Mirror Reflection Logic =====================
  setupFlashChargeUI() {
    const btn = document.getElementById('flashChargeBtn');
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this.startFlashCharge(); });
    window.addEventListener('pointerup', () => this.stopFlashCharge());
    window.addEventListener('pointercancel', () => this.stopFlashCharge());
  }

  startFlashCharge() {
    if (!this.stageReady || this.dialogue.active || this.minigameActive || this.isStageClear) return;
    if (this.flashCharge.keyLocked || this.flashCharge.holding) return;
    if (this.flashAmmo.current <= 0) {
      this.flashAmmo.emptyWarnTimer = 1.6;
      this.audio.play('dialogueNext');
      return;
    }
    this.audio.init();
    this.flashCharge.holding = true;
    this.audio.play('flashCharge');
    const btn = document.getElementById('flashChargeBtn');
    if (btn) btn.classList.add('charging');
  }

  stopFlashCharge() {
    this.flashCharge.keyLocked = false;
    if (!this.flashCharge.holding) return;
    this.flashCharge.holding = false;
    if (this.audio.stop) this.audio.stop('flashCharge');
    const btn = document.getElementById('flashChargeBtn');
    if (btn) btn.classList.remove('charging');
    if (this.flashCharge.value >= 0.45) {
      this.releaseStage2Flash(false);
    } else {
      this.flashCharge.value = 0;
      const fill = document.getElementById('flashChargeFill');
      if (fill) fill.style.width = '0%';
    }
  }

  releaseStage2Flash(fromHold = false) {
    this.flashCharge.holding = false;
    this.flashCharge.keyLocked = fromHold;
    this.flashCharge.value = 0;
    if (this.audio.stop) this.audio.stop('flashCharge');
    const btn = document.getElementById('flashChargeBtn');
    if (btn) btn.classList.remove('charging');
    const fill = document.getElementById('flashChargeFill');
    if (fill) fill.style.width = '0%';
    this.triggerStage2Flash();
  }

  triggerStage2Flash() {
    this.audio.init();
    this.audio.play('cameraShutter');
    this.flashCharge.whiteAlpha = 0.72;
    this.honeTimer = 0.65;
    this.flashAmmo.current = Math.max(0, this.flashAmmo.current - 1);
    this.toggleState = 1 - this.toggleState;

    // Light-Link Nodes: charge any node within 260px
    for (const node of this.lightNodes) {
      if (!node.lit && Math.abs(this.player.x - node.x) <= 260) {
        node.lit = true;
        this.audio.play('chime');
      }
    }

    // 1. Power breaker with FLASH! when standing near it
    if (!this.breaker.isOn && Math.abs(this.player.x - this.breaker.x) <= 280) {
      this.breaker.isOn = true;
      const bt = this.inspectPoints.find((p) => p.id === 'breaker_task');
      if (bt) bt.completed = true;
      this.audio.play('chime');
      this.updateGoalHud();
      return;
    }
    // 2. Fire FLASH! through aligned mirrors to power the solar panel!
    if (this.breaker.isOn && !this.isPowerOn && !this.poweringUp && this.mirrors[0].state === this.mirrors[0].correctState && this.mirrors[1].state === this.mirrors[1].correctState) {
      this.poweringUp = true;
      this.audio.play('spark');
      this.audio.play('chime');
    }
  }

  rotateMirror(mirror) {
    if (this.isPowerOn || this.poweringUp) return;
    mirror.state = (mirror.state + 1) % 3;
    this.audio.playMirrorClick();

    // When both mirrors align correctly while breaker is ON, prompt player to fire FLASH!
    if (this.breaker.isOn && this.mirrors[0].state === this.mirrors[0].correctState && this.mirrors[1].state === this.mirrors[1].correctState) {
      const goalEl = document.getElementById('stageGoalText');
      if (goalEl) goalEl.textContent = '鏡の向きが合った！ Fキーで FLASH! を撃ってソーラーパネルへ光を通せ！';
    }
  }

  getBeamSegments() {
    if (!this.breaker.isOn) return [];
    const segs = [];
    const mA = this.mirrors[0];
    const mB = this.mirrors[1];
    // Segment 1: Emitter -> Mirror A
    segs.push([this.emitter.x, this.emitter.y, mA.x, mA.y]);

    if (mA.state === 0) {
      // Bounces down-left to floor
      segs.push([mA.x, mA.y, mA.x - 240, this.floorY]);
      return segs;
    }
    if (mA.state === 2) {
      // Bounces straight up to ceiling
      segs.push([mA.x, mA.y, mA.x, this.stageOffsetY]);
      return segs;
    }

    // mA.state === 1 (Correct): Hits Fixed Ceiling Relay Mirror -> Mirror B!
    segs.push([mA.x, mA.y, this.ceilingRelay.x, this.ceilingRelay.y]);
    segs.push([this.ceilingRelay.x, this.ceilingRelay.y, mB.x, mB.y]);

    if (mB.state === 0) {
      segs.push([mB.x, mB.y, mB.x + 260, this.floorY]);
    } else if (mB.state === 1) {
      segs.push([mB.x, mB.y, mB.x + 480, mB.y]);
    } else if (mB.state === 2) {
      // Correct! Strikes upper-right Solar Panel!
      segs.push([mB.x, mB.y, this.solarTarget.x, this.solarTarget.y]);
    }
    return segs;
  }

  triggerInspect() {
    if (!this.activeInspectTarget || this.dialogue.active || this.minigameActive || this.busy) return;
    const target = this.activeInspectTarget;
    if (target.completed) {
      this.audio.init();
      this.audio.play('dialogueNext');
      this.startDialogue([
        { speaker: 'フラッシュ', text: target.text, en: target.en, tachie: target.tachie || 'tujou', box: 'info' }
      ]);
      return;
    }
    this.openMinigame(target);
  }

  // ===================== Update =====================
  update(dt) {
    this.player.glowPulse += dt * 4.2;

    // Smoothly animate #e2c340 breaker levers upward when ON
    const targetLever = this.breaker.isOn ? 1 : 0;
    this.breaker.leverProgress += (targetLever - this.breaker.leverProgress) * Math.min(1, dt * 8);

    // Update FLASH charge bar & prototype timers/stations
    if (this.honeTimer > 0) this.honeTimer = Math.max(0, this.honeTimer - dt);
    if (this.flashCharge) {
      if (this.flashCharge.holding && !this.dialogue.active && !this.minigameActive && !this.isStageClear) {
        this.flashCharge.value = Math.min(1, this.flashCharge.value + dt * 1.05);
        const fill = document.getElementById('flashChargeFill');
        if (fill) fill.style.width = `${this.flashCharge.value * 100}%`;
        if (this.flashCharge.value >= 1) this.releaseStage2Flash(true);
      }
      if (this.flashCharge.whiteAlpha > 0) this.flashCharge.whiteAlpha = Math.max(0, this.flashCharge.whiteAlpha - dt * 2.2);
    }
    if (this.flashAmmo.emptyWarnTimer > 0) this.flashAmmo.emptyWarnTimer = Math.max(0, this.flashAmmo.emptyWarnTimer - dt);
    if (this.reportFragments.toastTimer > 0) this.reportFragments.toastTimer = Math.max(0, this.reportFragments.toastTimer - dt);
    for (const rs of this.rechargeStations) {
      if (rs.cooldown > 0) rs.cooldown = Math.max(0, rs.cooldown - dt);
      if (Math.abs(this.player.x - rs.x) <= rs.w * 0.55 && this.flashAmmo.current < this.flashAmmo.max && rs.cooldown <= 0) {
        this.flashAmmo.current = this.flashAmmo.max;
        rs.cooldown = 1.0;
        this.audio.play('chime');
      }
    }
    if (this.worldFragment && !this.worldFragment.collected && Math.abs(this.player.x - this.worldFragment.x) <= 75) {
      this.worldFragment.collected = true;
      this.audio.playClearFanfare();
      this.collectReportFragment();
    }

    // Solar panel charging once reflection hits target
    if (this.poweringUp && !this.isPowerOn) {
      this.solarTarget.charge = Math.min(1, this.solarTarget.charge + dt * 0.9);
      if (this.solarTarget.charge >= 1) {
        this.isPowerOn = true;
        this.poweringUp = false;
        this.report.visible = true;
        this.audio.stop('spark');
        this.audio.playClearFanfare();
        this.updateGoalHud();
        this.startDialogue([
          { text: 'ククッ、やはりワシは<ruby>天才<rt>てんさい</rt></ruby>だ！<ruby>鏡<rt>かがみ</rt></ruby>の<ruby>反射<rt>はんしゃ</rt></ruby>で<ruby>見事<rt>みごと</rt></ruby>に<ruby>通電<rt>つうでん</rt></ruby>したぞ！', en: 'Heh heh, I truly am a genius! The mirror reflection restored the power!', tachie: 'takurami' },
          { text: '<ruby>出口<rt>でぐち</rt></ruby>のロックも<ruby>外<rt>はず</rt></ruby>れたはずだ。<ruby>先<rt>さき</rt></ruby>へ<ruby>進<rt>すす</rt></ruby>もう', en: 'The exit lock should be released now. Let us press onward.', tachie: 'metumuriniyari' }
        ]);
      }
    }

    if (this.isPowerOn && this.lightProgress < 1) {
      this.lightProgress = Math.min(1, this.lightProgress + dt * 1.5);
    }

    const blocked = !this.stageReady || this.isStageClear || this.dialogue.active || this.minigameActive || this.busy;
    if (!blocked) {
      let dir = 0;
      if (this.keys.w) dir += 1;
      if (this.keys.a) dir -= 1;
      this.player.isMoving = dir !== 0;
      if (dir) {
        const nextX = this.player.x + dir * this.player.speed;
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
        this.player.facing = dir;
      }
    } else {
      this.player.isMoving = false;
    }
    this.player.x = Math.max(80, Math.min(this.stageWidth - 100, this.player.x));

    if (this.player.isMoving) {
      this.anim.timer += dt;
      if (this.anim.timer >= 1 / this.anim.fps) {
        this.anim.timer -= 1 / this.anim.fps;
        this.anim.frame = (this.anim.frame + 1) % 8;
        if (this.anim.frame === 1 || this.anim.frame === 5) this.audio.playStep();
      }
    } else if (this.player.wasMoving) {
      this.anim.frame = 0; this.anim.timer = 0;
    }
    this.player.wasMoving = this.player.isMoving;

    const s = this.charScale;
    const fb = this.frameBounds[this.anim.frame];
    this.player.bulbWorldX = this.player.x + (fb.ringX + this.bulbOffsetX - 480) * s * this.player.facing;
    this.player.bulbWorldY = this.floorY - (1250 - (fb.ringY + this.bulbOffsetY)) * s;

    const targetCam = Math.max(0, Math.min(this.stageWidth - this.width, this.player.x - 960));
    this.cameraX += (targetCam - this.cameraX) * 0.12;

    // First encounter reaction near tank_monster_1
    if (!blocked && !this.monsterTalkDone && Math.abs(this.player.x - 1210) < 160) {
      this.monsterTalkDone = true;
      this.startDialogue([
        { text: 'よく<ruby>見<rt>み</rt></ruby>えないが……この<ruby>水槽<rt>すいそう</rt></ruby>の<ruby>中<rt>なか</rt></ruby>にいる<ruby>化<rt>ば</rt></ruby>け<ruby>物<rt>もの</rt></ruby>はなんだ？', en: 'It is hard to see... What is that creature inside this tank?', tachie: 'komari' }
      ]);
    }

    // Report 2 pickup after power is restored
    if (this.report.visible && !this.report.collected && Math.abs(this.player.x - this.report.x) < 85 && !blocked) {
      this.report.collected = true;
      this.updateGoalHud();
      this.startDialogue([
        { speaker: '報告書②', text: 'ニューロン（<ruby>神経細胞<rt>しんけいさいぼう</rt></ruby>）は、<ruby>脳<rt>のう</rt></ruby>や<ruby>神経系<rt>しんけいけい</rt></ruby>を<ruby>構成<rt>こうせい</rt></ruby>する、<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>伝達<rt>でんたつ</rt></ruby>する<ruby>細胞<rt>さいぼう</rt></ruby>。', en: 'Neurons (nerve cells) are cells that make up the brain and nervous system, transmitting information.', tachie: 'komari', box: 'info' },
        { speaker: '報告書②', text: '<ruby>電気信号<rt>でんきしんごう</rt></ruby>（<ruby>活動電位<rt>かつどうでんい</rt></ruby>）を<ruby>発生<rt>はっせい</rt></ruby>させ、<ruby>神経線維<rt>しんけいせんい</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じて<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>える。', en: 'They generate electrical signals (action potentials) and carry information through nerve fibers.', tachie: 'komari', box: 'info' },
        { speaker: '報告書②', text: 'シナプスを<ruby>介<rt>かい</rt></ruby>してほかのニューロンとつながり、<ruby>思考<rt>しこう</rt></ruby>・<ruby>記憶<rt>きおく</rt></ruby>・<ruby>運動<rt>うんどう</rt></ruby>などを<ruby>支<rt>ささ</rt></ruby>えている。', en: 'Connected to other neurons via synapses, they support thought, memory, and movement.', tachie: 'ikari2', box: 'info' },
        { text: 'ふむ、なんだ？これは', en: 'Hmm, what is this?', tachie: 'komari' },
        { speaker: 'SYSTEM', text: '【<ruby>報告書<rt>ほうこくしょ</rt></ruby>②】が ITEM に<ruby>追加<rt>ついか</rt></ruby>されました。', en: '[Research Report 2] was added to your ITEM.', tachie: 'ikari1', box: 'info' }
      ]);
    }

    // Exit shutter
    const exitCX = this.exit.x + this.exit.width / 2;
    const isNearExit = this.isPowerOn && Math.abs(this.player.x - exitCX) < 460;
    if (isNearExit !== this.exit.wasNear) {
      if (isNearExit) this.audio.play('shutter');
      this.exit.wasNear = isNearExit;
    }
    const targetOpen = isNearExit ? 0.88 : 0.0;
    if (this.exit.shutterProgress < targetOpen) this.exit.shutterProgress = Math.min(targetOpen, this.exit.shutterProgress + dt * 1.5);
    else if (this.exit.shutterProgress > targetOpen) this.exit.shutterProgress = Math.max(targetOpen, this.exit.shutterProgress - dt * 1.8);

    if (this.exit.shutterProgress > 0.6 && this.player.x >= exitCX - 30 && !this.isStageClear) {
      this.isStageClear = true; try { const prev = parseInt(localStorage.getItem('flashHeadClearedStage') || '0', 10) || 0; if (2 > prev) localStorage.setItem('flashHeadClearedStage', '2'); } catch (e) {}
      this.audio.playClearFanfare();
      document.getElementById('stageClearOverlay').classList.add('active');
    }

    // Active targets (Mirrors when unpowered, or Inspect points)
    if (blocked) {
      this.activeInspectTarget = null;
      this.activeMirrorTarget = null;
    } else {
      let nearMirror = null;
      if (!this.isPowerOn && !this.poweringUp) {
        for (const m of this.mirrors) {
          if (Math.abs(this.player.x - m.x) <= 175) { nearMirror = m; break; }
        }
      }
      this.activeMirrorTarget = nearMirror;

      let closest = null, minD = Infinity;
      if (!nearMirror) {
        for (const pt of this.inspectPoints) {
          const d = Math.abs(this.player.x - pt.x);
          if (d <= pt.radius && d < minD) { minD = d; closest = pt; }
        }
      }
      this.activeInspectTarget = closest;
    }
  }

  // ===================== Draw =====================
  drawImg(img, x, y, w, h) {
    if (img && img.complete && img.naturalWidth > 0) {
      this.ctx.drawImage(img, x - this.cameraX, y, w, h);
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Base blue wall + user-created background parts (../parts/)
    ctx.fillStyle = '#3d75b8';
    ctx.fillRect(0, this.stageOffsetY, this.width, this.floorY - this.stageOffsetY);

    // Decorative pipes from ../parts/
    this.drawImg(this.assets.pipeYellow3, 460, this.stageOffsetY, 210, 895);
    this.drawImg(this.assets.pipeWhite, 1780, this.stageOffsetY, 240, 895);
    this.drawImg(this.assets.pipeBlack1, 2560, this.stageOffsetY, 120, 895);
    this.drawImg(this.assets.pipeYellow1, 3780, this.stageOffsetY, 56, 895);

    // Wall details from ../parts/
    this.drawImg(this.assets.doorEntrance, 90, this.floorY - 634 * 0.92, 375 * 0.92, 634 * 0.92);
    this.drawImg(this.assets.window, 560, 260, 340, 219);
    this.drawImg(this.assets.whiteboard, 1340, 220, 360, 257);
    this.drawImg(this.assets.cautionSign, 2860, 340, 260, 176);

    // Ceiling lights (parts/ceiling_light_off.png -> ceiling_light_on.png)
    const lightImg = this.isPowerOn ? this.assets.ceilingLightOn : this.assets.ceilingLightOff;
    [1080, 2320, 3560].forEach((lx) => {
      this.drawImg(lightImg, lx, this.stageOffsetY + 6, 460, 50);
    });

    // Floor from parts/floor.png
    const fl = this.assets.floor;
    if (fl && fl.complete && fl.naturalWidth > 0) {
      ctx.drawImage(fl, -this.cameraX, this.floorY - 22, this.stageWidth + 200, 220);
    } else {
      ctx.fillStyle = '#141923';
      ctx.fillRect(0, this.floorY, this.width, this.height - this.floorY);
    }

    // 2. Main Lab Apparatus from ../parts/ (tank_monster_1 & machine2 separated cleanly!)
    this.drawBreakerBox();
    this.drawImg(this.assets.tankMonster1, 935, this.floorY - 560, 370, 560);
    this.drawImg(this.assets.machine2, 1410, this.floorY - 520, 340, 520);
    this.drawImg(this.assets.deskLab, 1850 - 140, this.floorY - 290, 280, 290);
    this.drawImg(this.assets.machine1, 3440 - 190, this.floorY - 520, 380, 520);
    this.drawSolarPanel();

    // 3. Exit & Report
    this.drawExit();
    this.drawReport();

    // 4. Mirror Reflection Units & Beam (BEHIND Dr. Flash!)
    this.drawMirrors();
    this.drawReflectionBeam();
    this.drawInspectIcon();
    this.drawPlayer();

    // 5. Darkness Mask + Head Light
    this.drawDarknessAndLights();
    this.drawPrototypeGimmicks();
    this.drawPrototypeHud();

    // 6. Prompts ("CHECK" / "CHECKED" / "鏡を回す")
    this.drawInspectPrompt();
    this.drawMirrorPrompt();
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

    // 2. Light-Link Nodes & Connecting Circuit Beam
    if (this.lightNodes && this.lightNodes.length >= 2) {
      const n0 = this.lightNodes[0], n1 = this.lightNodes[1];
      const x0 = n0.x - this.cameraX, x1 = n1.x - this.cameraX;
      ctx.save();
      if (n0.lit && n1.lit) {
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 10;
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 24;
        ctx.beginPath();
        ctx.moveTo(x0, n0.y);
        ctx.lineTo(x1, n1.y);
        ctx.stroke();
      } else {
        ctx.setLineDash([10, 12]);
        ctx.strokeStyle = 'rgba(226, 195, 64, 0.35)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x0, n0.y);
        ctx.lineTo(x1, n1.y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      for (const n of this.lightNodes) {
        const nx = n.x - this.cameraX;
        if (nx < -100 || nx > this.width + 100) continue;
        ctx.fillStyle = n.lit ? '#fef08a' : '#1e293b';
        ctx.strokeStyle = '#e2c340';
        ctx.lineWidth = 5;
        ctx.shadowColor = n.lit ? '#facc15' : 'transparent';
        ctx.shadowBlur = n.lit ? 26 : 0;
        ctx.beginPath();
        ctx.arc(nx, n.y, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = n.lit ? '#0f172a' : '#e2c340';
        ctx.font = '900 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⚡', nx, n.y + 8);
      }
      ctx.restore();
    }

    // 3. Mechanical Light-Sensor Switch Boxes (OFF = dark / ON = glowing mint-green + dashed signal line)
    if (this.switchBoxes) {
      for (const sb of this.switchBoxes) {
        const sx = sb.x - this.cameraX;
        const tx = sb.targetX - this.cameraX;
        if (sx < -200 || sx > this.width + 200) continue;
        const isLit = this.toggleState === 1;
        ctx.save();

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

        ctx.fillStyle = isLit ? '#1e3a34' : '#1e293b';
        ctx.strokeStyle = isLit ? '#6ee7b7' : '#475569';
        ctx.lineWidth = isLit ? 5 : 3;
        if (isLit) { ctx.shadowColor = '#6ee7b7'; ctx.shadowBlur = 22; }
        ctx.beginPath();
        ctx.roundRect(sx - 40, sb.y - 44, 80, 88, 14);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = isLit ? '#f8fafc' : '#475569';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(sx, sb.y - 12, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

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

    // 4. A/B FLASH Toggle Walls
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

    // 4.5. FLASH Toggle Platforms (ON = solid glowing platform / OFF = dashed outline)
    if (this.togglePlatforms) {
      for (const p of this.togglePlatforms) {
        const px = p.x - this.cameraX;
        if (px < -300 || px > this.width + 300) continue;
        const isOn = (p.group === 'A' && this.toggleState === 0) || (p.group === 'B' && this.toggleState === 1);
        const col = p.group === 'A' ? '#e2c340' : '#38bdf8';
        ctx.save();
        if (isOn) {
          ctx.fillStyle = 'rgba(226, 195, 64, 0.35)';
          ctx.strokeStyle = col;
          ctx.lineWidth = 4;
          ctx.fillRect(px - p.w / 2, p.y, p.w, p.h);
          ctx.strokeRect(px - p.w / 2, p.y, p.w, p.h);
          ctx.fillStyle = '#fef08a';
          ctx.font = '900 15px "Hiragino Kaku Gothic ProN", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`足場 ${p.group} (ON)`, px, p.y + 20);
        } else {
          ctx.setLineDash([10, 8]);
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.35;
          ctx.lineWidth = 3;
          ctx.strokeRect(px - p.w / 2, p.y, p.w, p.h);
        }
        ctx.restore();
      }
    }

    // 4. World Report Fragment (parts/houkokusho_kakera.png)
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
    if (this.flashCharge && this.flashCharge.whiteAlpha > 0) {
      ctx.fillStyle = `rgba(255, 255, 255, ${this.flashCharge.whiteAlpha})`;
      ctx.fillRect(0, 0, this.width, this.height);
    }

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

  // Draws parts/breaker_box.png + 3 movable #e2c340 breaker levers (per user request!)
  drawBreakerBox() {
    const b = this.breaker;
    const sx = b.x - this.cameraX - b.w / 2;
    const sy = b.y - b.h / 2;
    if (sx < -300 || sx > this.width + 300) return;

    if (this.assets.breakerBox.complete && this.assets.breakerBox.naturalWidth > 0) {
      this.ctx.drawImage(this.assets.breakerBox, sx, sy, b.w, b.h);
    }

    // Draw 3 movable #e2c340 levers sliding inside the 3 vertical black slots of breaker_box.png
    const ctx = this.ctx;
    ctx.save();
    const slotCenters = [0.27, 0.50, 0.73];
    const leverW = b.w * 0.135;
    const leverH = b.h * 0.175;
    // Slide from bottom of slot (0.58) to top of slot (0.24) when turned ON
    const topRatio = 0.58 - this.breaker.leverProgress * 0.34;
    const leverY = sy + b.h * topRatio;

    slotCenters.forEach((cxRatio) => {
      const lx = sx + b.w * cxRatio - leverW / 2;
      ctx.fillStyle = '#e2c340';
      ctx.fillRect(lx, leverY, leverW, leverH);
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 3;
      ctx.strokeRect(lx, leverY, leverW, leverH);
      // Grip line across center of each #e2c340 switch handle
      ctx.fillStyle = '#111827';
      ctx.fillRect(lx + 4, leverY + leverH / 2 - 1.5, leverW - 8, 3);
    });
    ctx.restore();
  }

  drawSolarPanel() {
    const sp = this.solarTarget;
    const cx = sp.x - this.cameraX;
    const sy = sp.y - sp.h / 2;
    if (cx < -400 || cx > this.width + 400) return;

    const ctx = this.ctx;
    ctx.save();
    if (this.isPowerOn || sp.charge > 0.05) {
      ctx.shadowColor = this.isPowerOn ? '#22c55e' : '#e2c340';
      ctx.shadowBlur = 28;
    }
    if (this.assets.solarPanelOff.complete && this.assets.solarPanelOff.naturalWidth > 0) {
      // Flipped horizontally (no green bar underneath!)
      ctx.translate(cx, sy + sp.h / 2);
      ctx.scale(-1, 1);
      ctx.drawImage(this.assets.solarPanelOff, -sp.w / 2, -sp.h / 2, sp.w, sp.h);
    }
    ctx.restore();
  }

  drawMirrors() {
    const ctx = this.ctx;

    // 1. Fixed Ceiling Relay Mirror (x = 2630, y = 245)
    {
      const sx = this.ceilingRelay.x - this.cameraX;
      const sy = this.ceilingRelay.y;
      if (sx > -200 && sx < this.width + 200) {
        ctx.save();
        ctx.fillStyle = '#111827';
        ctx.fillRect(sx - 10, this.stageOffsetY, 20, sy - this.stageOffsetY);
        ctx.fillStyle = '#f4f3f9';
        ctx.fillRect(sx - 85, sy - 16, 170, 28);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(sx - 75, sy + 2, 150, 10);
        ctx.strokeStyle = '#111827';
        ctx.lineWidth = 5;
        ctx.strokeRect(sx - 85, sy - 16, 170, 28);
        ctx.restore();
      }
    }

    // 2. Two Rotatable Floor Mirrors (Mirror A & Mirror B)
    const mirrorVisualAngles = {
      mirrorA: [0.45, -0.72, -0.05], // state 1 = right-upward reflection to ceiling relay!
      mirrorB: [0.55, 0.05, -0.68]   // state 2 = right-upward reflection to solar panel!
    };

    this.mirrors.forEach((m) => {
      const sx = m.x - this.cameraX;
      if (sx < -250 || sx > this.width + 250) return;

      ctx.save();
      // Pedestal stand on floor
      ctx.fillStyle = '#111827';
      ctx.fillRect(sx - 12, m.y, 24, this.floorY - m.y);
      ctx.fillRect(sx - 58, this.floorY - 26, 116, 26);

      // Rotatable mirror plate
      ctx.translate(sx, m.y);
      ctx.rotate(mirrorVisualAngles[m.id][m.state]);
      ctx.fillStyle = '#111827';
      ctx.fillRect(-16, -92, 32, 184);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(-8, -82, 16, 164);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-4, -72, 6, 144);
      ctx.restore();

      // Center pivot knob
      ctx.save();
      ctx.beginPath();
      ctx.arc(sx, m.y, 16, 0, Math.PI * 2);
      ctx.fillStyle = '#e2c340';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#111827';
      ctx.stroke();
      ctx.restore();
    });
  }

  drawReflectionBeam() {
    const segs = this.getBeamSegments();
    if (!segs.length) return;
    const ctx = this.ctx;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Outer glow
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)';
    ctx.lineWidth = 28;
    ctx.beginPath();
    segs.forEach(([x1, y1, x2, y2], i) => {
      if (i === 0) ctx.moveTo(x1 - this.cameraX, y1);
      ctx.lineTo(x2 - this.cameraX, y2);
    });
    ctx.stroke();

    // Crisp bright white core
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 10;
    ctx.beginPath();
    segs.forEach(([x1, y1, x2, y2], i) => {
      if (i === 0) ctx.moveTo(x1 - this.cameraX, y1);
      ctx.lineTo(x2 - this.cameraX, y2);
    });
    ctx.stroke();

    // Glowing impact dot at the end of the beam
    const last = segs[segs.length - 1];
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(last[2] - this.cameraX, last[3], 18 + Math.sin(performance.now() * 0.02) * 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawExit() {
    const ctx = this.ctx;
    const ex = this.exit;
    const x = ex.x - this.cameraX;
    const y = this.floorY - ex.height;
    const openProg = Math.max(0, Math.min(1, ex.shutterProgress));

    if (openProg > 0.02) {
      const openH = ex.height * openProg;
      const openTop = y + (ex.height - openH);
      ctx.save();
      const grad = ctx.createLinearGradient(x, openTop, x, this.floorY);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(1, 'rgba(215,235,255,0.92)');
      ctx.fillStyle = grad;
      ctx.fillRect(x + 2, openTop, ex.width - 4, this.floorY - openTop);
      ctx.restore();
    }

    if (this.assets.exit1.complete && this.assets.exit1.naturalWidth) ctx.drawImage(this.assets.exit1, x, y, ex.width, ex.height);
    if (this.assets.exit2.complete && this.assets.exit2.naturalWidth) {
      ctx.save();
      ctx.beginPath(); ctx.rect(x, y, ex.width, ex.height); ctx.clip();
      ctx.drawImage(this.assets.exit2, x, y - ex.height * ex.shutterProgress, ex.width, ex.height);
      ctx.restore();
    }

    if (openProg > 0.05) {
      ctx.save();
      const openH = ex.height * openProg;
      const doorTop = this.floorY - openH;
      const rayLeft = x - 120 - openH * 0.48;
      const grad = ctx.createLinearGradient(x + ex.width * 0.15, doorTop, rayLeft, this.floorY);
      grad.addColorStop(0, `rgba(255,255,255,${0.55 * openProg})`);
      grad.addColorStop(1, 'rgba(180,220,255,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x, doorTop); ctx.lineTo(x + ex.width, doorTop);
      ctx.lineTo(x + ex.width, this.floorY); ctx.lineTo(rayLeft, this.floorY);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }

  drawReport() {
    if (!this.report.visible || this.report.collected) return;
    const img = this.assets.hokokusho;
    if (!img.complete || !img.naturalWidth) return;
    const sx = this.report.x - this.cameraX;
    const bob = Math.sin(performance.now() * 0.005) * 6;
    const w = 96, h = w * (img.naturalHeight / img.naturalWidth);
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
    const s = this.charScale;
    const h = baseImg.naturalHeight * s;
    const w = baseImg.naturalWidth * s;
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
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#d84550'; ctx.fill();
    ctx.translate(cx, cy + 1);
    const s = radius / 36; ctx.scale(s, s);
    ctx.fillStyle = '#ffffff';
    const rx = -19, ry = -2, rw = 9, rh = 19, rr = 2.5;
    ctx.beginPath();
    ctx.moveTo(rx + rr, ry); ctx.lineTo(rx + rw - rr, ry); ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rr);
    ctx.lineTo(rx + rw, ry + rh - rr); ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rr, ry + rh);
    ctx.lineTo(rx + rr, ry + rh); ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rr);
    ctx.lineTo(rx, ry + rr); ctx.quadraticCurveTo(rx, ry, rx + rr, ry); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-7, -2); ctx.lineTo(-2, -13); ctx.quadraticCurveTo(0, -19, 4.5, -18.5);
    ctx.quadraticCurveTo(8, -18, 7.5, -12); ctx.lineTo(6, -4); ctx.lineTo(15.5, -4);
    ctx.quadraticCurveTo(20, -4, 19.5, 0.5); ctx.lineTo(17.5, 12.5);
    ctx.quadraticCurveTo(16.8, 17, 12, 17); ctx.lineTo(-4.5, 17); ctx.quadraticCurveTo(-7, 17, -7, 14);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  drawInspectIcon() {
    const img = this.assets.kiken;
    const hasImg = img && img.complete && img.naturalWidth > 0;
    const baseW = 92;
    const aspect = hasImg ? (img.naturalHeight / img.naturalWidth) : 0.88;
    for (const pt of this.inspectPoints) {
      const sx = pt.x - this.cameraX;
      if (sx < -150 || sx > this.width + 150) continue;
      const scale = (pt === this.activeInspectTarget) ? 1.08 : 1.0;
      if (pt.completed) this.drawCompletedBadge(this.ctx, sx, pt.y, 42 * scale);
      else if (hasImg) {
        const w = baseW * scale, h = w * aspect;
        this.ctx.drawImage(img, sx - w / 2, pt.y - h / 2, w, h);
      }
    }
  }

  drawBubbleTag(screenX, anchorY, text, fill, textCol, boxW) {
    const ctx = this.ctx;
    const bob = Math.sin(performance.now() * 0.006) * 4;
    const boxH = 44, pointerH = 10, boxX = screenX - boxW / 2, boxY = anchorY - boxH - pointerH + bob, r = 10;
    ctx.save();
    const trace = (ox, oy) => {
      const x = boxX + ox, y = boxY + oy;
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + boxW - r, y); ctx.quadraticCurveTo(x + boxW, y, x + boxW, y + r);
      ctx.lineTo(x + boxW, y + boxH - r); ctx.quadraticCurveTo(x + boxW, y + boxH, x + boxW - r, y + boxH);
      ctx.lineTo(screenX + ox + 9, y + boxH); ctx.lineTo(screenX + ox, y + boxH + pointerH); ctx.lineTo(screenX + ox - 9, y + boxH);
      ctx.lineTo(x + r, y + boxH); ctx.quadraticCurveTo(x, y + boxH, x, y + boxH - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
    };
    trace(4, 4); ctx.fillStyle = '#111827'; ctx.fill();
    trace(0, 0); ctx.fillStyle = fill; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#111827'; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.font = '900 22px "Impact", "Hiragino Kaku Gothic ProN", sans-serif';
    ctx.fillStyle = textCol; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, screenX, boxY + boxH / 2 + 1);
    ctx.restore();
  }

  drawInspectPrompt() {
    if (!this.activeInspectTarget || this.dialogue.active || this.minigameActive || this.busy || this.isStageClear) return;
    const pt = this.activeInspectTarget;
    const isChecked = !!pt.completed;
    const img = this.assets.kiken;
    const iconH = isChecked ? 42 * 1.08 * 2 : ((img && img.complete && img.naturalWidth) ? 92 * 1.08 * (img.naturalHeight / img.naturalWidth) : 86);
    this.drawBubbleTag(pt.x - this.cameraX, pt.y - iconH / 2 - 12, isChecked ? 'CHECKED' : 'CHECK', isChecked ? '#d84550' : '#e2c340', isChecked ? '#ffffff' : '#111827', isChecked ? 160 : 136);
  }

  drawMirrorPrompt() {
    if (!this.activeMirrorTarget || this.dialogue.active || this.minigameActive || this.busy || this.isStageClear) return;
    const m = this.activeMirrorTarget;
    this.drawBubbleTag(m.x - this.cameraX, m.y - 115, '鏡を回す [SPACE]', '#e2c340', '#111827', 210);
  }

  drawDarknessAndLights() {
    const dark = Math.max(0, 0.88 * (1 - this.lightProgress));
    if (dark <= 0.01) return;
    if (!this.darkCanvas) {
      this.darkCanvas = document.createElement('canvas');
      this.darkCanvas.width = this.width; this.darkCanvas.height = this.height;
    }
    const d = this.darkCanvas.getContext('2d');
    d.globalCompositeOperation = 'source-over';
    d.clearRect(0, 0, this.width, this.height);
    d.fillStyle = `rgba(5, 8, 16, ${dark})`;
    d.fillRect(0, 0, this.width, this.height);

    d.globalCompositeOperation = 'destination-out';
    const hx = this.player.bulbWorldX - this.cameraX;
    const hy = this.player.bulbWorldY;
    const r = 210 + Math.sin(this.player.glowPulse) * 6;
    const grad = d.createRadialGradient(hx, hy, r * 0.72, hx, hy, r);
    grad.addColorStop(0, 'rgba(0,0,0,1)');
    grad.addColorStop(0.65, 'rgba(0,0,0,0.96)');
    grad.addColorStop(0.85, 'rgba(0,0,0,0.65)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    d.fillStyle = grad;
    d.beginPath(); d.arc(hx, hy, r, 0, Math.PI * 2); d.fill();

    // Carve soft visibility along active reflected light beam
    const segs = this.getBeamSegments();
    if (segs.length) {
      d.lineCap = 'round'; d.lineJoin = 'round';
      d.lineWidth = 110;
      d.strokeStyle = 'rgba(0,0,0,0.85)';
      d.beginPath();
      segs.forEach(([x1, y1, x2, y2], i) => {
        if (i === 0) d.moveTo(x1 - this.cameraX, y1);
        d.lineTo(x2 - this.cameraX, y2);
      });
      d.stroke();
    }

    this.ctx.drawImage(this.darkCanvas, 0, 0);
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
  window.stage2Game = new Stage2Game();
});
