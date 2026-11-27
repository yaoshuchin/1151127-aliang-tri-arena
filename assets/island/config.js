// 島嶼倒數設定檔：換課程只改這個檔（其他檔案都不用動）
// 技能：D:\skills\island-countdown-web（安裝：python install.py <網站資料夾> --course "課名"）
window.ISLAND_CONFIG = {
  // 課程時間（台灣時間）：只給「下課」按鈕用（按了才倒數到這堂課下課）；一進來不自動倒數
  sessions: [
    // 上課時間待老師補：{ name: '第一篇', start: '2026-11-25T18:30:00+08:00', end: '2026-11-25T21:30:00+08:00' }
  ],
  doneText: '課程已圓滿結束，感謝參與！',

  // 計時按鈕（分鐘）；另有「自訂」可輸入任意分秒
  presets: [3, 5, 10],
  timerLabel: '休息／練習倒數',
  endText: '時間到！',
  classEndText: '下課囉！',
  idleText: '按 3／5／10 分、下課或自訂，開始計時',

  // 背景音樂：一進來就循環播放；底下 🎵 可暫停、🔇 全部靜音（老師的選擇會記住）。不要背景音樂就把 bgm 設成 ''
  bgm: 'sounds/bgm.mp3', bgmVolume: 0.4,

  // 篇章立體按鈕（每次都要有）：左邊第一組、右邊第二組；href 是相對網站根目錄的網址，沒有 href＝顯示「製作中」
  // base：本頁到網站根目錄的相對路徑（放在 網站/assets/island/ 就是 '../../'）
  chapters: {
    base: '../../',
    groups: [
      { name: "第一篇｜素材與換皮", items: [
        {"icon": "🔌", "label": "U01 開工", "title": "開工：AI 串接、選定你的載具", "href": "deck/?d=p1&u=U01&p=1"},
        {"icon": "📦", "label": "U02 找免費素材", "title": "找免費 3D 素材", "href": "deck/?d=p1&u=U02&p=1"},
        {"icon": "🎬", "label": "U03 技能包", "title": "影片變技能包", "href": "deck/?d=p1&u=U03&p=1"},
        {"icon": "🎨", "label": "U04 換皮匯出", "title": "換皮、減面、匯出 GLB", "href": "deck/?d=p1&u=U04&p=1"},
      ] },
      { name: "第二、三篇｜上場對打", items: [
        {"icon": "🏟️", "label": "U05 競技場", "title": "競技場生成器", "href": "deck/?d=p2&u=U05&p=1"},
        {"icon": "🎮", "label": "U06 安裝開打", "title": "交給 AI 安裝、本機開打", "href": "deck/?d=p2&u=U06&p=1"},
        {"icon": "☁️", "label": "U07 部署上線", "title": "申請 Cloudflare、部署上線", "href": "deck/?d=p3&u=U07&p=1"},
        {"icon": "🗄️", "label": "U08 戰績資料庫", "title": "戰績資料庫 D1", "href": "deck/?d=p3&u=U08&p=1"},
        {"icon": "📱", "label": "U09 掃碼對打", "title": "掃 QR Code 多人對打", "href": "deck/?d=p3&u=U09&p=1"},
      ] },
    ],
  },

  // 島嶼外觀：theme 可用 spring／beach／autumn／sakura／snow／night；spin＝旋轉速度（0 不轉）
  theme: 'beach', spin: 0.35, clouds: true, waterfall: true, plaza: true,

  // 人物（chars 資料夾裡的去背立牌 .webp/.png）；anim 一律 'none'＝人不晃
  // x、z：島上位置（-1.9～1.9）；scale：大小
  chars: [
    { src: 'chars/A_m_suit.webp', x: 0, z: 0.35, scale: 1.05 },     // 阿亮・西裝
    { src: 'chars/A_f_gown.webp', x: -0.95, z: 0.05 },              // 紅色禮服
    { src: 'chars/A_f_fitness.webp', x: 0.95, z: 0.05 },            // 健身
    { src: 'chars/A_f_bikini.webp', x: 0, z: -0.75 },               // 比基尼
  ],
  // 裝飾：pine sakura palm flowers bush rock mushroom house hut lamp bench umbrella lounger campfire windmill flag chest balloon star sign
  decor: [
    { kind: 'palm', x: -1.45, z: -0.9, scale: 1.1 },
    { kind: 'palm', x: 1.5, z: -0.8, rot: 40, scale: 0.95 },
    { kind: 'flowers', x: -1.35, z: 0.85 },
    { kind: 'balloon', x: 1.3, z: 0.9 },
    { kind: 'hut', x: -0.3, z: -1.5 },
  ],
};
