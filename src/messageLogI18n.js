// Presentation only: do not change Game.messageHistory or game data.
const names = {
  'you': '你', 'nothing': '沒有任何東西', 'goblin': '哥布林', 'loot goblin': '掠寶哥布林',
  'orc': '獸人', 'empowered orc': '強化獸人', 'orc priest': '獸人祭司', 'bat': '蝙蝠', 'rat': '老鼠',
  'skeleton': '骷髏', 'zombie': '殭屍', 'ghost': '幽靈', 'lich': '巫妖', 'undead': '不死生物',
  'mayor leonard': '雷納德鎮長', 'bartender': '酒保', 'non-player character': '非玩家角色',
  'bob': '鮑伯', 'chest': '寶箱', 'door': '門', 'locked door': '上鎖的門', 'ladder': '梯子',
  'path': '小徑', 'store': '商店', 'sword': '劍', 'battleaxe': '戰斧', 'bow': '弓',
  'steel arrows': '鋼箭', 'arrow': '箭矢', 'arrows': '箭矢', 'helmet': '頭盔', 'chest plate': '胸甲',
  'plate legs': '腿甲', 'boots': '靴子', 'ring': '戒指', 'spellbook': '魔法書',
  'strength buff': '力量強化', 'bleed': '流血', 'trees': '樹木', 'flowers': '花朵', 'grass': '草地',
  'wild grass': '野草', 'water': '水域', 'carpet': '地毯', 'logs': '木材', 'cobwebs': '蜘蛛網',
  'dirt': '泥土', 'bones': '骨頭', 'wall': '牆壁', 'floor': '地板', 'tree': '樹木',
  'snake': '蛇', 'mummy': '木乃伊', 'banshee': '女妖', 'vampire': '吸血鬼',
  'kobold': '狗頭人', 'minotaur': '牛頭怪', 'bone man': '骸骨人', 'golem': '魔像',
  'cyclops': '獨眼巨人', 'troll': '巨魔', 'ice elemental': '冰元素', 'imp': '小惡魔', 'siren': '賽壬',
  'rock': '岩石', 'stone': '石頭', 'table': '桌子', 'chair': '椅子', 'crate': '木箱',
  'stairs': '樓梯', 'corpse': '屍體', 'pillar': '柱子', 'fountain': '噴泉'
}

const fixed = {
  "You died!": '你已死亡！',
  "Your strength and health have improved.": '你的力量及生命值提升了。',
  "You stop autoexploring because you see something!": '你發現了異狀，停止自動探索！',
  "There's nothing else to explore!": '已無其他區域可探索！',
  "You don't have a ranged weapon equipped!": '你尚未裝備遠程武器！',
  "You don't have any ammunition equipped.": '你尚未裝備彈藥。',
  "You don't have the right ammunition equipped for this weapon.": '目前裝備的彈藥不適用於這把武器。',
  "You must select a spell to cast. Select one from the spellbook!": '請先從魔法書選擇要施放的魔法！',
  "[Interact with what?]": '【要與哪個方向的對象互動？】',
  "You quit examining the area.": '你停止查看周遭。',
  "You cannot shoot this tile because it's blocked or out of range!": '此處有障礙物或超出射程，無法射擊！',
  "You stop casting the spell.": '你停止施法。',
  "There's nothing here to pick up.": '這裡沒有可拾取的物品。',
  "There are no steps or ladders here to use!": '這裡沒有可使用的階梯或梯子！',
  "You feel a sense of hopelessness and fear come over you.": '你感受到一股絕望與恐懼。',
  "Something evil is nearby.": '附近有邪惡的存在。',
  "There's nothing left in this chest!": '寶箱已經空了！',
  "You climb down the ladder...": '你沿著梯子往下爬……',
  "You climb up the ladder...": '你沿著梯子往上爬……',
  "You need a key to open this door.": '你需要鑰匙才能打開這扇門。',
  "You use a key to unlock the door.": '你使用鑰匙解鎖了門。',
  "You received a key from Mayor Leonard!": '你從雷納德鎮長手中取得了一把鑰匙！',
  "You have learned necromancy spells...but at what cost?": '你學會了死靈魔法……但代價是什麼？',
  "You read the scroll. You immediately become aware of your surroundings and have an increased sense of direction.": '你閱讀了卷軸，立刻掌握周遭地形，方向感也變得更清晰。',
  "You feel a burning rage and intensity within you. Strength is coursing through your veins...": '你感到怒火在體內燃燒，力量正湧入全身……',
  "You begin regenerating your wounds with dark magic.": '你開始以黑暗魔法修復傷口。',
  "You raise nearby dead corpses around you into undead zombies and skeletons.": '你將附近的屍體復甦為不死殭屍與骷髏。',
  "The undead begin marching towards you.": '不死生物開始向你逼近。',
  "You regenerate 5 health.": '你恢復了 5 點生命值。',
  "You rest for a turn.": '你休息了一回合。'
}
const fixedLookup = Object.create(null)
Object.keys(fixed).forEach(key => { fixedLookup[key.toLowerCase()] = fixed[key] })
const verbs = { slashed: '斬擊', stabbed: '刺擊', gutted: '剖擊', sliced: '切擊', slapped: '拍擊', smacked: '重擊', whacked: '敲擊', hit: '擊中', attacked: '攻擊' }

