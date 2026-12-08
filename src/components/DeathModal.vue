<template>
  <div id="death">
    <v-dialog v-if="playerIsDead()" v-model="deathDialog" persistent max-width="600px">
      <v-card>
        <v-card-text class="text-xs-center">
          <h1 class="red--text lighten-1">{{rsT("You have died!" )}}</h1>
        </v-card-text>
        <v-card-text>
          <v-layout>
            <v-flex id="death_text">
              <div v-if="rsLanguage === 'zh-TW'">
              你共遊玩 {{cb.turnsTaken}} 回合。<p/>
              角色等級：{{cb.level}}；力量等級：{{cb.str}}。<p/>
              學會 {{cb.spells.length}} 種魔法，施法 {{cb.spellsCast}} 次。<p/>
              造成 {{cb.damageDealt}} 點傷害，受到 {{cb.damageTaken}} 點傷害。<p/>
              恢復 {{cb.healthRestored}} 點生命值，使用 {{cb.potionsConsumed}} 瓶藥水。<p/>
              擊敗 {{cb.enemiesKilled}} 名敵人。<p/>
              探索 {{cb.dungeonsExplored}} 層地下城，開啟 {{cb.chestsOpened}} 個寶箱。
            </div><div v-else>You played for {{cb.turnsTaken}} turns.
              <p/>
              You were level {{cb.level}}.
              Your strength was level {{cb.str}}.
              <p/>
              You knew {{formatNoOrMultiple("spell", cb.spells.length, "spells")}}.
              You casted {{formatNoOrMultiple("spell", cb.spellsCast, "spells")}}.
              <p/>
              You dealt {{cb.damageDealt}} damage. You received {{cb.damageTaken}} damage.
              <p/>
              You recovered {{formatNoOrMultiple("heath point", cb.healthRestored, "health points")}}.
              You consumed {{formatNoOrMultiple("potion", cb.potionsConsumed, "potions")}}.
              <p/>
              You defeated {{formatNoOrMultiple("enemy", cb.enemiesKilled, "enemies")}}.
              <p/>
              You explored {{formatNoOrMultiple("dungeon floor", cb.dungeonsExplored, "dungeon floors")}}.
              You looted {{formatNoOrMultiple("treasure chest", cb.chestsOpened, "treasure chests")}}.
              <p/>
            </div></v-flex>
          </v-layout>
        </v-card-text>
        <v-card-actions>
          <img src="images/death_icons/tombstone.png" width="100px" height="100px">
          <v-spacer/>
          <v-btn color="green darken-3" raised @click.stop="startNewGame()">{{rsT("Play Again" )}}</v-btn>
          <v-spacer/>
          <img src="images/death_icons/hasty-grave.png" width="120px" height="100px">
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { Game } from '@/assets/js/game/Game.js'
/* import other components here */
export default {
	data() {
		return {
			cb: Game.player.cb,
			dead: Game.player.cb.dead,
			deathDialog: true
		}
	},
	methods: {
		startNewGame() {
			location.reload()
		},
		formatNoOrMultiple(s, n, pluralString) {
			return `${n === 0 ? 'no' : n} ${n === 1 ? s : pluralString}`
		},
		playerIsDead() {
			return Game.player.isDead()
		}
	}
}
</script>
<style>
#death {
	z-index: 12500;
}
</style>
