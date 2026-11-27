/**
 * 三棲爭霸：AI 無人載具競技工坊 · 主控制腳本 (app.js)
 * 包含：布景切換、字級縮放、分頁切換、互動簡報燈箱與音效控制
 */

(function () {
  'use strict';

  // ---------------- 1. 布景與字級設定記憶 ----------------
  const THEME_KEY = 'tri_arena_theme_pref';
  const FONT_KEY = 'tri_arena_font_pref';

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    document.querySelectorAll('.btn-theme-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
  }

  function applyFont(font) {
    document.documentElement.dataset.font = font;
    try { localStorage.setItem(FONT_KEY, font); } catch (_) {}
    document.querySelectorAll('.btn-font-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.font === font);
    });
  }

  // ---------------- 2. 分頁標籤導航控制 ----------------
  const HASH_MAP = {
    '#portal': 'tab-portal',
    '#decks': 'tab-decks',
    '#bridge': 'tab-bridge',
    '#arena': 'tab-arena',
    '#teacher': 'tab-teacher'
  };

  const TAB_TO_HASH = {
    'tab-portal': '#portal',
    'tab-decks': '#decks',
    'tab-bridge': '#bridge',
    'tab-arena': '#arena',
    'tab-teacher': '#teacher'
  };

  function switchTab(tabId) {
    const pane = document.getElementById(tabId);
    if (!pane) return;

    // 更新分頁按鈕狀態
    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    // 更新內容區塊
    document.querySelectorAll('.tab-pane').forEach(p => {
      p.classList.toggle('active', p.id === tabId);
    });

    // 同步 Hash
    if (TAB_TO_HASH[tabId] && location.hash !== TAB_TO_HASH[tabId]) {
      history.replaceState(null, '', TAB_TO_HASH[tabId]);
    }

    // 滾動回到頂部視角（若在下方）
    if (window.scrollY > 160) {
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  }

  // ---------------- 3. 互動簡報燈箱系統 (Deck Lightbox) ----------------
  function openDeckModal(deckUrl, title) {
    const modal = document.getElementById('deckModal');
    const frame = document.getElementById('deckModalFrame');
    const titleEl = document.getElementById('deckModalTitle');
    const extLink = document.getElementById('deckModalExtLink');

    if (!modal || !frame) return;

    titleEl.textContent = title || '互動簡報檢視器';
    frame.src = deckUrl;
    if (extLink) extLink.href = deckUrl;

    modal.classList.add('active');
    document.body.classList.add('modal-locked');
  }

  function closeDeckModal() {
    const modal = document.getElementById('deckModal');
    const frame = document.getElementById('deckModalFrame');
    if (!modal) return;

    modal.classList.remove('active');
    document.body.classList.remove('modal-locked');
    if (frame) frame.src = 'about:blank';
  }

  // ---------------- 4. 浮動音樂開關 ----------------
  let bgmPlaying = false;
  let bgmAudio = null;

  function toggleBgm() {
    const islandFrame = document.querySelector('.island-viewport iframe');
    const btn = document.getElementById('btnBgmToggle');

    // 優先切換島嶼內建背景音樂
    try {
      if (islandFrame && islandFrame.contentWindow && islandFrame.contentWindow.islandMusic) {
        islandFrame.contentWindow.islandMusic.toggle();
        const isOn = !btn.classList.contains('muted');
        btn.classList.toggle('muted', isOn);
        btn.innerHTML = isOn ? '🔇 音樂：關' : '🔊 音樂：開';
        return;
      }
    } catch (_) {}

    // 本地備援音訊播放
    if (!bgmAudio) {
      bgmAudio = new Audio('assets/island/sounds/bgm.mp3');
      bgmAudio.loop = true;
      bgmAudio.volume = 0.4;
    }

    if (bgmPlaying) {
      bgmAudio.pause();
      bgmPlaying = false;
      if (btn) btn.innerHTML = '🔇 音樂：關';
    } else {
      bgmAudio.play().then(() => {
        bgmPlaying = true;
        if (btn) btn.innerHTML = '🔊 音樂：開';
      }).catch(e => console.log('Audio autoplay prevented:', e));
    }
  }

  // ---------------- 5. 初始化與事件綁定 ----------------
  function initApp() {
    // 讀取布景與字級
    try {
      const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
      const savedFont = localStorage.getItem(FONT_KEY) || 'medium';
      applyTheme(savedTheme);
      applyFont(savedFont);
    } catch (_) {}

    // 布景按鈕點擊
    document.querySelectorAll('.btn-theme-pill').forEach(btn => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
    });

    // 字級按鈕點擊
    document.querySelectorAll('.btn-font-pill').forEach(btn => {
      btn.addEventListener('click', () => applyFont(btn.dataset.font));
    });

    // 分頁按鈕點擊
    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // 根據 Hash 初始化分頁
    const currentHash = location.hash.toLowerCase();
    if (HASH_MAP[currentHash]) {
      switchTab(HASH_MAP[currentHash]);
    } else {
      switchTab('tab-portal');
    }

    // 監聽 Hash 改變
    window.addEventListener('hashchange', () => {
      const h = location.hash.toLowerCase();
      if (HASH_MAP[h]) switchTab(HASH_MAP[h]);
    });

    // 綁定簡報點擊（燈箱開啟）
    document.querySelectorAll('[data-deck-url]').forEach(el => {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        const url = this.getAttribute('data-deck-url');
        const title = this.getAttribute('data-deck-title');
        openDeckModal(url, title);
      });
    });

    // 燈箱關閉按鈕
    const modalClose = document.getElementById('deckModalClose');
    if (modalClose) modalClose.addEventListener('click', closeDeckModal);

    const deckModal = document.getElementById('deckModal');
    if (deckModal) {
      deckModal.addEventListener('click', function (e) {
        if (e.target === this) closeDeckModal();
      });
    }

    // ESC 鍵關閉燈箱
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDeckModal();
    });

    // 音樂切換按鈕
    const btnBgm = document.getElementById('btnBgmToggle');
    if (btnBgm) btnBgm.addEventListener('click', toggleBgm);

    // 暴露全域方便調用
    window.TriArena = {
      switchTab,
      applyTheme,
      applyFont,
      openDeckModal,
      closeDeckModal,
      toggleBgm
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