export function translateMessage(message, lookup = value => value) {
  if (typeof message !== 'string') return message
  const text = message.trim().replace(/\s+/g, ' ')
  const exact = lookup(text)
  if (exact !== text && exact !== undefined) return exact
  if (Object.prototype.hasOwnProperty.call(fixedLookup, text.toLowerCase())) return fixedLookup[text.toLowerCase()]
  // Floor is a UI heading in the shared dictionary, but a physical
  // surface in message-name slots (including single-item lists).
  const lookupName = value => /^(?:(?:a|an|the|some)\s+)?floor$/i.test(value.trim()) ? '地板' : lookup(value)
  // Strip English articles only from name slots; preserve unknown names.
  const name = value => {
    const full = value.trim()
    // A proper name may itself begin with an article, e.g. The Vorpal Sword.
    const fullTranslation = lookupName(full)
    if (fullTranslation !== full && fullTranslation !== undefined) return fullTranslation
    const raw = full.replace(/^(?:a|an|the|some)\s+/i, '')
    const key = raw.toLowerCase()
    const known = lookupName(raw)
    if (known !== raw && known !== undefined) return known
    if (Object.prototype.hasOwnProperty.call(names, key)) return names[key]
    const corpse = /^(.+) corpse$/i.exec(raw)
    if (corpse) return `${name(corpse[1])}的屍體`
    return raw
  }
  const list = value => {
    const raw = value.trim().replace(/^(?:a|an|the|some)\s+/i, '')
    const complete = lookupName(value.trim())
    if (complete !== value.trim() && complete !== undefined) return complete
    const single = lookupName(raw)
    if (single !== raw && single !== undefined) return single
    // Keep punctuation inside known proper names when translating a list.
    // Capture separators, so a name such as "Chasm, Ravager of the Covenant"
    // can be looked up as a whole even when other items follow it.
    const tokens = value.trim().split(/(,\s*(?:and\s+)?|\s+and\s+)/i)
    const result = []
    for (let i = 0; i < tokens.length;) {
      let found = false
      for (let j = tokens.length - 1; j >= i; j -= 2) {
        const candidate = tokens.slice(i, j + 1).join('').trim()
        const isKnown = term => {
          const bare = term.replace(/^(?:a|an|the|some)\s+/i, '')
          const fullTranslation = lookupName(term)
          const bareTranslation = lookupName(bare)
          return (fullTranslation !== term && fullTranslation !== undefined) ||
            (bareTranslation !== bare && bareTranslation !== undefined)
        }
        // A few source weapon names even end in a comma.
        const known = isKnown(candidate) ? candidate :
          (tokens[j + 1] && tokens[j + 1][0] === ',' && isKnown(candidate + ',') ? candidate + ',' : null)
        if (known !== null) {
          result.push(name(known))
          i = j + 2
          found = true
          break
        }
      }
      if (!found) {
        if (tokens[i].trim()) result.push(name(tokens[i]))
        i += 2
      }
    }
    return result.join('、')
  }
  const degree = value => value.toLowerCase() === 'extreme' ? '劇烈' : '些許'
  // Each pattern mirrors a message emitted by the current game source.
  const rules = [
    [/^(.+?) (slashed|stabbed|gutted|sliced|slapped|smacked|whacked|hit) (.+?) with (.+?) and dealt (\d+) damage\.$/i, (_, a, v, b, w, d) => `${name(a)}使用${name(w)}${verbs[v.toLowerCase()]}${name(b)}，造成 ${d} 點傷害。`],
    [/^(.+?) (slashed|stabbed|gutted|sliced|slapped|smacked|whacked|hit) (.+?) with (.+?) but failed to hit\.$/i, (_, a, v, b, w) => `${name(a)}使用${name(w)}攻擊${name(b)}，但未命中。`],
    [/^(.+?) attacked (.+?) and dealt (\d+) damage\.$/i, (_, a, b, d) => `${name(a)}攻擊${name(b)}，造成 ${d} 點傷害。`],
    [/^(.+?) tried to attack (.+?) but failed to hit\.$/i, (_, a, b) => `${name(a)}試圖攻擊${name(b)}，但未命中。`],
    [/^You killed the (.+)\.$/i, (_, a) => `你擊殺了${name(a)}。`],
    [/^You leveled up! You are now Level (\d+)\.$/i, (_, n) => `你升級了！目前等級：${n}。`],
    [/^You fire your last (.+)!$/i, (_, a) => `你射出了最後的${name(a)}！`],
    [/^Your (.+) didn't hit anything!$/i, (_, a) => `你的${name(a)}未擊中任何目標！`],
    [/^Your (.+) hit an obstacle!$/i, (_, a) => `你的${name(a)}擊中了障礙物！`],
    [/^You put away your (.+)\.$/i, (_, a) => `你收起了${name(a)}。`],
    [/^You don't have enough mana to cast (.+)!$/i, (_, s) => `魔力不足，無法施放${name(s)}！`],
    [/^You cast (.+) but it hits nothing!$/i, (_, s) => `你施放了${name(s)}，但未命中任何目標！`],
    [/^You cast (.+?) at the (.+)\.$/i, (_, s, a) => `你對${name(a)}施放${name(s)}。`],
    [/^You cast (.+)\.$/i, (_, s) => `你施放了${name(s)}。`],
    [/^You cannot cast (.+) at this tile because it's blocked or too far away\.$/i, (_, s) => `此處有障礙物或距離太遠，無法施放${name(s)}。`],
    [/^You picked up (.+)\.$/i, (_, a) => `你拾取了${list(a)}。`],
    [/^You take (.+) from the chest\.$/i, (_, a) => `你從寶箱取得了${list(a)}。`],
    [/^(.+) sees you\.$/i, (_, a) => `${name(a)}發現了你。`],
    [/^Your (.+) has expired\.$/i, (_, a) => `你的${name(a)}效果已結束。`],
    [/^You drink a strength potion\. It boosts your strength for the next (\d+) moves\.$/i, (_, d) => `你喝下力量藥水，力量提升，持續 ${d} 次行動。`],
    [/^You mend the wounds of (.+) with a healing spell\. It recovers (\d+)HP\.$/i, (_, a, d) => `你使用治療術修復${name(a)}的傷口，使其恢復 ${d} 點生命值。`],
    [/^(.+) used minor heal to heal the (.+) for (\d+)HP\.$/i, (_, a, b, d) => `${name(a)}對${name(b)}使用初級治療術，恢復 ${d} 點生命值。`],
    [/^You mend your wounds with a healing spell and recover (\d+)HP\.$/i, (_, d) => `你使用治療術修復傷口，恢復 ${d} 點生命值。`],
    [/^(.+) used minor heal to regenerate (\d+)HP\.$/i, (_, a, d) => `${name(a)}使用初級治療術，恢復 ${d} 點生命值。`],
    [/^You took (\d+) (fire )?damage from a (Magic Dart|Shock|Fire Ball) spell!$/i, (_, d, fire, s) => `你受到${name(s)}造成的 ${d} 點${fire ? '火焰' : ''}傷害！`],
    [/^(Magic Dart) blasts the (.+) for (\d+) magical damage\.$/i, (_, s, a, d) => `${name(s)}擊中${name(a)}，造成 ${d} 點魔法傷害。`],
    [/^(Shock) electrifies the (.+) for (\d+) electrical damage\.$/i, (_, s, a, d) => `${name(s)}擊中${name(a)}，造成 ${d} 點電擊傷害。`],
    [/^(Fire Ball) sears the (.+) for (\d+) fire damage\.$/i, (_, s, a, d) => `${name(s)}灼燒${name(a)}，造成 ${d} 點火焰傷害。`],
    [/^(.+) becomes enraged\.$/i, (_, a) => `${name(a)}進入狂怒狀態。`],
    [/^The (.+?) casts (.+?) on (.+)\.$/i, (_, a, s, b) => `${name(a)}對${name(b)}施放${name(s)}。`],
    [/^You feel (extreme|some) pain and take (\d+) damage\.$/i, (_, p, d) => `你感到${degree(p)}疼痛，受到 ${d} 點傷害。`],
    [/^Pain causes (extreme|some) trauma the (.+) for (\d+) magical damage\.$/i, (_, p, a, d) => `痛苦術使${name(a)}受到${degree(p)}創傷，造成 ${d} 點魔法傷害。`],
    [/^(.+) begins regenerating its wounds\.$/i, (_, a) => `${name(a)}開始修復傷口。`],
    [/^You suck the life energy out of the (.+), damaging it for (\d+) hp\.$/i, (_, a, d) => `你吸取${name(a)}的生命能量，造成 ${d} 點傷害。`],
    [/^You siphon (\d+) hp from the enemy and gain it as health\.$/i, (_, d) => `你吸取敵人的生命能量，恢復 ${d} 點生命值。`],
    [/^You feel your life energy slipping away and take (\d+) damage\.$/i, (_, d) => `你感到生命能量正在流失，受到 ${d} 點傷害。`],
    [/^The (.+) gains (\d+) health\.$/i, (_, a, d) => `${name(a)}恢復 ${d} 點生命值。`],
    [/^The (.+) raises nearby corpses as undead minions\.$/i, (_, a) => `${name(a)}將附近屍體復甦為不死僕從。`],
    [/^You bleed for (\d+) damage\.$/i, (_, d) => `你因流血受到 ${d} 點傷害。`],
    [/^(.+) took (\d+) bleed damage\.$/i, (_, a, d) => `${name(a)}因流血受到 ${d} 點傷害。`],
    [/^(.+) regenerated (\d+) health\.$/i, (_, a, d) => `${name(a)}恢復了 ${d} 點生命值。`],
    [/^\[(.*?)You see (.+?) here\.( This tile is out of range or blocked\.)?\]$/i, (_, prefix, items, blocked) => {
      let head = ''
      let match = /^You are aiming with your (.+)\.\s*$/i.exec(prefix)
      if (match) head = `你正使用${name(match[1])}瞄準。`
      else if ((match = /^You are casting (.+)\.\s*$/i.exec(prefix))) head = `你正準備施放${name(match[1])}。`
      else if (/^You are examining the area\.\s*$/i.test(prefix)) head = '你正在查看周遭。'
      else head = prefix
      const seen = items.toLowerCase() === 'nothing' ? '這裡沒有任何東西。' : `你看到${list(items)}。`
      return `【${head}${seen}${blocked ? '此格超出範圍或被障礙物阻擋。' : ''}】`
    }]
  ]
  for (const [pattern, render] of rules) {
    const match = pattern.exec(text)
    if (match) return render(...match)
  }
  return message
}
