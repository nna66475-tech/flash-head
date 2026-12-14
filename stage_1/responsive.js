// Shared 1920x1080 Uniform Responsive Scaler + Forced Landscape + Natural Touch Gestures (Drag to Walk / Long-Press to FLASH)
(function () {
  const BASE_W = 1920;
  const BASE_H = 1080;
  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  let isRotatedPortrait = false;

  function fitGameWrapper() {
    const wrapper = document.getElementById('game-wrapper');
    if (!wrapper) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    wrapper.style.width = BASE_W + 'px';
    wrapper.style.height = BASE_H + 'px';
    wrapper.style.position = 'fixed';
    wrapper.style.left = '50%';
    wrapper.style.top = '50%';
    wrapper.style.transformOrigin = 'center center';

    if (isTouch && vh > vw) {
      // Force landscape display even when phone is held upright or rotation-locked!
      isRotatedPortrait = true;
      const scale = Math.min(vh / BASE_W, vw / BASE_H);
      wrapper.style.transform = `translate(-50%, -50%) rotate(90deg) scale(${scale})`;
    } else {
      isRotatedPortrait = false;
      const scale = Math.min(vw / BASE_W, vh / BASE_H);
      wrapper.style.transform = `translate(-50%, -50%) scale(${scale})`;
    }
  }

  function dispatchKey(type, key, code) {
    const ev = new KeyboardEvent(type, { key, code, bubbles: true, cancelable: true });
    window.dispatchEvent(ev);
  }

  function setupTouchGestures() {
    if (!isTouch) return;
    document.body.classList.add('is-touch-device');

    // Try native landscape lock on first interaction (works on Android Chrome / PWA)
    window.addEventListener('touchstart', () => {
      try {
        if (screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('landscape').catch(() => {});
        }
      } catch (e) {}
    }, { once: true, passive: true });

    let activeId = null;
    let startAxis = 0;
    let moveDir = 0; // -1 left, 0 none, 1 right
    let longPressTimer = null;
    let isFlashing = false;

    const getGameX = (touch) => (isRotatedPortrait ? touch.clientY : touch.clientX);

    const stopAll = () => {
      if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
      if (moveDir === 1) dispatchKey('keyup', 'w', 'KeyW');
      if (moveDir === -1) dispatchKey('keyup', 'a', 'KeyA');
      moveDir = 0;
      if (isFlashing) {
        dispatchKey('keyup', 'f', 'KeyF');
        isFlashing = false;
      }
      activeId = null;
    };

    window.addEventListener('touchstart', (e) => {
      // Ignore touches on modals, buttons, sliders, or inputs
      if (e.target && e.target.closest && e.target.closest('button, input, .menu-modal-overlay.active, .help-modal-overlay.active, .item-modal-overlay.active, .minigame-modal-overlay.active, .home-title-overlay.active, .stage-select-overlay.active, .report-zoom-overlay.active')) {
        return;
      }
      if (activeId !== null || e.touches.length === 0) return;
      const t = e.touches[0];
      activeId = t.identifier;
      startAxis = getGameX(t);
      moveDir = 0;
      isFlashing = false;

      // Long-press (holding finger still for 220ms) -> Charge FLASH!
      longPressTimer = setTimeout(() => {
        if (activeId !== null && moveDir === 0) {
          isFlashing = true;
          dispatchKey('keydown', 'f', 'KeyF');
        }
      }, 220);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (activeId === null) return;
      let t = null;
      for (let i = 0; i < e.touches.length; i++) {
        if (e.touches[i].identifier === activeId) { t = e.touches[i]; break; }
      }
      if (!t) return;

      const delta = getGameX(t) - startAxis;
      if (Math.abs(delta) > 20) {
        // Cancel FLASH long-press once finger starts sliding
        if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
        if (isFlashing) {
          dispatchKey('keyup', 'f', 'KeyF');
          isFlashing = false;
        }
        const newDir = delta > 0 ? 1 : -1;
        if (newDir !== moveDir) {
          if (moveDir === 1) dispatchKey('keyup', 'w', 'KeyW');
          if (moveDir === -1) dispatchKey('keyup', 'a', 'KeyA');
          moveDir = newDir;
          if (moveDir === 1) dispatchKey('keydown', 'w', 'KeyW');
          if (moveDir === -1) dispatchKey('keydown', 'a', 'KeyA');
        }
      }
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
      if (activeId === null) return;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === activeId) {
          stopAll();
          break;
        }
      }
    }, { passive: true });

    window.addEventListener('touchcancel', stopAll, { passive: true });
  }

  window.addEventListener('resize', fitGameWrapper);
  window.addEventListener('orientationchange', () => setTimeout(fitGameWrapper, 120));
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      fitGameWrapper();
      setupTouchGestures();
    });
  } else {
    fitGameWrapper();
    setupTouchGestures();
  }
})();
