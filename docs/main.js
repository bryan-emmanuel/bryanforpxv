/**
 * Bryan for PXV — Progressive Detail & Contact Enhancements
 * Zero external dependencies; degrades gracefully when JavaScript is disabled.
 */
(() => {
  const toggleAllBtn = document.getElementById('toggle-all-priorities-btn');
  const priorityDisclosures = Array.from(
    document.querySelectorAll('#priorities .progressive-disclosure')
  );

  function syncToggleAllLabel() {
    if (!toggleAllBtn || priorityDisclosures.length === 0) return;
    const allOpen = priorityDisclosures.every((el) => el.open);
    toggleAllBtn.textContent = allOpen ? 'Collapse details' : 'Expand all details';
    toggleAllBtn.setAttribute('aria-pressed', String(allOpen));
  }

  if (toggleAllBtn && priorityDisclosures.length > 0) {
    toggleAllBtn.hidden = false;
    syncToggleAllLabel();

    toggleAllBtn.addEventListener('click', () => {
      const shouldOpen = !priorityDisclosures.every((el) => el.open);
      for (const el of priorityDisclosures) {
        el.open = shouldOpen;
      }
      syncToggleAllLabel();
    });

    for (const el of priorityDisclosures) {
      el.addEventListener('toggle', syncToggleAllLabel);
    }
  }

  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-email-feedback');
  const EMAIL = 'bryan@bryanforpxv.com';

  if (copyBtn && copyFeedback) {
    let resetTimer = null;
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyFeedback.textContent = 'Copied bryan@bryanforpxv.com';
      } catch {
        copyFeedback.textContent = EMAIL;
      }
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyFeedback.textContent = '';
      }, 3500);
    });
  }
})();
