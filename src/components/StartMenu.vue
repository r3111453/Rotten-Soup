<style>
.rs-character-grid > .flex { display: flex; min-width: 0; }
.rs-character-card { flex: 1 1 auto; min-width: 0; padding: 20px; display: flex; flex-direction: column; }
.rs-character-description { flex: 1 1 auto; min-width: 0; overflow-wrap: break-word; }
.rs-character-sprites { flex: 0 0 auto; }
.rs-character-sprites .sprite { display: block; }
.ability {
	cursor: pointer;
	border: 2px solid #4f4f4f;
	border-radius: 4px;
}

.sprite {
	cursor: pointer;
	padding: 3px;
}

.sprite:hover {
	cursor: pointer;
	background-color: #565656;
	padding: 3px;
	border-radius: 2px;
}

.spriteIsSelected {
	cursor: pointer;
	background-color: rgb(103, 141, 255);
	border-radius: 2px;
}
</style>

<template>
  <v-container fluid grid-list-xl>
    <v-layout row>
      <v-flex xs12>
        <h2>{{rsT("Welcome to Rotten Soup" )}}</h2>
        <v-btn small flat color="yellow darken-4" @click.stop="rsToggleLanguage()">{{rsLanguage === 'zh-TW' ? 'English' : '繁體中文'}}</v-btn>
      </v-flex>
    </v-layout>
    <v-layout row>
      <v-flex>
        <h3>{{rsT("Select your hero by clicking on the character you want to play" )}}</h3>
      </v-flex>
    </v-layout>
    <v-layout row wrap class="rs-character-grid">
      <v-flex style="padding: 10px" xs12 sm6 md4 v-for="(sprite, index) in playerSprites" :key="index">
        <!-- Card representing player class -->
        <v-card class="rs-character-card">
          <!-- Class name and short description  -->
          <v-layout row class="rs-character-description">
            <div>
              <h3>{{rsT(sprite.name)}}</h3>
              <p>{{rsT(sprite.description)}}</p>
            </div>
          </v-layout>
          <!--  Class abilities and stats-->
          <!-- <v-layout row>
                        <div>
                            <p>
                                Abilities
                            </p>
                            <v-flex xs4 v-for="(ability, index) in sprite.abilities" key="index">
                                <v-layout row>
                                    <v-tooltip bottom align-center>
                                        <p class="text-xs-center ma-0" style="max-width: 200px">
                                            {{ability.description}}
                                        </p>
                                        <img
                                            class="ability"
                                            v-bind:src="getSpellSplashArt(ability.school.toLowerCase(), ability.art)"
                                            slot="activator"
                                        />
                                    </v-tooltip>
                                </v-layout>
                            </v-flex>
                        </div>
          </v-layout>-->
          <!-- Possible sprites player can choose to play  -->
          <v-layout row>
            <h5>{{rsT("Characters" )}}</h5>
          </v-layout>
          <v-layout row wrap class="rs-character-sprites">
            <v-flex class="mr-2 ml-2" style="flex: 0 0 auto" v-for="id in sprite.sprites" :key="id">
              <img
                v-on:click="selectSprite(id)"
                v-bind:class="{spriteIsSelected : (selectedSprite === id), sprite : (selectedSprite !== id)}"
                :src="getPlayerSpriteImage(id)"
                :alt="rsT(sprite.name)"
                :title="rsT('Select a character sprite to begin.')"
              >
            </v-flex>
          </v-layout>
        </v-card>
      </v-flex>
    </v-layout>
  </v-container>
</template>

<script>
// import { Game } from '@/assets/js/game/Game.js'

export default {
	name: 'start-menu',
	// props: ['Game'],
	data() {
		return {
			selectedSprite: null,
			playerSprites: [
				{
					name: 'Monk',
					description: 'A master of martial arts with special healing abilities',
					abilities: [
						{
							name: 'Magic Dart',
							description: 'A magical dart of energy that deals between 1-8 damage to a target',
							school: 'conjuration',
							art: 'magic_dart'
						}
					],
					stats: {
						hp: 50,
						strength: 1,
						dexterity: 1,
						wisdom: 1
					},
					sprites: [4812, 4453, 3859, 4219]
				},
				{
					name: 'Ninja',
					description: 'A sneaky ninja of a secret order with the ability to stealth',
					abilities: [
						{
							name: 'Magic Dart',
							description: 'A magical dart of energy that deals between 1-8 damage to a target',
							school: 'conjuration',
							art: 'magic_dart'
						}
					],
					stats: {
						hp: 50,
						strength: 1,
						dexterity: 1,
						wisdom: 1
					},
					sprites: [4334, 4814]
				},
				{
					name: 'Knight',
					description: 'A proud knight, sworn to uphold chivalric values',
					abilities: [
						{
							name: 'Magic Dart',
							description: 'A magical dart of energy that deals between 1-8 damage to a target',
							school: 'conjuration',
							art: 'magic_dart'
						}
					],
					stats: {
						hp: 50,
						strength: 1,
						dexterity: 1,
						wisdom: 1
					},
					sprites: [4213, 4693]
				},
				{
					name: 'Barbarian',
					description: 'A wild and vicious savage with extreme strength and rage',
					abilities: [
						{
							name: 'Magic Dart',
							description: 'A magical dart of energy that deals between 1-8 damage to a target',
							school: 'conjuration',
							art: 'magic_dart'
						}
					],
					stats: {
						hp: 50,
						strength: 1,
						dexterity: 1,
						wisdom: 1
					},
					sprites: [4337, 4336]
				},
				{
					name: 'Wizard',
					description: 'A scholar of the arcane and all things magical',
					abilities: [
						{
							name: 'Magic Dart',
							description: 'A magical dart of energy that deals between 1-8 damage to a target',
							school: 'conjuration',
							art: 'magic_dart'
						}
					],
					stats: {
						hp: 50,
						strength: 1,
						dexterity: 1,
						wisdom: 1
					},
					sprites: [3858, 4218, 4813]
				},
				{
					name: 'Centaur',
					description: 'Half-man, half-beast with high speed and agility',
					abilities: [
						{
							name: 'Magic Dart',
							description: 'A magical dart of energy that deals between 1-8 damage to a target',
							school: 'conjuration',
							art: 'magic_dart'
						}
					],
					stats: {
						hp: 50,
						strength: 1,
						dexterity: 1,
						wisdom: 1
					},
					sprites: [8521, 8522, 8523]
				}
			]
		}
	},
	created() {},
	methods: {
		getPlayerSpriteImage(id) {
			return `images/player_sprites/${id}.png`
		},
		selectSprite(id) {
			this.$emit('spriteSelected', id)
			// this.selectedSprite = id
			// this.loadGame()
		},
		getSpellSplashArt(school, name) {
			return `images/spells/${school}/${name}.png`
		}
	}
}
</script>
