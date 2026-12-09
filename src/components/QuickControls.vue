<template>
  <section class="rs-quick-controls" :aria-label="rsT('Quick controls')">
    <div class="rs-control-heading">
      <strong>{{rsT('Quick controls')}}</strong>
      <button type="button" class="rs-control-toggle" :aria-expanded="expanded ? 'true' : 'false'"
        @click.stop="expanded = !expanded">{{rsT(expanded ? 'Collapse' : 'Expand')}}</button>
    </div>
    <div v-if="expanded">
      <div class="rs-control-mode" aria-live="polite">{{rsT(hint)}}</div>
      <div class="rs-control-grids">
        <div class="rs-direction-grid">
          <button v-for="entry in directions" :key="entry.id" type="button"
            :class="['rs-control-button', {'rs-direction-button': entry.id !== 'rest'}]"
            :disabled="!directionAllowed(entry.id)" :title="rsT(entry.title)"
            :aria-label="rsT(entry.title)" @mousedown.prevent @click.stop="run(entry.id, $event)">
            {{rsT(entry.label)}}
          </button>
        </div>
        <div class="rs-action-grid">
          <button v-for="entry in actions" :key="entry.id" type="button" class="rs-control-button"
            :title="rsT(entry.label)" @mousedown.prevent @click.stop="run(entry.id, $event)">{{rsT(entry.label)}}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { Game } from '@/assets/js/game/Game.js'
import { directions, getMode, getActions, directionEnabled, sendCommand } from '@/quickControls.js'
const hints = {
  normal: 'Move or choose an action',
  interact: 'Choose an adjacent direction',
  examine: 'Move the inspection cursor',
  target: 'Choose a target, then confirm',
  inventory: 'Select an item, then use or equip',
  spellbook: 'Select a spell, then set it active',
  dialogue: 'Choose a dialogue option',
  blocked: 'Controls unavailable'
}
export default {
  name: 'quick-controls',
  data() {
    return { directions, mode: getMode(Game), expanded: true, overlay: Game.overlayData, cb: Game.player.cb }
  },
  computed: {
    actions() { return getActions(this.mode) },
    hint() { return hints[this.mode] || hints.blocked }
  },
  watch: {
    'overlay.visible': 'syncMode',
    'overlay.component': 'syncMode',
    'cb.dead': 'syncMode'
  },
  mounted() {
    window.addEventListener('keydown', this.afterKey)
    this.syncMode()
  },
  beforeDestroy() {
    window.removeEventListener('keydown', this.afterKey)
  },
  methods: {
    syncMode() { this.mode = getMode(Game) },
    afterKey() { this.$nextTick(this.syncMode) },
    directionAllowed(id) { return directionEnabled(this.mode, id) },
    run(id, event) {
      if (event && event.currentTarget) event.currentTarget.blur()
      sendCommand(Game, document, window, id)
      this.syncMode()
    }
  }
}
</script>

<style scoped>
.rs-quick-controls { width: 100%; min-width: 0; padding: 6px 0; border-top: 1px solid #484848; border-bottom: 1px solid #484848; }
.rs-control-heading { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
.rs-control-heading strong { color: #f2d58b; font-size: 13px; }
.rs-control-toggle { color: #ddd; font-size: 12px; padding: 2px 5px; border: 1px solid #666; border-radius: 3px; background: #292929; }
.rs-control-mode { color: #c9c9c9; font-size: 12px; line-height: 1.4; padding: 4px 0; overflow-wrap: break-word; }
.rs-control-grids { display: grid; grid-template-columns: minmax(92px, 2fr) minmax(0, 3fr); gap: 5px; align-items: start; }
.rs-direction-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 3px; }
.rs-action-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3px; }
.rs-control-button { min-width: 0; min-height: 30px; padding: 3px 2px; color: #f4f4f4; border: 1px solid #626262; border-radius: 3px; background: #343434; font-size: 12px; line-height: 1.25; cursor: pointer; overflow-wrap: break-word; }
.rs-direction-button { font-size: 18px; }
.rs-control-button:hover:not(:disabled), .rs-control-toggle:hover { background: #56503b; border-color: #d5b66e; }
.rs-control-button:focus-visible, .rs-control-toggle:focus-visible { outline: 2px solid #e8c36c; outline-offset: 1px; }
.rs-control-button:disabled { opacity: .35; cursor: default; }
</style>
