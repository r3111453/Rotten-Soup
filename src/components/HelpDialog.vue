<template>
  <div id="help">
    <v-tooltip
      bottom
      align-center
    >
      <span>{{rsT("Help" )}}</span>
      <v-btn
        small
        flat
        icon
        color="yellow darken-4"
        slot="activator"
        @click.stop="helpDialog=true"
      >
        <v-icon small>fa-question-circle</v-icon>
      </v-btn>
    </v-tooltip>
    <v-dialog
      v-model="helpDialog"
      max-width="800px"
    >
      <v-card style="background-color: #1e1f1f">
        <v-card-text class="text-xs-center">
          <h2 class="pa-1">{{rsT("Controls" )}}</h2>
        </v-card-text>
        <v-card-text>
          <div class="rs-quick-keys mb-3">
            <b>{{rsT('Common shortcuts')}}</b>
            <div class="rs-quick-key-grid mt-2">
              <div v-for="entry in quickKeys" :key="entry.key" class="rs-quick-key">
                <code>{{rsT(entry.key)}}</code><span>{{rsT(entry.label)}}</span>
              </div>
            </div>
          </div>
          <v-expansion-panel>
            <v-expansion-panel-content>
              <div
                slot="header"
                class="pl-2"
              >
                <b>{{rsT("All Keybinds" )}}</b>
              </div>
              <v-card flat>
                <v-card-text class="pb-0 pt-0">
                  <v-container>
                    <v-layout
                      row
                      class="pb-2"
                    >
                      <v-flex xs6>
                        <b>{{rsT("Keys" )}}</b>
                      </v-flex>
                      <v-flex xs6>
                        <b>{{rsT("Description" )}}</b>
                      </v-flex>
                    </v-layout>
                    <v-layout
                      row
                      wrap
                      v-for="(cheat, index) in cheatSheet"
                      :key="index"
                    >
                      <v-flex xs6>
                        <v-layout justify-start wrap>
                          <div
                            v-for="code in cheat.code.split('|')"
                            :key="code"
                          >
                            <code class="mr-2 text-xs-center">{{rsT(code)}}</code>
                          </div>
                        </v-layout>
                      </v-flex>
                      <v-flex xs6>
                        <p>{{rsT(cheat.description)}}</p>
                      </v-flex>
                    </v-layout>
                  </v-container>
                </v-card-text>
              </v-card>
            </v-expansion-panel-content>
            <v-expansion-panel-content>
              <div
                slot="header"
                class="pl-2"
              >
                <b>{{rsT("Magic and Ranged Combat" )}}</b>
              </div>
              <v-card flat>
                <v-card-text class="pt-0">
                  <v-container fluid>
                    <p>
                      <b>{{rsT("Magic" )}}</b>
                    </p>
                    <p>
                      {{rsT("To cast a spell, first select a spell from your spellbook by opening it with" )}}
                      <code>s</code> {{rsT("or" )}}
                      <code>m</code>{{rsT(". Then, you can press" )}}
                      <code>z</code>
                      {{rsT("to cast the selected spell. If your spell is targeted, you will enter targeting mode." )}}
                    </p>
                    <p>
                      <b>{{rsT("Ranged" )}}</b>
                    </p>

                    <p>
                      {{rsT("If you have a ranged weapon and proper ammunition equipped, press" )}}
                      <code>f</code> {{rsT("to enter targeting mode to fire your ranged weapon." )}}
                    </p>

                    <p>
                      <b>{{rsT("Targeting" )}}</b>
                    </p>{{rsT("In targeting mode, you can select a tile to cast a spell or shoot a projectile so long as it's within range. By default, targeting will select the nearest enemy. You can change the selected tile with the standard" )}}
                    <code>{{rsT("movement" )}}</code> {{rsT("keys. You can also cycle through enemies in view with" )}}
                    <code>tab</code>,
                    <code>=</code>{{rsT(", and" )}}
                    <code>/</code>{{rsT(". You cannot select a tile that is blocked or out of your line of sight. Pressing" )}}
                    <code>escape</code> {{rsT("will cancel your spell or ranged attack." )}}
                  </v-container>
                </v-card-text>
              </v-card>
            </v-expansion-panel-content>
            <v-expansion-panel-content>
              <div
                slot="header"
                class="pl-2"
              >
                <b>{{rsT("Movement and Examining" )}}</b>
              </div>
              <v-card flat>
                <v-card-text class="pb-0 pt-0">
                  <v-container>
                    <p>{{rsT("You can move with arrow keys, the numpad, or vi keys. You can move in all 8 directions." )}}</p>
                    <v-container class="text-xs-center">
                      <pre>y  k  u      7  8  9  </pre>
                      <pre> \ | /        \ | /   </pre>
                      <pre> h-+-l        4-5-6   </pre>
                      <pre> / | \        / | \   </pre>
                      <pre>b  j  n      1  2  3  </pre>
                      <pre>{{rsT("vi-keys     numberpad")}}</pre>
                    </v-container>
                    <p>
                      {{rsT("When in targeting mode, you can use these keys to switch to different tiles. Press" )}}
                      <code>x</code> {{rsT("to examine your surroundings. Press" )}}
                      <code>x</code> {{rsT("or" )}}
                      <code>escape</code> {{rsT("to leave the examine mode." )}}
                    </p>
                  </v-container>
                </v-card-text>
              </v-card>
            </v-expansion-panel-content>
            <v-expansion-panel-content>
              <div
                slot="header"
                class="pl-2"
              >
                <b>{{rsT("Melee Combat" )}}</b>
              </div>
              <v-card flat>
                <v-card-text class="pt-0">
                  <v-container fluid>
                    <p>
                      {{rsT("To fight an enemy with your fists or melee weapon, simply" )}}
                      <code>{{rsT("move" )}}</code> {{rsT("into a tile where they are standing." )}}
                    </p>
                  </v-container>
                </v-card-text>
              </v-card>
            </v-expansion-panel-content>

            <v-expansion-panel-content>
              <v-card flat>
                <div
                  slot="header"
                  class="pl-2"
                >
                  <b>{{rsT("Ladders, Resting, and Picking up Items" )}}</b>
                </div>
                <v-card-text class="pt-0">
                  <v-container fluid>
                    <p>
                      {{rsT("To pick up items off the ground, press" )}}
                      <code>,</code> {{rsT("or" )}}
                      <code>g</code>.
                    </p>
                    <p>
                      {{rsT("To rest for a turn and restore a little health, press" )}}
                      <code>.</code> {{rsT("or" )}}
                      <code>5</code> {{rsT("on the numpad." )}}
                    </p>
                    <p>
                      {{rsT("To climb ladders, press either" )}}
                      <code>&lt;</code> {{rsT("or" )}}
                      <code>&gt;</code> {{rsT("to use a ladder." )}}
                    </p>
                  </v-container>
                </v-card-text>
              </v-card>
            </v-expansion-panel-content>

            <v-expansion-panel-content>
              <div
                slot="header"
                class="pl-2"
              >
                <b>{{rsT("Inventory Management" )}}</b>
              </div>
              <v-card flat>
                <v-card-text class="pt-0">
                  <v-container fluid>
                    <p>
                      {{rsT("You can open the inventory screen by pressing" )}}
                      <code>i</code>{{rsT(". From here, you can use the movement keys to go back and forth between items. You can then press" )}}
                      <code>d</code> {{rsT("to drop the selected item, or either" )}}
                      <code>e</code> {{rsT("or" )}}
                      <code>enter</code> {{rsT("to interact with the selected item. Detailed information about the item will be shown in the view in the upper right." )}}
                    </p>
                  </v-container>
                </v-card-text>
              </v-card>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="yellow darken-4"
            flat
            @click.stop="helpDialog=false"
          >{{rsT("Close" )}}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
