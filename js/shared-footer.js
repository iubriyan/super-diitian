/* ============================================================
   Super DIITian — Exact Shared Footer Across All Pages
   ============================================================ */

(function initSuperDiitianFooter() {
  const FOOTER_HTML = `
    <div class="site-footer__card">
      <div class="footer-top">
        <div class="footer-brand">
          <span class="footer-badge">🚀 Built for DIITians</span>
        </div>
        <div class="footer-links">
          <a href="https://www.facebook.com/share/1C4VXsD7J7/" target="_blank" rel="noopener"><strong>Say Hello 👋</strong></a>
          <span class="link-divider">•</span>
          <a href="https://diit.edu.bd" target="_blank" rel="noopener">DIIT Official Website</a>
        </div>
      </div>

      <div class="footer-divider"></div>

      <div class="footer-bottom">
        <p class="footer-credits">
          Brain: <a href="https://www.facebook.com/riyan.iftekhar" target="_blank" rel="noopener noreferrer"><strong>Riyan</strong></a>
          <span class="credit-divider">|</span>
          Backup Brain: <strong>Al Mama</strong>
        </p>
        <p class="footer-copy">&copy; 2026 Super DIITian. All rights reserved.</p>
      </div>
    </div>
  `;

  function renderExactFooter() {
    let footerEl = document.querySelector("footer.site-footer");
    if (!footerEl) {
      footerEl = document.createElement("footer");
      footerEl.className = "site-footer";
      document.body.appendChild(footerEl);
    }
    footerEl.innerHTML = FOOTER_HTML;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderExactFooter);
  } else {
    renderExactFooter();
  }
})();