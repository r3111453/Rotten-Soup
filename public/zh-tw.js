
(function () {
  'use strict';

  const STORAGE_KEY = 'rotten-soup-language';

  const dictionary = {
    // Main menu
    'New Game': '開始新遊戲',
    'Start Game': '開始遊戲',
    'Play': '開始遊玩',
    'Continue': '繼續遊戲',
    'Load Game': '讀取遊戲',
    'Save Game': '儲存遊戲',
    'Restart': '重新開始',
    'Main Menu': '主選單',
    'Settings': '設定',
    'Options': '選項',
    'Help': '遊戲教學',
    'About': '關於遊戲',
    'Credits': '製作人員',
    'Controls': '操作方式',
    'Instructions': '操作說明',
    'How to Play': '遊戲玩法',
    'Game Over': '遊戲結束',
    'Select Character': '選擇角色',
    'Choose Character': '選擇角色',
    'Character Selection': '角色選擇',

    // Common buttons
    'Close': '關閉',
    'Cancel': '取消',
    'Confirm': '確認',
    'Accept': '接受',
    'Decline': '拒絕',
    'Back': '返回',
    'Next': '下一步',
    'Yes': '是',
    'No': '否',
    'OK': '確定',
    'Done': '完成',
    'Exit': '離開',
    'Open': '開啟',
    'Loading...': '載入中……',

    // Character
    'Character': '角色',
    'Player': '玩家',
    'Stats': '屬性',
    'Statistics': '統計',
    'Health': '生命值',
    'Mana': '魔力值',
    'Experience': '經驗值',
    'Level': '等級',
    'Strength': '力量',
    'Dexterity': '敏捷',
    'Intelligence': '智力',
    'Defense': '防禦',
    'Attack': '攻擊',
    'Damage': '傷害',
    'Speed': '速度',
    'Gold': '金幣',
    'Warrior': '戰士',
    'Knight': '騎士',
    'Rogue': '盜賊',
    'Mage': '法師',
    'Wizard': '巫師',
    'Archer': '弓箭手',
    'Paladin': '聖騎士',

    // Inventory
    'Inventory': '背包',
    'Equipment': '裝備',
    'Items': '物品',
    'Weapon': '武器',
    'Weapons': '武器',
    'Armor': '防具',
    'Helmet': '頭盔',
    'Shield': '盾牌',
    'Boots': '靴子',
    'Gloves': '手套',
    'Ring': '戒指',
    'Amulet': '護身符',
    'Potions': '藥水',
    'Health Potion': '生命藥水',
    'Mana Potion': '魔力藥水',
    'Sword': '劍',
    'Dagger': '匕首',
    'Bow': '弓',
    'Staff': '法杖',
    'Spellbook': '魔法書',
    'Key': '鑰匙',
    'Equip': '裝備',
    'Unequip': '卸下',
    'Use': '使用',
    'Drop': '丟棄',
    'Pick Up': '拾取',
    'Examine': '查看',
    'Empty': '空置',

    // Combat
    'Combat': '戰鬥',
    'Combat Log': '戰鬥紀錄',
    'Message Log': '訊息紀錄',
    'Messages': '訊息',
    'Skills': '技能',
    'Spells': '魔法',
    'Magic': '魔法',
    'Melee': '近戰',
    'Ranged': '遠程',
    'Cast': '施法',
    'Wait': '等待',
    'Rest': '休息',
    'Move': '移動',
    'Interact': '互動',
    'Fireball': '火球術',
    'Heal': '治療',

    // World
    'World Map': '世界地圖',
    'Map': '地圖',
    'Dungeon': '地下城',
    'Forest': '森林',
    'Graveyard': '墓園',
    'Mulberry Town': '桑樹鎮',
    'Floor': '樓層',
    'Stairs': '樓梯',
    'Shop': '商店',
    'Buy': '購買',
    'Sell': '出售',
    'Price': '價格',
    'Quests': '任務',
    'Quest Log': '任務紀錄',
    'Completed': '已完成',
    'Talk': '交談',
    'Merchant': '商人',
    'Villager': '村民',
    'Bartender': '酒保',
    'Goblin': '哥布林',
    'Skeleton': '骷髏',
    'Zombie': '殭屍',
    'Rat': '老鼠',
    'Spider': '蜘蛛',
    'Orc': '獸人'
  };

  const translations = new Map(
    Object.entries(dictionary).map(
      ([key, value]) => [key.toLowerCase(), value]
    )
  );

  let language = 'zh-TW';

  try {
    if (localStorage.getItem(STORAGE_KEY) === 'en') {
      language = 'en';
    }
  } catch (error) {}

  const originals = new WeakMap();
  const pending = new Set();

  let scheduled = false;
  let languageButton;

  const ignored =
    'script, style, canvas, svg, textarea, input, ' +
    'pre, code, [contenteditable], #rs-language-switch';

  function translateText(node) {
    if (!node.parentElement ||
        node.parentElement.closest(ignored)) {
      return;
    }

    let current = node.nodeValue;
    const previous = originals.get(node);

    if (previous) {
      if (current === previous.translated) {
        if (language === 'en') {
          node.nodeValue = previous.original;
          originals.delete(node);
        }
        return;
      }

      originals.delete(node);
    }

    if (language !== 'zh-TW' || !current) return;

    const trimmed = current.trim();
    const translated = translations.get(
      trimmed.toLowerCase()
    );

    if (!translated) return;

    const start = current.match(/^\s*/)[0];
    const end = current.match(/\s*$/)[0];
    const result = start + translated + end;

    originals.set(node, {
      original: current,
      translated: result
    });

    node.nodeValue = result;
  }

  function scan(root) {
    if (!root || !root.isConnected) return;

    if (root.nodeType === Node.TEXT_NODE) {
      translateText(root);
      return;
    }

    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.closest(ignored)) return;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      translateText(node);
    }
  }

  function schedule(node) {
    pending.add(node);

    if (scheduled) return;
    scheduled = true;

    requestAnimationFrame(function () {
      scheduled = false;

      const nodes = Array.from(pending);
      pending.clear();

      nodes.forEach(scan);
    });
  }

  function updateLanguage() {
    document.documentElement.lang = language;

    if (languageButton) {
      languageButton.textContent =
        language === 'zh-TW' ? 'English' : '繁體中文';
    }

    scan(document.body);
  }

  function initialize() {
    if (document.getElementById('rs-language-switch')) {
      return;
    }

    languageButton = document.createElement('button');
    languageButton.id = 'rs-language-switch';
    languageButton.type = 'button';
    languageButton.setAttribute('aria-label', 'Language');

    languageButton.style.cssText = [
      'position:fixed',
      'bottom:12px',
      'right:12px',
      'z-index:9999',
      'padding:7px 12px',
      'background:#252525',
      'color:#fff',
      'border:1px solid #888',
      'border-radius:5px',
      'font-size:13px',
      'cursor:pointer',
      'font-family:sans-serif'
    ].join(';');

    languageButton.addEventListener('click', function () {
      language = language === 'zh-TW' ? 'en' : 'zh-TW';

      try {
        localStorage.setItem(STORAGE_KEY, language);
      } catch (error) {}

      updateLanguage();
    });

    document.body.appendChild(languageButton);

    const observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.type === 'characterData') {
          schedule(record.target);
        }

        record.addedNodes.forEach(schedule);
      });
    });

    observer.observe(document.body, {
      childList: true,
      characterData: true,
      subtree: true
    });

    updateLanguage();

    console.log('Rotten Soup Traditional Chinese V0.1');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }
})();
