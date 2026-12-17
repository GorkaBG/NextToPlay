<script setup>
import { ref, watch } from 'vue';
import { useGameSearch } from '@/Shared/Composables/useGameSearch'
import Field from './Field.vue';
import debounce from 'lodash-es/debounce';

const { init, selectGame, gamesOpen, gameSearch, results, selectedGameName, selectedGamePlatforms } = useGameSearch();

let selectedGame = defineModel('game');
let platforms = defineModel('platforms');

defineProps({
    gamelist: Array
});
/*let gameSearchHandler = {
    gameSearch: ref(''),
    //selectedGame,
    selectedGameName: ref(''),
    selectedGamePlatforms: ref([]),
    open: ref(false),
    results: ref([]),
    allGamesPlatforms: [],

    init(/*gameModel*//*) { 
        //this.selectedGame = gameModel;
        watch(this.gameSearch, debounce( (value) => {
                this.showGames();
            }, 300)
        );
    },
    async showGames(){
        if (this.gameSearch.value.length < 4) {
            this.results.value = [];
            return;
        }
        const response = await fetch('/api/games/search?q='+encodeURIComponent(this.gameSearch.value));

        var developers = '';
        var data = await response.json();
        for(var k in data) {
            developers = ''
            for(var z in data[k]['involved_companies']){
                if(data[k]['involved_companies'][z]['developer'] == true)
                    developers += (( developers)?" | ":'')+data[k]['involved_companies'][z]['company']['name']
            }
            data[k]['developers']=developers;
            this.allGamesPlatforms.push( Array( data[k]['id'], data[k]['platforms'] ) )
        }
        this.results.value = data;
    },
    selectGame(game, name) {
        //this.selectedGame.value = game;
        this.selectedGameName.value = name;
        this.open.value = false;
        this.showPlatforms(game);
    },
    showPlatforms(game) {
        //console.table(this.allGamesPlatforms);
        this.selectedGamePlatforms.value = [];
        var platformTemp = [];
        for (var i in this.allGamesPlatforms){
            if(this.allGamesPlatforms[i][0] == game){
                for ( var x in this.allGamesPlatforms[i][1]){

                    if(this.allGamesPlatforms[i][1][x]['id'] == 6){//caso especial del PC
                        platformTemp.push({id: "6|1", name: "Steam"});
                        platformTemp.push({id: "6|2", name: "Epic"});
                        platformTemp.push({id: "6|3", name: "GOG" });
                        platformTemp.push({id: "6|4", name: "Xbox Game Pass"});
                        platformTemp.push({id: "6|5", name: "CD/DVD"});
                        platformTemp.push({id: "6|6", name: "Battle.net"});
                        platformTemp.push({id: "6|7", name: "GeForce Now"});
                        platformTemp.push({id: "6|8", name: "EA App"});
                        platformTemp.push({id: "6|9", name: "Ubisoft Connect"});
                        platformTemp.push({id: "6|10", name: "Rockstar Launcher"});
                        platformTemp.push({id: "6|11", name: "Itch.io"});
                        platformTemp.push({id: "6|12", name: "Microsoft Store"});
                        platformTemp.push({id: "6|13", name: "Amazon Luna"});
                    }else{                                
                        platformTemp.push({id: this.allGamesPlatforms[i][1][x]['id'], name: this.allGamesPlatforms[i][1][x]['name']});
                    }
                    
                }
                break;
            }
        }
        //this.selectedGamePlatforms.push(allPlatforms[i][1][x]);
        this.selectedGamePlatforms.value = platformTemp;
        
    }
}
gameSearchHandler.init(selectedGame);
*/
init();

let searchFocus = () => {
    gamesOpen.value = true;
}
</script>

<template>

    <label for="game" class="block text-lg font-semibold mb-2">
        Selecciona el juego
    </label>

    <div class="flex flex-col dropdown max-w-full">
        <input type="hidden" required name="game" v-model="selectedGame" data_test="juego">    

        <Field 
            v-model="gameSearch"
            name="gameSelector"
            required
            placeholder="Escribe para buscar..."
            @click="searchFocus"
            autofocus
            data-test="juego-busqueda"
        />

        <ul 
            v-show="gamesOpen && results.length > 0"
            class="dropdown-content flex flex-col py-2 px-3 shadow bg-secondary tex-secondary-content rounded-box w-full max-h-100 space-y-2 overflow-y-auto z-50 mt-17 border border-secondary-content scrollbar-thumb-secondary-content"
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

<script>

