/* Theme preference is local to this site; no network requests or tracking. */
(() => {
  const storageKey = 'tinkerblazed-projects-theme';
  const valid = new Set(['system', 'light', 'dark']);
  let preference = 'system';
  try {
    const saved = localStorage.getItem(storageKey);
    if (valid.has(saved)) preference = saved;
  } catch { /* use system preference when storage is unavailable */ }
  const apply = (value) => {
    preference = valid.has(value) ? value : 'system';
    if (preference === 'system') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.dataset.theme = preference;
  };
  apply(preference);
  document.addEventListener('DOMContentLoaded', () => {
    const control = document.getElementById('theme-choice');
    if (!control) return;
    control.value = preference;
    control.addEventListener('change', () => {
      apply(control.value);
      try { localStorage.setItem(storageKey, preference); } catch { /* choice still applies on this page */ }
    });
  });
})();
