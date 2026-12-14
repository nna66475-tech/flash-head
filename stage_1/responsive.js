// Shared 1920x1080 Uniform Responsive Scaler + Smartphone/iPad Touch Controls
(function () {
  const BASE_W = 1920;
  const BASE_H = 1080;

  function fitGameWrapper() {
    const wrapper = document.getElementById('game-wrapper');
    if (!wrapper) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / BASE_W, vh / BASE_H);
    wrapper.style.width = BASE_W + 'px';
    wrapper.style.height = BASE_H + 'px';
    wrapper.style.position = 'fixed';
    wrapper.style.left = '50%';
    wrapper.style.top = '50%';
    wrapper.style.transformOrigin = 'center center';
    wrapper.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }

  function dispatchKey(type, key, code) {
    const ev = new KeyboardEvent(type, { key, code, bubbles: true, cancelable: true });
    window.dispatchEvent(ev);
  }

  function setupTouchControls() {
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    if (!isTouch) return;
    if (document.getElementById('touchControlsLayer')) return;

    const layer = document.createElement('div');
    layer.id = 'touchControlsLayer';
    layer.className = 'touch-controls-layer';
    layer.innerHTML = `
      <div class="touch-dpad">
        <button type="button" id="touchBtnLeft" class="touch-btn" aria-label="後退">◀</button>
        <button type="button" id="touchBtnRight" class="touch-btn" aria-label="前進">▶</button>
      </div>
      <div class="touch-actions">
        <button type="button" id="touchBtnAction" class="touch-btn touch-btn-action" aria-label="調べる">👆</button>
        <button type="button" id="touchBtnFlash" class="touch-btn touch-btn-flash" aria-label="FLASH">⚡</button>
      </div>
    `;
    document.body.appendChild(layer);

    const bindHold = (id, key, code) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      const down = (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.add('active');
        dispatchKey('keydown', key, code);
      };
      const up = (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.classList.remove('active');
        dispatchKey('keyup', key, code);
      };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', up);
      btn.addEventListener('pointerleave', up);
    };

    bindHold('touchBtnLeft', 'a', 'KeyA');
    bindHold('touchBtnRight', 'w', 'KeyW');
    bindHold('touchBtnFlash', 'f', 'KeyF');

    const actionBtn = document.getElementById('touchBtnAction');
    if (actionBtn) {
      actionBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        actionBtn.classList.add('active');
        dispatchKey('keydown', ' ', 'Space');
      });
      const actionUp = (e) => {
        e.preventDefault();
        e.stopPropagation();
        actionBtn.classList.remove('active');
        dispatchKey('keyup', ' ', 'Space');
      };
      actionBtn.addEventListener('pointerup', actionUp);
      actionBtn.addEventListener('pointercancel', actionUp);
    }
  }

  window.addEventListener('resize', fitGameWrapper);
  window.addEventListener('orientationchange', () => setTimeout(fitGameWrapper, 120));
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      fitGameWrapper();
      setupTouchControls();
    });
  } else {
    fitGameWrapper();
    setupTouchControls();
  }
})();