export default {
	name: 'help-dialog',
	data() {
		return {
			helpDialog: false,
            quickKeys: [
                { key: 'Arrow keys', label: 'Move / melee attack' },
                { key: 'Tab', label: 'Autoexplore' },
                { key: 'G', label: 'Pick up an item' },
                { key: 'I', label: 'Open inventory' },
                { key: 'E + ↑↓←→', label: 'Interact with entity in a direction' },
                { key: '.', label: 'Rest for a turn' },
                { key: 'S', label: 'Open spellbook' },
                { key: 'Z', label: 'Cast a spell' },
                { key: 'F', label: 'Fire a ranged weapon' },
                { key: 'Enter', label: 'Confirm target' },
                { key: 'X', label: 'Examine the area' },
                { key: 'Esc', label: 'Cancel targeting / close inventory or spellbook' },
                { key: '< / >', label: 'Use a ladder (stand on it first)' },
                { key: '1–9 (dialogue)', label: 'Choose a dialogue option' }
            ],
			cheatSheet: [
				{ code: '.|5', description: 'Rest for a turn' },
				{ code: ',|g', description: 'Pick up an item' },
				{ code: 'e|space| + a direction', description: 'Interact with entity in a direction' },

				{ code: '<|>|+|-', description: 'Use a ladder' },
				{ code: 'tab|Numpad-0', description: 'Autoexplore' },
				{ code: 'f', description: 'Fire a ranged weapon' },
				{ code: 'm|s', description: 'Open spellbook' },
				{ code: 'i', description: 'Open inventory' },
				{ code: 'z', description: 'Cast a spell' },
				{ code: 'x', description: 'Examine the area' },
                { code: 'D (inventory)', description: 'Drop the selected item' },
                { code: 'E / Enter (menus)', description: 'Confirm or use the selected item / spell' },
                { code: '1–9 (dialogue)', description: 'Choose a dialogue option' },
                { code: 'Tab / = / (targeting)', description: 'Cycle visible enemies while targeting' },
                { code: 'Enter / . / Numpad 5 (targeting)', description: 'Confirm ranged attack or spell' },
                { code: 'Shift + /', description: 'Open the help screen' }
			]
		}
	},
	mounted() {
		window.addEventListener('keydown', evt => {
			if ((evt.getModifierState('Shift') && evt.keyCode === 191) || (evt.keyCode === 27 && this.helpDialog)) {
				this.helpDialog = !this.helpDialog
			}
		})
	}
}
</script>
<style>
#help {
	z-index: 12500;
}
code {
	background-color: #1e1f1f !important;
	color: white !important;
}
</style>

<style scoped>
.rs-quick-keys { background: #292929; padding: 12px; border-radius: 4px; }
.rs-quick-key-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 16px; }
.rs-quick-key { display: flex; align-items: center; gap: 8px; min-width: 0; overflow-wrap: break-word; }
.rs-quick-key code { flex-shrink: 0; max-width: 58%; white-space: normal; overflow-wrap: break-word; }
@media (max-width: 600px) { .rs-quick-key-grid { grid-template-columns: minmax(0, 1fr); } }
</style>
