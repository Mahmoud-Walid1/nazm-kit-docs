(function initNazmDocs() {
  const html = document.documentElement;
  const langBtn = document.getElementById('langToggle');
  const copyBtn = document.getElementById('copyEmailBtn');
  const printBtn = document.getElementById('printGuideBtn');

  function setLanguage(lang) {
    html.setAttribute('data-lang', lang);
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
      setLanguage(current === 'ar' ? 'en' : 'ar');
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-copy') || 'mahmoud968542@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.setAttribute('data-copied', 'true');
        const statusEl = copyBtn.querySelector('[data-copy-label]');
        if (statusEl) {
          const prevAr = statusEl.getAttribute('data-ar-prev') || statusEl.textContent;
          statusEl.setAttribute('data-ar-prev', prevAr);
          statusEl.textContent = html.getAttribute('data-lang') === 'en' ? 'Copied' : 'تم النسخ';
          setTimeout(() => {
            statusEl.textContent = prevAr;
            copyBtn.removeAttribute('data-copied');
          }, 2000);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
})();
