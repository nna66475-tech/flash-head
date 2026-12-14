try { if (localStorage.getItem('flashHeadLang') === 'en') document.addEventListener('DOMContentLoaded', () => document.body.classList.add('lang-en')); } catch (e) {}
// FLASH HEAD - STAGE 10 [ENDING: Route A (Peaceful Slumber) & Route B (The Last Flash)]
const S1 = '../stage_1/';

class EndingAudio {
  constructor() {
    this.ctx = null;
    this.seNext = new Audio(S1 + 'SE/決定ボタンを押す2.mp3');
    this.seNext.volume = 0.45;
  }
  init() {
    if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) this.ctx = new AC(); }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  playNext() {
    this.init();
    try { this.seNext.currentTime = 0; this.seNext.play().catch(() => {}); } catch (e) {}
  }
  playWarmChord(isRouteB) {
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const notes = isRouteB ? [261.63, 329.63, 392.0, 523.25, 659.25] : [220.0, 261.63, 329.63, 392.0];
      notes.forEach((f, i) => {
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = 'sine';
        const st = now + i * 0.14;
        osc.frequency.setValueAtTime(f, st);
        gain.gain.setValueAtTime(0.001, st);
        gain.gain.linearRampToValueAtTime(0.09, st + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, st + 2.4);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(st); osc.stop(st + 2.5);
      });
    } catch (e) {}
  }
}

class Stage10Ending {
  constructor() {
    this.canvas = document.getElementById('endingCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.width = 1920;
    this.height = 1080;
    this.audio = new EndingAudio();

    const params = new URLSearchParams(window.location.search);
    this.route = (params.get('route') || 'B').toUpperCase() === 'A' ? 'A' : 'B';
    this.isRouteB = this.route === 'B';

    this.sceneProgress = 0;
    this.whiteFlash = this.isRouteB ? 1.0 : 0.0;
    this.eyesOpen = false;
    this.finished = false;
    this.endPhoto = new Image();
    this.endPhoto.src = '../photo_end.avif';

    this.script = this.isRouteB
      ? [
          { speaker: '', jp: '――まばゆい閃光が、静かな病室を照らし出す。', en: '-- A blinding flash illuminates the quiet hospital room.' },
          { speaker: 'ルーシー', jp: '「……っ！ お父さん！？ 目が……目が覚めたの！？」', en: '"...Dad?! Your eyes... you\'re awake?!"', openEyes: true },
          { speaker: '老人', jp: '「……ルーシー……エリオ……レイ……」', en: '"...Lucy... Elio... Ray..."', openEyes: true },
          { speaker: 'エリオ＆レイ', jp: '「おじいちゃん！！ ボクたちの名前、覚えててくれたんだ！！」', en: '"Grandpa!! You remembered our names!!"', openEyes: true },
          { speaker: '老人', jp: '「……ああ。もう、忘れんよ……」', en: '"...Yes. I will never forget again..."', openEyes: true },
          { speaker: '老人', jp: '「……ありがとう。」', en: '"...Thank you."', openEyes: true }
        ]
      : [
          { speaker: '', jp: '――フラッシュは背を向け、自分の「研究所」へと帰っていった。', en: '-- Flash turned away and returned to his "laboratory."' },
          { speaker: '', jp: '現実の病室には、穏やかな夕陽が差し込んでいる。', en: 'Warm evening sunlight fills the quiet hospital room.' },
          { speaker: 'ルーシー', jp: '「お父さん……すごく穏やかな顔をしてるね。」', en: '"Dad... he looks so peaceful."' },
          { speaker: 'エリオ＆レイ', jp: '「おじいちゃん、おやすみなさい。またね。」', en: '"Goodnight, Grandpa. See you again."' },
          { speaker: '', jp: '大好きな家族に囲まれながら、老人は安らかに目を閉じた――。', en: 'Surrounded by his beloved family, the old man peacefully closed his eyes.' }
        ];

    this.idx = -1;
    this.setupUI();
    this.advance(false);
    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  }

  setupUI() {
    const box = document.getElementById('endingDialogueBox');
    box.addEventListener('click', () => this.advance(true));
    window.addEventListener('keydown', (e) => {
      if (!this.finished && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        this.advance(true);
      }
    });

    const otherBtn = document.getElementById('btnOtherRoute');
    otherBtn.textContent = this.isRouteB ? 'ROUTE A（安らかな眠り）を見る' : 'ROUTE B（真エンディング）を見る';
    otherBtn.addEventListener('click', () => {
      window.location.href = `index.html?route=${this.isRouteB ? 'A' : 'B'}`;
    });
    document.getElementById('btnBackStage9').addEventListener('click', () => {
      window.location.href = '../stage_9/index.html';
    });
    document.getElementById('btnBackStage1').addEventListener('click', () => {
      window.location.href = '../stage_1/index.html';
    });
  }

  advance(fromUser) {
    if (this.finished) return;
    if (fromUser) this.audio.playNext();
    this.idx++;
    if (this.idx < this.script.length) {
      const line = this.script[this.idx];
      if (line.openEyes) this.eyesOpen = true;
      if (this.idx === 1 || this.idx === this.script.length - 1) this.audio.playWarmChord(this.isRouteB);
      document.getElementById('endingSpeaker').textContent = line.speaker;
      document.getElementById('endingTextJp').textContent = line.jp;
      document.getElementById('endingTextEn').textContent = line.en;
    } else {
      this.finished = true;
      document.getElementById('endingDialogueBox').classList.add('hidden');
      document.getElementById('endBadge').textContent = this.isRouteB ? 'TRUE END // ROUTE B' : 'END // ROUTE A';
      document.getElementById('endTitle').textContent = this.isRouteB ? '「ありがとう」' : '「安らかな眠り」';
      document.getElementById('endSub').textContent = 'FLASH HEAD — FIN';
      document.getElementById('endCardOverlay').classList.add('active');
      this.audio.playWarmChord(this.isRouteB);
    }
  }

  drawHospitalScene(t) {
    const ctx = this.ctx;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, this.width, this.height);

    if (this.endPhoto && this.endPhoto.complete && this.endPhoto.naturalWidth > 0) {
      const iw = this.endPhoto.naturalWidth;
      const ih = this.endPhoto.naturalHeight;
      const scale = Math.max(this.width / iw, this.height / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(this.endPhoto, (this.width - dw) / 2, (this.height - dh) / 2, dw, dh);
    }

    // Soft floating light particles
    ctx.save();
    for (let i = 0; i < 24; i++) {
      const px = (i * 97 + t * 18) % this.width;
      const py = 140 + Math.sin(t + i) * 60 + (i % 5) * 140;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath(); ctx.arc(px, py, 3 + (i % 3), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  loop(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    if (this.whiteFlash > 0) this.whiteFlash = Math.max(0, this.whiteFlash - dt * 0.7);

    this.drawHospitalScene(now * 0.001);
    if (this.whiteFlash > 0) {
      this.ctx.save();
      this.ctx.fillStyle = `rgba(255, 255, 255, ${this.whiteFlash})`;
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.ctx.restore();
    }
    requestAnimationFrame((t) => this.loop(t));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.stage10Ending = new Stage10Ending();
});
