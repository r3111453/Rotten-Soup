import content from './zhTwContent.js'

// Presentation-only localization. The original game data and IDs are unchanged.
const dictionary = {
  "Welcome to Rotten Soup": "歡迎來到 Rotten Soup",
  "Select your hero by clicking on the character you want to play": "點選想遊玩的角色，開始冒險",
  "Characters": "角色",
  "Help": "遊戲教學",
  "Controls": "操作方式",
  "All Keybinds": "所有快捷鍵",
  "Keys": "按鍵",
  "Description": "說明",
  "Magic and Ranged Combat": "魔法與遠程戰鬥",
  "Magic": "魔法",
  "Ranged": "遠程",
  "Targeting": "瞄準",
  "Movement and Examining": "移動與查看",
  "Melee Combat": "近戰",
  "Ladders, Resting, and Picking up Items": "梯子、休息與拾取物品",
  "Inventory Management": "背包管理",
  "Close": "關閉",
  "Settings": "設定",
  "1.5x Zoom (May cause screen jittering)": "1.5 倍縮放（可能造成畫面抖動）",
  "Show HP Bars*": "顯示生命條＊",
  "Enable attacking animations*": "啟用攻擊動畫＊",
  "* may cause performance issues": "＊可能影響效能",
  "HP:": "生命：",
  "Magic:": "魔力：",
  "Location:": "地點：",
  "Floor:": "樓層：",
  "Inventory": "背包",
  "Equipment": "裝備",
  "Selected Item": "選取物品",
  "equipped": "已裝備",
  "[equipped]": "[已裝備]",
  "Drop": "丟棄",
  "Spellbook": "魔法書",
  "Select Spell": "選擇魔法",
  "Active Spell": "目前魔法",
  "Current Weapon": "目前武器",
  "Armor Value": "防禦值",
  "Damage Value": "傷害值",
  "You have died!": "你已死亡！",
  "Play Again": "再次遊玩",
  "Play the game!": "開始遊戲！",
  "Map Generator": "地圖產生器",
  "The source code": "原始碼",
  "Tweet tweet!": "作者的 Twitter",
  "Bob the NPC": "非玩家角色鮑伯",
  "Your Items": "你的物品",
  "Download this map as JSON": "下載 JSON 地圖",
  "There's nothing here yet!": "目前沒有地圖！",
  "Generate Map": "產生地圖",
  "Navigating Away": "離開遊戲",
  "If you navigate away, you will lose your progress with this game! Are you sure you want to navigate away?": "離開將失去目前遊戲進度，確定要離開嗎？",
  "Continue": "繼續",
  "Cancel": "取消",
  "press": "按下",
  "or": "或",
  "to set active spell": "設定目前使用的魔法",
  "to drop. press": "丟棄物品；按下",
  "to interact": "互動",
  "Floor": "樓層",
  "Width": "寬度",
  "Height": "高度",
  "Show edges": "顯示邊界",
  "Rerender on Zoom": "縮放時重新繪製",
  "Zoom": "縮放",
  "Seed": "種子",
  "Distance between cells": "格點間距",
  "Islands": "島嶼",
  "Distance function": "距離函數",
  "Monk": "武僧",
  "Ninja": "忍者",
  "Knight": "騎士",
  "Barbarian": "野蠻人",
  "Wizard": "法師",
  "Centaur": "半人馬",
  "A master of martial arts with special healing abilities": "精通武術，擁有特殊治療能力的大師。",
  "A sneaky ninja of a secret order with the ability to stealth": "隸屬秘密組織，擅長潛行的忍者。",
  "A proud knight, sworn to uphold chivalric values": "誓言捍衛騎士精神的驕傲騎士。",
  "A wild and vicious savage with extreme strength and rage": "擁有驚人力量與怒火的狂野戰士。",
  "A scholar of the arcane and all things magical": "研究秘法與各種魔法的學者。",
  "Half-man, half-beast with high speed and agility": "半人半獸，具備優異速度與敏捷。",
  "Rest for a turn": "休息一回合",
  "Pick up an item": "拾取物品",
  "Interact with entity in a direction": "與指定方向的對象互動",
  "Use a ladder": "使用梯子",
  "Autoexplore": "自動探索",
  "Fire a ranged weapon": "發射遠程武器",
  "Open spellbook": "開啟魔法書",
  "Open inventory": "開啟背包",
  "Cast a spell": "施放魔法",
  "Examine the area": "查看周遭",
  "To cast a spell, first select a spell from your spellbook by opening it with": "若要施放魔法，先按下",
  ". Then, you can press": "開啟魔法書，選擇想施放的魔法，再按下",
  "to cast the selected spell. If your spell is targeted, you will enter targeting mode.": "即可施放選定的魔法。若該魔法需要指定目標，將進入瞄準模式。",
  "If you have a ranged weapon and proper ammunition equipped, press": "裝備遠程武器及適當彈藥後，按下",
  "to enter targeting mode to fire your ranged weapon.": "即可進入遠程武器瞄準模式。",
  "In targeting mode, you can select a tile to cast a spell or shoot a projectile so long as it's within range. By default, targeting will select the nearest enemy. You can change the selected tile with the standard": "瞄準時，可在射程內選擇格子施法或射擊；預設會鎖定最近的敵人。你可以使用一般",
  "keys. You can also cycle through enemies in view with": "按鍵切換目標格子，也可以使用",
  ", and": "以及",
  ". You cannot select a tile that is blocked or out of your line of sight. Pressing": "切換視野內的敵人。無法選擇被阻擋或視野外的格子。按下",
  "will cancel your spell or ranged attack.": "即可取消施法或遠程攻擊。",
  "You can move with arrow keys, the numpad, or vi keys. You can move in all 8 directions.": "可使用方向鍵、數字鍵盤或 vi 按鍵，朝八個方向移動。",
  "When in targeting mode, you can use these keys to switch to different tiles. Press": "瞄準時可用這些按鍵切換目標格子。按下",
  "to examine your surroundings. Press": "查看周遭。按下",
  "to leave the examine mode.": "離開查看模式。",
  "To fight an enemy with your fists or melee weapon, simply": "若要用拳頭或近戰武器攻擊敵人，只需",
  "into a tile where they are standing.": "到敵人所在的格子即可發動攻擊。",
  "To pick up items off the ground, press": "若要拾取地面物品，按下",
  "To rest for a turn and restore a little health, press": "若要休息一回合並恢復少量生命值，按下",
  "on the numpad.": "（數字鍵盤上的按鍵）。",
  "To climb ladders, press either": "若要上下梯子，按下",
  "to use a ladder.": "即可使用梯子。",
  "You can open the inventory screen by pressing": "按下",
  ". From here, you can use the movement keys to go back and forth between items. You can then press": "即可開啟背包。使用移動鍵切換物品，再按下",
  "to drop the selected item, or either": "丟棄所選物品，或按下",
  "to interact with the selected item. Detailed information about the item will be shown in the view in the upper right.": "對所選物品進行操作。詳細物品資訊會顯示於右上方。",
  "movement": "移動",
  "move": "移動",
  "Minor Heal": "初級治療術",
  "Heal another entity for 15 hp.": "為其他目標恢復 15 點生命值。",
  "Mend your wounds with healing energy. Regenerates 15 health.": "以治療能量修復傷口，恢復 15 點生命值。",
  "Magic Dart": "魔法飛彈",
  "A small but concentrated blast of magical energy. Deals 1-5 damage to a target.": "發射一小股凝聚的魔法能量，對目標造成 1–5 點傷害。",
  "Shock": "電擊",
  "Releases a small zap of electrical energy. Deals 3-6 damage to a target.": "釋放電能，對目標造成 3–6 點傷害。",
  "Fire Ball": "火球術",
  "Summon a ball of fire and hurl it towards a target. Deals 12-20 damage to a target.": "召喚火球並投向目標，造成 12–20 點傷害。",
  "Rage": "狂怒",
  "Overcome with rage and fury, your strength is boosted by 3 for 5 turns.": "進入狂怒狀態，力量增加 3 點，持續 5 回合。",
  "Pain": "痛苦術",
  "Deals 3-9 damage by causing internal necrosis to a target.": "使目標體內組織壞死，造成 3–9 點傷害。",
  "Regeneration": "再生術",
  "Regenerates 5 health per turn for 5 turns by reanimating wounds with a necromantic ritual.": "以死靈儀式修復傷口，每回合恢復 5 點生命值，持續 5 回合。",
  "Vampiric Draining": "吸血術",
  "Drains the health of an enemy for 6-12 damage, healing the caster half of the damage dealt": "吸取敵人的生命，造成 6–12 點傷害，並為施法者恢復相當於所造成傷害一半的生命值。",
  "Animate Dead": "亡者復甦",
  "Raises all skeletons and corpses within caster's line of sight as undead.": "復甦施法者視野內所有骷髏及屍體，使其成為不死生物。",
  "Health Potion": "生命藥水",
  "Mana Potion": "魔力藥水",
  "Strength Potion": "力量藥水",
  "Map Revealing Scroll": "地圖揭露卷軸",
  "Beer": "啤酒",
  "Gold": "金幣",
  "Key": "鑰匙",
  "Book of Death": "死亡之書",
  "pile of bones": "一堆骨頭",
  "Defence": "防禦",
  "Material": "材質",
  "Metal": "金屬",
  "Effect": "效果",
  "Quantity": "數量",
  "Damage": "傷害",
  "Range": "射程",
  "Equip": "裝備",
  "Unequip": "卸下",
  "Use": "使用",
  "Drink": "飲用",
  "Read": "閱讀",
  "Heals for 25 HP": "恢復 25 點生命值",
  "Restores 10 mana": "恢復 10 點魔力",
  "Welcome to Rotten Soup!": "歡迎來到 Rotten Soup！",
  "Press ? to view the controls.": "按下 ? 查看操作方式。",
  "You drink a health potion. It restores a little HP.": "你喝下生命藥水，恢復少量生命值。",
  "You drink a mana potion. It restores a little mana.": "你喝下魔力藥水，恢復少量魔力。",
  "Mulberry Town": "桑樹鎮",
  "Dungeon": "地下城",
  "Language": "語言",
  "mana points": "點魔力"
}
const lookup = Object.create(null)
const normalizeKey = value => value.trim().replace(/\s+/g, ' ').toLowerCase()
Object.keys(dictionary).forEach(key => { lookup[normalizeKey(key)] = dictionary[key] })
Object.keys(content).forEach(key => {
  const normalized = normalizeKey(key)
  if (lookup[normalized] === undefined) lookup[normalized] = content[key]
})
document.documentElement.lang = 'zh-TW'
export default {
  computed: { rsLanguage() { return 'zh-TW' } },
  methods: {
    rsT(value) {
      if (typeof value !== 'string') return value
      const translated = lookup[normalizeKey(value)]
      const normalized = value.trim().replace(/\s+/g, ' ')
      if (translated !== undefined) return translated
      const normalizedTranslation = lookup[normalized.toLowerCase()]
      if (normalizedTranslation !== undefined) return normalizedTranslation
      let match = /^(\d+) tiles?$/i.exec(normalized)
      if (match) return `${match[1]} 格`
      match = /^\+(\d+) STR for (\d+) moves?$/i.exec(normalized)
      if (match) return `力量 +${match[1]}，持續 ${match[2]} 次行動`
      match = /^(.+) corpse$/i.exec(normalized)
      if (match && lookup[match[1].toLowerCase()] !== undefined) return `${lookup[match[1].toLowerCase()]}的屍體`
      match = /^Damage:\s*(\d+\s*-\s*\d+)(?:\s+Range:\s*(\d+))?$/i.exec(normalized)
      if (match) return `傷害：${match[1]}${match[2] ? ` 射程：${match[2]}` : ''}`
      match = /^Quantity:\s*(\d+)$/i.exec(normalized)
      if (match) return `數量：${match[1]}`
      match = /^(?:Effect:\s*)?Heals for (\d+) HP$/i.exec(normalized)
      if (match) return `${/^Effect:/i.test(normalized) ? '效果：' : ''}恢復 ${match[1]} 點生命值`
      match = /^(?:Effect:\s*)?Restores (\d+) mana$/i.exec(normalized)
      if (match) return `${/^Effect:/i.test(normalized) ? '效果：' : ''}恢復 ${match[1]} 點魔力`
      match = /^Defen[cs]e:\s*(\d+)$/i.exec(normalized)
      if (match) return `防禦：${match[1]}`
      match = /^Effect:\s*\+(\d+) STR for (\d+) moves?$/i.exec(normalized)
      if (match) return `效果：力量 +${match[1]}，持續 ${match[2]} 次行動`
      match = /^(Mulberry Dungeon|Forest Dungeon)\s*(\d+)$/i.exec(normalized)
      if (match) return `${lookup[match[1].toLowerCase()]} ${match[2]} 樓`
      // Original StrengthBuff description (display only; do not alter buff logic).
      match = /^(.+) has \+(\d+) Strength for (\d+) turns?$/i.exec(normalized)
      if (match) {
        const subject = lookup[normalizeKey(match[1])] || lookup[normalizeKey(match[1].replace(/^(?:a|an|the|some)\s+/i, ''))] || match[1]
        return `${subject}的力量 +${match[2]}，持續 ${match[3]} 回合`
      }
      return value
    }
  }
}
