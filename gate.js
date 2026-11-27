/**
 * 三棲爭霸：AI 無人載具競技工坊 · 門禁認證模組
 * 遵循全域資安規範，採用原生 Web Crypto API SHA-256 雜湊驗證，代碼中絕無明文密碼
 */

(function () {
  'use strict';

  const AUTH_KEY = 'tri_arena_access_auth_state';
  const TOKEN_VAL = 'authorized_token_verified';
  // SHA-256 雜湊特徵碼
  const TARGET_HASH = '5cae49b1fea5b5b969cdc931b8338968940c92309aa2339360cdd5c77be4a4ff';

  async function computeSha256(str) {
    const enc = new TextEncoder().encode((str || '').trim());
    const hashBuf = await crypto.subtle.digest('SHA-256', enc);
    const hashArr = Array.from(new Uint8Array(hashBuf));
    return hashArr.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function isAuthorized() {
    try {
      return (
        sessionStorage.getItem(AUTH_KEY) === TOKEN_VAL ||
        localStorage.getItem(AUTH_KEY) === TOKEN_VAL
      );
    } catch (_) {
      return false;
    }
  }

  function setAuthorized() {
    try {
      sessionStorage.setItem(AUTH_KEY, TOKEN_VAL);
      localStorage.setItem(AUTH_KEY, TOKEN_VAL);
    } catch (_) {}
  }

  function clearAuthorized() {
    try {
      sessionStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(AUTH_KEY);
    } catch (_) {}
  }

  function updateLockBtnUI(unlocked) {
    const btn = document.getElementById('btnGateLock');
    if (!btn) return;
    if (unlocked) {
      btn.innerHTML = '🔒 已授權 (點此鎖定)';
      btn.title = '點擊重新鎖定門禁';
      btn.style.borderColor = 'var(--secondary)';
      btn.style.color = 'var(--secondary)';
    } else {
      btn.innerHTML = '🔓 未解鎖';
      btn.title = '請輸入研習通行碼';
      btn.style.borderColor = 'var(--primary)';
      btn.style.color = 'var(--primary)';
    }
  }

  function initGate() {
    const gateOverlay = document.getElementById('gateOverlay');
    const gatePassword = document.getElementById('gatePassword');
    const gateForm = document.getElementById('gateForm');
    const gateError = document.getElementById('gateError');
    const btnGateLock = document.getElementById('btnGateLock');

    if (!gateOverlay) return;

    if (isAuthorized()) {
      gateOverlay.classList.add('hidden');
      document.body.classList.remove('modal-locked');
      updateLockBtnUI(true);
    } else {
      gateOverlay.classList.remove('hidden');
      document.body.classList.add('modal-locked');
      updateLockBtnUI(false);
      setTimeout(() => gatePassword && gatePassword.focus(), 300);
    }

    if (gateForm) {
      gateForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (gateError) gateError.classList.remove('show');

        const val = (gatePassword.value || '').trim();
        if (!val) {
          if (gateError) {
            gateError.textContent = '請輸入研習通行碼';
            gateError.classList.add('show');
          }
          return;
        }

        try {
          const hash = await computeSha256(val);
          if (hash === TARGET_HASH) {
            setAuthorized();
            gateOverlay.classList.add('hidden');
            document.body.classList.remove('modal-locked');
            updateLockBtnUI(true);
            gatePassword.value = '';
          } else {
            if (gateError) {
              gateError.textContent = '通行碼驗證不符，請重新輸入';
              gateError.classList.add('show');
            }
            gatePassword.value = '';
            gatePassword.focus();
          }
        } catch (err) {
          console.error(err);
          if (gateError) {
            gateError.textContent = '驗證計算異常，請重整頁面後再試';
            gateError.classList.add('show');
          }
        }
      });
    }

    if (btnGateLock) {
      btnGateLock.addEventListener('click', function () {
        if (isAuthorized()) {
          if (confirm('確定要將研習系統門禁重新鎖定嗎？')) {
            clearAuthorized();
            gateOverlay.classList.remove('hidden');
            document.body.classList.add('modal-locked');
            updateLockBtnUI(false);
            if (gatePassword) {
              gatePassword.value = '';
              setTimeout(() => gatePassword.focus(), 200);
            }
          }
        } else {
          gateOverlay.classList.remove('hidden');
          document.body.classList.add('modal-locked');
          if (gatePassword) gatePassword.focus();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGate);
  } else {
    initGate();
  }
})();
