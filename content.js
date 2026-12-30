(() => {
  'use strict';

  // Only target controls inside the expanded gallery. The listing has its own arrows.
  const GALLERY = '[data-testid="expanded-gallery"]';

  const BUTTONS = {
    ArrowRight: [
      '[data-testid="arrow-right-background"]',
      '[aria-label="Następny obraz"]',
    ],
    ArrowLeft: [
      '[data-testid="arrow-left-background"]',
      '[aria-label="Poprzedni obraz"]',
    ],
  };

  function isTyping(el) {
    if (!el || !el.tagName) return false;
    const tag = el.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      el.isContentEditable
    );
  }

  function findButton(gallery, key) {
    for (const selector of BUTTONS[key]) {
      const btn = gallery.querySelector(selector);
      if (btn) return btn;
    }
    return null;
  }

  function onKeyDown(event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (isTyping(event.target)) return;

    const gallery = document.querySelector(GALLERY);
    if (!gallery) return; // Ignore key presses while the gallery is closed.

    const button = findButton(gallery, event.key);
    if (!button) return;

    // Avoid double navigation if the site adds its own keyboard handler.
    event.preventDefault();
    event.stopImmediatePropagation();
    button.click();
  }

  window.addEventListener('keydown', onKeyDown, true);
})();