/*


    document.addEventListener('alpine:init', () => {
        Alpine.data('gameSelector', (initialValue) => ({
            gameSearch: initialValue,
            selectedGame: initialValue,
            selectedGameName: '',
            selectedGamePlatforms: [],
            open: false,
            results: [],
            

            init() {
                this.$watch('selectedGame', (newValue) => {
                    
                });
            },

            async showGames() {
                if (this.gameSearch.length < 4) {
                    this.results = [];
                    return;
                }
                const response = await fetch(`{{ route('games.search') }}?q=${encodeURIComponent(this.gameSearch)}`);

                var developers = '';
                var data = await response.json();
                for(var k in data) {
                    developers = ''
                    for(var z in data[k]['involved_companies']){
                        if(data[k]['involved_companies'][z]['developer'] == true)
                            developers += (( developers)?" | ":'')+data[k]['involved_companies'][z]['company']['name']
                    }
                    data[k]['developers']=developers;
                    allPlatforms.push( Array( data[k]['id'], data[k]['platforms'] ) )
                }
                this.results = data;
                
            },

            selectGame(game, name) {
                this.selectedGame = game;
                this.selectedGameName = name;
                this.open = false;
                this.showPlatforms(game);
            },

            async showPlatforms(game) {
                //console.table(allPlatforms);
                this.selectedGamePlatforms = [];
                var platformTemp = [];
                for (var i in allPlatforms){
                    if(allPlatforms[i][0] == game){
                        for ( var x in allPlatforms[i][1]){

                            if(allPlatforms[i][1][x]['id'] == 6){//caso especial del PC
                                platformTemp.push({id: "6|1", name: "Steam"});
                                platformTemp.push({id: "6|2", name: "Epic"});
                                platformTemp.push({id: "6|3", name: "GOG" });
                                platformTemp.push({id: "6|4", name: "Xbox Game Pass"});
                                platformTemp.push({id: "6|5", name: "CD/DVD"});
                                platformTemp.push({id: "6|6", name: "Battle.net"});
                                platformTemp.push({id: "6|7", name: "GeForce Now"});
                                platformTemp.push({id: "6|8", name: "EA App"});
                                platformTemp.push({id: "6|9", name: "Ubisoft Connect"});
                                platformTemp.push({id: "6|10", name: "Rockstar Launcher"});
                                platformTemp.push({id: "6|11", name: "Itch.io"});
                                platformTemp.push({id: "6|12", name: "Microsoft Store"});
                                platformTemp.push({id: "6|13", name: "Amazon Luna"});
                            }else{                                
                                platformTemp.push({id: allPlatforms[i][1][x]['id'], name: allPlatforms[i][1][x]['name']});
                            }
                            
                        }
                        break;
                    }
                }
               //this.selectedGamePlatforms.push(allPlatforms[i][1][x]);
                this.selectedGamePlatforms = platformTemp;
                
            }
        }));
    });*/
</script>

<!--div 
    x-data="gameSelector('{{ $value }}')" 
    x-modelable="selectedGame"
    @close-modal.window="iconPreview = null;selectedGame=null;showPlatforms(0);results=Array();allPlatforms=Array();selectedGameName=''"
    class="flex flex-col dropdown max-w-full" 
    {{ $attributes }}
>  

    <input type="hidden" required name="{{ $name }}" :value="selectedGame"  data-test="{{ $data_test }}">
    <x-forms.field 
        name="gameSelector"
        required
        placeholder="Escribe para buscar..."
        x-model="gameSearch"
        @input.debounce.300ms="showGames()"
        @focus="open = true"
        @click.away="open = false"
        data-test="{{ $data_test }}-busqueda"
    />  


    <ul class="dropdown-content flex flex-col py-2 px-3 shadow bg-secondary tex-secondary-content rounded-box w-full max-h-100 space-y-2 overflow-y-auto z-50 mt-11 border border-secondary-content scrollbar-thumb-secondary-content" x-show="open && results.length > 0">
        <template x-for="(game, index) in results" :key="game.id">
            <li 
                x-show="! gamelist.includes(game.id)"
                @click="selectGame(game.id, game.name)" 
                :data-tip="game.name"
                class="flex p-3 bg-secondary-content/30 rounded-box w-full cursor-pointer tooltip"
                :data-test="'juego-' + (index+1)"  
            >
                <div class="max-w-[15%]">
                    <img :src="game.cover.url" x-show="game.cover.url.length>0" class="size-15 rounded-box" />
                </div>
                <div  class="flex flex-col max-w-[85%] justify-between text-left py-1 px-3">
                    <div  class="title text-primary-content font-bold text-base">
                        <span x-text="game.name" class="gameName"></span> (<span x-text="new Date(game.first_release_date * 1000).getFullYear()"></span>)
                    </div>
                    <div class="text-xs uppercase font-semibold opacity-60 text-secondary-content">
                        <span x-text="game.developers"></span>
                    </div>
                </div>
            </li>
        </template>
    </ul>

    <h4 
        x-text="selectedGameName"
        class="mt-4 font-bold text-xl text-primary-content"
    ></h4>
    <p 
        x-show="selectedGamePlatforms.length > 0"
    >
        Selecciona la(s) plataforma(s) o tienda(s) donde lo tienes para jugar
    </p>
    <div class="grid grid-cols-2 mt-4 gap-2">
        <template x-for="(pl, index) in selectedGamePlatforms" :key="pl.id">
            <div :data-test="'plataforma-' + (index+1)">
                <input type="checkbox" name="platforms[]" :id="pl.name" :value="pl.id"/>
                <label :for="pl.name"><span x-text="pl.name"></label>
            </div>
        </template> 
    </div>
    
</div-->