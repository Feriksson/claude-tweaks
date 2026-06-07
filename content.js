(function () {
  const STORAGE_KEY = "claudeTweaks";
  const DEFAULTS = { width: 90, fontSize: 1.8 };
  let config = { ...DEFAULTS };

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { config = { ...config, ...JSON.parse(saved) }; } catch (e) { /* ignore */ }
  }

  const ICON_URL = chrome.runtime.getURL("icons/icon128.png");
  const VERSION = chrome.runtime.getManifest().version;
  const GITHUB_URL = "https://github.com/Feriksson";

  const styleEl = document.createElement("style");
  styleEl.id = "ct-style";
  document.head.appendChild(styleEl);

  function applyStyles() {
    styleEl.textContent = `
      /* Landing page (sin conversación iniciada) */
      main .max-w-2xl { max-width: ${config.width}% !important; }

      /* Chat activo (después del primer mensaje) */
      .max-w-3xl.flex-1.flex-col { max-width: ${config.width}% !important; }
      .max-w-3xl.flex-1.flex-col * { font-size: ${config.fontSize}rem !important; }
      .flex-1.flex.flex-col.px-4.max-w-3xl.mx-auto.w-full.pt-1 { max-width: 100% !important; }
    `;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }
  applyStyles();

  const btn = document.createElement("button");
  btn.id = "ct-btn";
  btn.type = "button";
  btn.setAttribute("aria-label", "Abrir Claude Tweaks");
  btn.title = "Claude Tweaks";
  btn.innerHTML = `<img src="${ICON_URL}" alt="" draggable="false">`;
  document.body.appendChild(btn);

  const panel = document.createElement("div");
  panel.id = "ct-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Claude Tweaks settings");
  panel.innerHTML = `
    <div id="ct-header">
      <div class="ct-brand">
        <img src="${ICON_URL}" alt="" class="ct-logo" draggable="false">
        <span>Claude Tweaks</span>
      </div>
      <div class="ct-header-actions">
        <a id="ct-github" href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer" title="GitHub del autor" aria-label="GitHub del autor">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1-.02-1.96-3.2.69-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.07 0 0 .97-.31 3.17 1.18.92-.26 1.9-.39 2.88-.39.98 0 1.96.13 2.88.39 2.2-1.49 3.17-1.18 3.17-1.18.62 1.6.23 2.78.11 3.07.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>
        </a>
        <button id="ct-close" type="button" aria-label="Cerrar">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
    <div class="ct-body">
      <div class="ct-row">
        <div class="ct-row-head">
          <label for="ct-width">Ancho del chat</label>
          <span id="ct-width-val" class="ct-val">${config.width}%</span>
        </div>
        <input type="range" id="ct-width" min="50" max="100" step="1" value="${config.width}">
      </div>
      <div class="ct-row">
        <div class="ct-row-head">
          <label for="ct-font">Tamaño de letra</label>
          <span id="ct-font-val" class="ct-val">${config.fontSize.toFixed(2)}rem</span>
        </div>
        <input type="range" id="ct-font" min="1.0" max="3.0" step="0.05" value="${config.fontSize}">
      </div>
      <button id="ct-reset" type="button">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
        <span>Restablecer</span>
      </button>
    </div>
    <div id="ct-footer">v${VERSION}</div>
  `;
  document.body.appendChild(panel);

  const $width = panel.querySelector("#ct-width");
  const $widthVal = panel.querySelector("#ct-width-val");
  const $font = panel.querySelector("#ct-font");
  const $fontVal = panel.querySelector("#ct-font-val");

  let panelVisible = false;
  function setPanel(open) {
    panelVisible = open;
    panel.classList.toggle("ct-open", open);
    btn.classList.toggle("ct-active", open);
  }

  btn.addEventListener("click", () => setPanel(!panelVisible));
  panel.querySelector("#ct-close").addEventListener("click", () => setPanel(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panelVisible) setPanel(false);
  });

  $width.addEventListener("input", function () {
    config.width = parseFloat(this.value);
    $widthVal.textContent = config.width + "%";
    applyStyles();
  });

  $font.addEventListener("input", function () {
    config.fontSize = parseFloat(this.value);
    $fontVal.textContent = config.fontSize.toFixed(2) + "rem";
    applyStyles();
  });

  panel.querySelector("#ct-reset").addEventListener("click", () => {
    config = { ...DEFAULTS };
    $width.value = config.width;
    $font.value = config.fontSize;
    $widthVal.textContent = config.width + "%";
    $fontVal.textContent = config.fontSize.toFixed(2) + "rem";
    applyStyles();
  });
})();
