import { ref, watch } from 'vue'
import debounce from 'lodash-es/debounce';

export function useGameSearch() {
    const gameSearch = ref('');    
    const selectedGameName = ref('');
    const selectedGamePlatforms = ref([]);
    const gamesOpen = ref(false);
    const results = ref([]);
    const allGamesPlatforms = [];

    function init() {         
        watch(gameSearch, debounce( (value) => {
                showGames();
            }, 300)
        );
    }
    async function showGames(){
        if (gameSearch.value.length < 4) {
            results.value = [];
            gamesOpen.value = false;
            return;
        }
        const response = await fetch('/api/games/search?q='+encodeURIComponent(gameSearch.value));

        var developers = '';
        var data = await response.json();
        for(var k in data) {
            developers = ''
            for(var z in data[k]['involved_companies']){
                if(data[k]['involved_companies'][z]['developer'] == true)
                    developers += (( developers)?" | ":'')+data[k]['involved_companies'][z]['company']['name']
            }
            data[k]['developers']=developers;
            allGamesPlatforms.push( Array( data[k]['id'], data[k]['platforms'] ) )
        }
        results.value = data;
        gamesOpen.value = true;
    }

    function selectGame(game, name) {
        selectedGameName.value = name;
        gamesOpen.value = false;
        showPlatforms(game);
    }

    function showPlatforms(game) {
        //console.table(this.allGamesPlatforms);
        selectedGamePlatforms.value = [];
        var platformTemp = [];
        for (var i in allGamesPlatforms){
            if(allGamesPlatforms[i][0] == game){
                for ( var x in allGamesPlatforms[i][1]){

                    if(allGamesPlatforms[i][1][x]['id'] == 6){//caso especial del PC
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
                        platformTemp.push({id: allGamesPlatforms[i][1][x]['id'], name: allGamesPlatforms[i][1][x]['name']});
                    }
                    
                }
                break;
            }
        }
        selectedGamePlatforms.value = platformTemp;
        
    }

    return {
        init,
        selectGame,
        gamesOpen,
        gameSearch,
        results,
        selectedGameName,
        selectedGamePlatforms
    };
}