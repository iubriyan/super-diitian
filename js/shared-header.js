/* ============================================================
   CSE Rocks — Unified Header Across Inner Pages
   ============================================================ */

(function initCseRocksSharedHeader() {
  const STYLE_ID = "cseRocksSharedHeaderStyle";

  function getGreetingByHour(h) {
    if (h >= 5 && h < 12) return "Good Morning ☀️";
    if (h >= 12 && h < 17) return "Good Afternoon 👋";
    if (h >= 17 && h < 21) return "Good Evening 🌆";
    return "Good Night 🌙";
  }

  function injectHeaderStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      header.site-header.cse-sub-header {
        width: 100%;
        padding: 12px 18px 8px;
        background: var(--line, #e2e8f0);
        box-sizing: border-box;
      }
      .cse-sub-header__inner {
        max-width: 1180px;
        width: 100%;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .cse-sub-header__brand {
        display: inline-flex;
        align-items: center;
        text-decoration: none;
      }
      .cse-sub-header__logo {
        height: 44px !important;
        max-height: 44px !important;
        width: auto !important;
        object-fit: contain;
        display: block;
      }
      .cse-sub-header__greeting {
        font-size: 0.85rem;
        font-weight: 700;
        color: #f8fafc;
        background: #1e1b4b;
        border: 1px solid #3730a3;
        padding: 6px 13px;
        border-radius: 999px;
        white-space: nowrap;
      }
      @media (max-width: 480px) {
        .cse-sub-header__logo {
          height: 36px !important;
          max-height: 36px !important;
        }
        .cse-sub-header__greeting {
          font-size: 0.78rem;
          padding: 5px 11px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function renderSubpageHeader() {
    injectHeaderStyles();
    const greetingText = getGreetingByHour(new Date().getHours());

    let headerEl = document.querySelector("header.site-header");
    if (!headerEl) {
      headerEl = document.createElement("header");
      headerEl.className = "site-header";
      document.body.prepend(headerEl);
    }

    headerEl.classList.add("cse-sub-header");
    headerEl.innerHTML = `
      <div class="cse-sub-header__inner">
        <a href="../index.html" class="cse-sub-header__brand" title="CSE Rocks">
          <img class="cse-sub-header__logo" src="../templates/cse-rocks.png" alt="CSE Rocks Logo">
        </a>
        <span class="cse-sub-header__greeting" id="cseSubGreeting">${greetingText}</span>
      </div>
    `;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderSubpageHeader);
  } else {
    renderSubpageHeader();
  }

  setInterval(() => {
    const el = document.getElementById("cseSubGreeting");
    if (el) el.textContent = getGreetingByHour(new Date().getHours());
  }, 30000);
})();