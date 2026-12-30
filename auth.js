(() => {
  const SESSION_KEY = "sos_report_auth_v1";
  const PAYLOAD_URL = "auth-payload.json?v=9";

  const body = document.body;
  const gate = document.getElementById("authGate");
  const form = document.getElementById("authForm");
  const userInput = document.getElementById("authUser");
  const passInput = document.getElementById("authPass");
  const submitBtn = document.getElementById("authSubmit");
  const errorEl = document.getElementById("authError");
  const lockBtn = document.getElementById("lockBtn");
  const credsBody = document.getElementById("appCredsBody");

  let payloadCache = null;

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  async function loadPayload() {
    if (payloadCache) return payloadCache;
    const res = await fetch(PAYLOAD_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Unable to load encrypted credential bundle.");
    payloadCache = await res.json();
    return payloadCache;
  }

  async function decryptBundle(bundle, username, password) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Web Crypto API unavailable. Open this report over HTTPS or localhost.");
    }
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      enc.encode(`${username}:${password}`),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );
    const key = await window.crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: b64ToBytes(bundle.salt),
        iterations: bundle.iterations,
        hash: "SHA-256",
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
    const plainBuf = await window.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: b64ToBytes(bundle.iv) },
      key,
      b64ToBytes(bundle.ct)
    );
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  function copyText(text, btn) {
    const done = () => {
      const prev = btn.textContent;
      btn.textContent = "Copied";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove("copied");
      }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } finally {
      document.body.removeChild(ta);
    }
  }

  function renderCredentials(apps) {
    if (!credsBody) return;
    credsBody.innerHTML = apps
      .map((app, i) => {
        const host = app.url.replace(/^https?:\/\//, "");
        return `
      <tr>
        <td><strong>${escapeHtml(app.name)}</strong></td>
        <td><a href="${escapeHtml(app.url)}" target="_blank" rel="noopener">${escapeHtml(host)}</a></td>
        <td>
          <div class="cred-field">
            <code class="cred-val">${escapeHtml(app.username)}</code>
            <button type="button" class="cred-action" data-copy-idx="${i}" data-copy-kind="username">Copy</button>
          </div>
        </td>
        <td>
          <div class="cred-field">
            <code class="cred-val" data-pass-idx="${i}" data-revealed="false">&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</code>
            <button type="button" class="cred-action" data-toggle-idx="${i}">Show</button>
            <button type="button" class="cred-action" data-copy-idx="${i}" data-copy-kind="password">Copy</button>
          </div>
        </td>
        <td>${escapeHtml(app.notes || "")}</td>
      </tr>`;
      })
      .join("");

    credsBody.querySelectorAll("[data-toggle-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.toggleIdx);
        const valEl = credsBody.querySelector(`[data-pass-idx="${idx}"]`);
        const revealed = valEl.dataset.revealed === "true";
        if (revealed) {
          valEl.innerHTML = "&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;";
          valEl.dataset.revealed = "false";
          btn.textContent = "Show";
        } else {
          valEl.textContent = apps[idx].password;
          valEl.dataset.revealed = "true";
          btn.textContent = "Hide";
        }
      });
    });

    credsBody.querySelectorAll("[data-copy-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.copyIdx);
        const kind = btn.dataset.copyKind;
        copyText(apps[idx][kind], btn);
      });
    });
  }

  function unlock(data) {
    renderCredentials(Array.isArray(data.apps) ? data.apps : []);
    body.classList.remove("auth-locked");
    gate.setAttribute("aria-hidden", "true");
    if (errorEl) errorEl.textContent = "";
    if (passInput) passInput.value = "";
  }

  function lock() {
    sessionStorage.removeItem(SESSION_KEY);
    if (credsBody) credsBody.innerHTML = "";
    body.classList.add("auth-locked");
    gate.setAttribute("aria-hidden", "false");
    if (errorEl) errorEl.textContent = "";
    if (passInput) passInput.value = "";
    if (userInput) userInput.focus();
  }

  if (lockBtn) {
    lockBtn.addEventListener("click", lock);
  }

  // Restore unlocked state for current browser tab session
  const saved = sessionStorage.getItem(SESSION_KEY);
  if (saved) {
    try {
      const data = JSON.parse(saved);
      if (data && Array.isArray(data.apps)) {
        unlock(data);
      } else {
        sessionStorage.removeItem(SESSION_KEY);
      }
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    }
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = (userInput.value || "").trim();
      const password = passInput.value || "";
      if (!username || !password) {
        errorEl.textContent = "Enter both username and password.";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Verifying…";
      errorEl.textContent = "";

      try {
        const bundle = await loadPayload();
        const data = await decryptBundle(bundle, username, password);
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
        unlock(data);
      } catch (err) {
        const isFetchOrCrypto = err && /Web Crypto|encrypted credential/.test(err.message || "");
        errorEl.textContent = isFetchOrCrypto
          ? err.message
          : "Invalid username or password. Please try again.";
        passInput.value = "";
        passInput.focus();
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Unlock Report";
      }
    });
  }
})();
