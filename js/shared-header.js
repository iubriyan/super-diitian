/* ============================================================
   CSE Rocks — Unified Header Across Inner Pages (Light Theme)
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
        padding: 14px 18px 8px;
        background: transparent !important;
        box-sizing: border-box;
      }

      .cse-sub-header__inner {
        position: relative;
        overflow: hidden;
        max-width: 1100px;
        width: 100%;
        margin: 0 auto;
        padding: 11px 20px;
        border-radius: 22px;
        background: linear-gradient(135deg, #ffffff 0%, #f4f8ff 52%, #eef4ff 100%);
        border: 1.5px solid #cfe0f5;
        box-shadow:
          0 10px 24px rgba(15, 23, 42, 0.06),
          inset 0 1px 0 rgba(255, 255, 255, 0.9);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        box-sizing: border-box;
      }

      .cse-sub-header__brand {
        display: inline-flex;
        align-items: center;
        text-decoration: none;
        padding: 2px 4px;
        border-radius: 12px;
        transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .cse-sub-header__brand:hover {
        transform: translateY(-1px) scale(1.03);
      }

      .cse-sub-header__logo {
        height: 54px !important;
        max-height: 54px !important;
        width: auto !important;
        object-fit: contain;
        display: block;
      }

      .cse-sub-header__greeting {
        font-size: 0.85rem;
        font-weight: 700;
        color: #1e3a8a;
        background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%);
        border: 1px solid #bfdbfe;
        padding: 7px 15px;
        border-radius: 999px;
        white-space: nowrap;
        box-shadow: 0 3px 10px rgba(37, 99, 235, 0.08);
      }

      @media (max-width: 520px) {
        header.site-header.cse-sub-header {
          padding: 10px 14px 6px;
        }

        .cse-sub-header__inner {
          padding: 9px 14px;
          border-radius: 18px;
          gap: 10px;
        }

        .cse-sub-header__logo {
          height: 44px !important;
          max-height: 44px !important;
        }

        .cse-sub-header__greeting {
          font-size: 0.76rem;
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