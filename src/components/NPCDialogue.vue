<template>
  <v-card class="pa-4 rs-npc-dialogue" v-if="overlayData.visible">
    <v-card-title class="display-1">
      {{rsT(getDialogue().getTitle())}}
    </v-card-title>
    <v-card-text class="headline">
      {{rsT(getDialogue().getText())}}
    </v-card-text>
    <v-card-text>
      <div class="rs-dialogue-hint mb-2">{{rsT('Click an option or use Up / Down and Enter')}}</div>
      <v-layout wrap>
        <v-flex xs12 class="ma-1" v-for="(choice, index) in getDialogue().getChoices()" :key="index">
          <v-layout align-center>
            <v-flex xs1 style="max-width: 35px">
              <span v-if="index === getDialogue().selectedChoice" class="pa-1 headline" style="margin: auto; font-weight: bold;">{{'>'}}</span>
            </v-flex>
            <v-flex xs11>
              <button type="button" class="rs-dialogue-button" :class="{dialogue_choice: index !== getDialogue().selectedChoice, selected_dialogue_choice: index === getDialogue().selectedChoice}"
                :disabled="index > 8" @mousedown.prevent @click.stop="choose(index, $event)">
                <span class="yellow--text darken-4">{{index+1}})</span>
                <span :class="{'grey--text': choice.visited}">{{rsT(choice.text)}}</span>
              </button>
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </v-card-text>
  </v-card>
</template>

<script>
import { Game } from '@/assets/js/game/Game.js'
import { sendDialogueChoice } from '@/quickControls.js'

export default {
	data() {
		return {
			overlayData: Game.overlayData,
			dialogue: Game.overlayData.dialogue
		}
	},
	methods: {
		choose(index, event) {
			if (event && event.currentTarget) event.currentTarget.blur()
			sendDialogueChoice(Game, document, window, index)
		},
		getDialogue() {
			return Game.overlayData.dialogue
		}
	}
}
</script>

<style lang="css">
.rs-dialogue-button { display: block; width: 100%; color: #fff; text-align: left; font-size: 18px; line-height: 1.5; cursor: pointer; overflow-wrap: break-word; }
.rs-dialogue-button:hover:not(:disabled) { background-color: #3d6262; border-color: #d5b66e; }
.rs-dialogue-button:disabled { cursor: default; }
.rs-dialogue-button:focus-visible { outline: 2px solid #e8c36c; outline-offset: 1px; }
.rs-dialogue-hint { color: #c4c4c4; font-size: 14px; line-height: 1.5; }
.rs-npc-dialogue {
  max-height: 100%;
  overflow-y: auto;
  overflow-wrap: break-word;
}
.rs-npc-dialogue .headline { line-height: 1.5 !important; }
.rs-npc-dialogue .dialogue_choice,
.rs-npc-dialogue .selected_dialogue_choice { min-width: 0; }

.dialogue_choice {
	padding: 10px;
	border: 2px solid #4f4f4f;
	background-color: #294646;
	border-radius: 4px;
}

/* .dialogue_choice:hover {
  background-color: #698394;
  cursor: pointer;
} */

.selected_dialogue_choice {
	padding: 10px;
	border: 2px solid #f57f17;
	background-color: #294646;
	border-radius: 4px;
}

/* .selected_dialogue_choice:hover {
  background-color: #698394;
  cursor: pointer;
} */
</style>
