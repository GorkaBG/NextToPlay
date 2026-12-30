<script setup>
import { ref, watch } from 'vue';
import { useGameSearch } from '@/Shared/Composables/useGameSearch'
import Field from './Field.vue';
import debounce from 'lodash-es/debounce';

const { init, selectGame, gamesOpen, gameSearch, results, selectedGameName, selectedGamePlatforms } = useGameSearch();

let selectedGame = defineModel('game');
let platforms = defineModel('platforms');

defineProps({
    gamelist: Array,
    autofocus: {
        type: Boolean,
        default: false
    }
});

init();

let searchFocus = () => {
    gamesOpen.value = true;
}
</script>

<template>

    <div class="flex flex-col dropdown max-w-full">
        <input type="hidden" required name="game" v-model="selectedGame" data_test="juego">    

        <Field 
            v-model="gameSearch"
            name="gameSelector"
            label="Selecciona el juego"
            required
            placeholder="Escribe para buscar..."
            @click="searchFocus"
            :autofocus="autofocus"
            data-test="juego-busqueda"
        />

        <ul 
            v-show="gamesOpen && results.length > 0"
            class="dropdown-content flex flex-col py-2 px-3 shadow bg-secondary tex-secondary-content rounded-box w-full max-h-100 space-y-2 overflow-y-auto z-50  border border-secondary-content scrollbar-thumb-secondary-content"
            style="margin-top: 100px;"
        >            
            <li 
                v-for="(game, index) in results" 
                :key="game.id" 
                v-show="! gamelist.includes(game.id)" 
                @click="
                    selectGame(game.id, game.name);
                    platforms = [];
                    selectedGame = game.id;
                "
                :data-tip="game.name" 
                :data-test="'juego-' + (index+1)" 
                class="flex p-3 bg-secondary-content/30 rounded-box w-full cursor-pointer tooltip"> 
                <div class="max-w-[15%]">
                    <img :src="game.cover.url" v-show="game.cover.url.length>0" class="size-15 rounded-box" />
                </div>
                <div class="flex flex-col max-w-[85%] justify-between text-left py-1 px-3">
                    <div class="title text-primary-content font-bold text-base">
                        <span v-text="game.name" class="gameName"></span> (<span v-text="new Date(game.first_release_date * 1000).getFullYear()"></span>)
                    </div>
                    <div class="text-xs uppercase font-semibold opacity-60 text-secondary-content">
                        <span v-text="game.developers"></span>
                    </div>
                </div>
            </li>
        </ul>

        <h4 
            v-text="selectedGameName"
            class="mt-4 font-bold text-xl text-primary-content"
        ></h4>
        <p 
            v-show="selectedGamePlatforms.length > 0"
        >
            Selecciona la(s) plataforma(s) o tienda(s) donde lo tienes para jugar
        </p>
        <div class="grid grid-cols-2 mt-4 gap-2">
            <div v-for="(pl, index) in selectedGamePlatforms" :key="pl.id" :data-test="'plataforma-' + pl.name.replaceAll(' ', '-')">
                <input type="checkbox" v-model="platforms" :id="pl.name" :value="pl.id" class="mr-2"/>
                <label :for="pl.name"><span v-text="pl.name"/></label>
            </div>
        </div>
    </div>
</template>