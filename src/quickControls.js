// UI commands are routed through the original turn-gated window key handler.
// Do not call Player.handleEvent/endTurn directly: that would bypass the engine.
export const directions = [
  { id: 'nw', key: 103, label: '↖', title: 'Northwest' },
  { id: 'n', key: 38, label: '↑', title: 'North' },
  { id: 'ne', key: 105, label: '↗', title: 'Northeast' },
  { id: 'w', key: 37, label: '←', title: 'West' },
  { id: 'rest', key: 190, label: 'Rest', title: 'Rest for a turn' },
  { id: 'e', key: 39, label: '→', title: 'East' },
  { id: 'sw', key: 97, label: '↙', title: 'Southwest' },
  { id: 's', key: 40, label: '↓', title: 'South' },
  { id: 'se', key: 99, label: '↘', title: 'Southeast' }
]

const actions = {
  explore: { id: 'explore', key: 9, label: 'Autoexplore' },
  pickup: { id: 'pickup', key: 71, label: 'Pick up' },
  interact: { id: 'interact', key: 69, label: 'Interact' },
  climb: { id: 'climb', key: 107, label: 'Use ladder' },
  inventory: { id: 'inventory', key: 73, label: 'Inventory' },
  spells: { id: 'spells', key: 83, label: 'Spellbook' },
  cast: { id: 'cast', key: 90, label: 'Cast spell' },
  fire: { id: 'fire', key: 70, label: 'Ranged attack' },
  examine: { id: 'examine', key: 88, label: 'Examine' },
  next: { id: 'next', key: 9, label: 'Next target' },
  confirm: { id: 'confirm', key: 13, label: 'Confirm target' },
  use: { id: 'use', key: 13, label: 'Use / equip' },
  select: { id: 'select', key: 13, label: 'Set active spell' },
  choose: { id: 'choose', key: 13, label: 'Choose option' },
  cancel: { id: 'cancel', key: 27, label: 'Cancel' },
  close: { id: 'close', key: 27, label: 'Close' }
}
const byMode = {
  normal: ['explore','pickup','interact','climb','inventory','spells','cast','fire','examine'],
  interact: ['cancel'], examine: ['next','cancel'], target: ['next','confirm','cancel'],
  inventory: ['use','close'], spellbook: ['select','close'], dialogue: ['choose'], blocked: []
}
export function getMode(game) {
  const player = game.player
  if (!player || !player.cb || player.cb.dead || player.helpDialogOpen) return 'blocked'
  if (game.overlayData.visible) {
    switch (game.overlayData.component) {
      case 'npc-dialogue': return 'dialogue'
      case 'inventory-equipment-view': return 'inventory'
      case 'spellbook': return 'spellbook'
      default: return 'blocked'
    }
  }
  if (player.interacting) return 'interact'
  if (player.examining) return 'examine'
  if (player.casting || player.targeting) return 'target'
  return 'normal'
}
export function getActions(mode) {
  return (byMode[mode] || []).map(id => actions[id])
}
export function directionEnabled(mode, id) {
  if (id === 'rest') return mode === 'normal'
  if (mode === 'dialogue') return id === 'n' || id === 's'
  return mode !== 'blocked' && Object.prototype.hasOwnProperty.call(byMode, mode)
}
export function getCommand(mode, id) {
  const direction = directions.find(entry => entry.id === id)
  if (direction) return directionEnabled(mode, id) ? direction : null
  return getActions(mode).find(entry => entry.id === id) || null
}
export function canSend(game, doc) {
  return Boolean(game.map && game.engine && getMode(game) !== 'blocked' &&
    !doc.querySelector('.v-dialog__content--active, .v-dialog--active'))
}
export function sendKey(keyCode, target) {
  for (const type of ['keydown', 'keyup']) {
    const event = new target.KeyboardEvent(type, { bubbles: true, cancelable: true, keyCode, which: keyCode })
    // Chromium normally accepts legacy keyCode; older implementations may not.
    for (const prop of ['keyCode', 'which']) {
      if (event[prop] !== keyCode) Object.defineProperty(event, prop, { value: keyCode })
    }
    target.dispatchEvent(event)
  }
}
export function sendCommand(game, doc, target, id) {
  if (!canSend(game, doc)) return false
  const command = getCommand(getMode(game), id)
  if (!command) return false
  sendKey(command.key, target)
  return true
}
export function sendDialogueChoice(game, doc, target, index) {
  if (!canSend(game, doc) || getMode(game) !== 'dialogue' || !Number.isInteger(index) || index < 0 || index > 8) return false
  const dialogue = game.overlayData.dialogue
  if (!dialogue || index >= dialogue.getChoices().length) return false
  sendKey(49 + index, target)
  return true
}
