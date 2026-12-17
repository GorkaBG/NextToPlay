<script setup>
import { usePage, useForm } from '@inertiajs/vue3';
import { computed, inject, ref } from 'vue';
import Icon from '@/Shared/Icons/Icon.vue';

let { openModal } = inject('modals');

const page = usePage();
const showFinished = computed(() => Boolean(page.props.config.show_finished));
const theme = computed(() => page.props.config.theme);

let props = defineProps({
    'id': Number,
    'game_id': Number,
    'igdb_id': Number,
    'cover': String,
    'name': String,
    'developers': Array,
    'platforms': Array,
    'rating': Number,
    'rating_count': Number,
    'finished': Number,
    'first_release_date': String,
    'hltb': Array,
})

/*conversión de tiempos de HLTB*/
if(props.hltb !== null &&  props.hltb.length > 0 && props.hltb[0] != 0){ 
    let hours;let decimal;
    props.hltb.forEach(function(duration, k, arr){
        hours = Math.floor(duration);
        decimal = duration - hours;
        arr[k] = String(hours) + (( decimal >= 0.25 && decimal <= 0.75 )? '½':'');
    });
}

let finishedForm = useForm({});
let deleteForm = useForm({});

let finishGame = (gameId) => {
    finishedForm.patch( route('games.toggle-finished', gameId ), {
        preserveScroll: true,
    });
}
let deleteGame = (gameId) => {
    finishedForm.delete( route ('games.delete', gameId), {
        preserveScroll: true,
    });
}

const params = ref({
    gameName: computed(() => props.name),
    itemId: props.id,
    cover: props.cover,
    finished: computed(() => props.finished),
    developers: props.developers,
    platforms: computed(() => props.platforms),
});
</script>

<template>
    <li 
        v-show="!finished || showFinished"
        draggable="false"
        :data-game-user-id="id"   
        :class="'gamecard mb-2 rounded-xl ' + ((finished)?'opacity-50 ':'')" 
        :style="'background-image: url( ' + (( cover.length > 0 )? '/storage/' + cover : '/images/NextToPlay.webp') + '); background-position: center;background-size:cover;'"
    >
        <div class="flex rounded-xl border border-secondary shadow-md h-[120px] py-2 px-1 bg-gradient w-full" style="background: 
            linear-gradient(
                to right,
                color-mix(in srgb, var(--color-secondary) 97%, transparent) 10%,
                color-mix(in srgb, var(--color-secondary) 97%, transparent) 40%,
                color-mix(in srgb, var(--color-secondary) 92%, transparent) 60%,
                color-mix(in srgb, var(--color-secondary) 92%, transparent) 80%,
                color-mix(in srgb, var(--color-secondary) 97%, transparent) 95%,
                var(--color-secondary) 100%
            );"
        >
            <div 
                @mousedown="$el.closest('li').setAttribute('draggable', 'true')"
                @mouseup.window="$el.closest('li').setAttribute('draggable', 'false')"
                class="flex items-center [6%] space-x-0 content-center cursor-move dragpoint"
            >        
                <iconify-icon icon="mdi:drag-vertical" with="25" height="25" class="text-secondary-content"/>
            </div>
            <div class="flex w-[19%] items-center {{ (($finished)?'grayscale ':'')}} roundex-lg overflow-hidden">
                <img v-if="cover" :src="'/storage/' + cover" :alt="name" 
        draggable="false" class="w-full max-w-100 rounded-box">                
            </div>
            <div class="flex flex-col w-[53%] justify-between text-left py-3 px-3">
                <div class="title text-primary-content font-bold text-base/5 line-clamp-3">
                    {{ name }}
                </div>
                <div class="text-xs uppercase font-semibold opacity-60 text-secondary-content">
                    <span v-for="(developer, i) in developers" >
                        {{  ((i>0)?' | ':'') + developer.name }}
                    </span>
                </div>
            </div>

            <div class="flex flex-col w-[16%] h-full px-2 py-4 text-secondary-content text-xs">                
                <div v-if="hltb !== null &&  hltb.length > 0 && hltb[0] != 0">
                    <div class="flex flex-1 items-center">
                        <iconify-icon icon="heroicons:clock" class="size-4 mr-1"/> {{hltb[0]}}h
                    </div>
                    <div class="flex flex-1 items-center">
                        <iconify-icon icon="heroicons:sparkles" class="size-4 mr-1"/> {{ hltb[1] }}h
                    </div>
                    <div class="flex flex-1 items-center">
                        <iconify-icon icon="heroicons:trophy" class="size-4 mr-1"/> {{ hltb[2] }}h
                    </div>
                </div>
            </div>

            <div class="flex flex-col w-[12%] justify-center space-y-2 items-center">
                <span v-for="platform in platforms" :title="platform.name">
                    <Icon v-if="platform.icon !== '' && platform.icon.includes('ico-')" :icon="platform.icon.substring(7)" :class="'text-secondary-content opacity-70 h-' + parseInt( platform.icon.substring(4,6) )" />

                    <iconify-icon v-if="platform.icon !== '' &&  ! platform.icon.includes('ico-')" :icon="platform.icon" :with="(( platform.name.includes('PlayStation') )? '35':'22')" :height="(( platform.name.includes('PlayStation') )? '35':'22')"  class="text-secondary-content opacity-70"/>

                    <iconify-icon v-if="platform.icon === ''" icon="mdi:controller-classic" class="text-secondary-content size-6 opacity-70"/>
                </span>
            </div>
            
            <div class="w-[4%] dropdown dropdown-end">
                <div tabindex="0" role="button" class="avatar cursor-pointer">                 
                    <iconify-icon icon="mdi:dots-vertical" class="size-5 text-secondary-content"  :data-test="`menu-juego-${id}`"/>           
                </div>
                <ul
                    tabindex="-1"
                    class="menu menu-xs dropdown-content bg-secondary rounded-box z-1 w-52 p-2 shadow space-y-2 text-secondary-content font-bold "
                >
                    <li>                                           
                        <button @click.prevent="finishGame(id)" class="flex w-full gap-2 text-sm items-center p-1 rounded-lg cursor-pointer hover:text-primary-content" :data-test="`finalizar-juego-${id}`">                            
                            <iconify-icon v-if="finished" icon="mdi:checkbox-blank-circle-outline" width="16" height="16"/> <span v-if="finished">Quitar finalizado</span>
                            <iconify-icon  v-if="! finished"icon="mdi:checkbox-marked-circle-outline" width="16" height="16"/> <span v-if="! finished">Finalizado</span>
                        </button>                        
                    </li>
                    <li>
                        <button 
                            type="button" 
                            @click.prevent="openModal('EditGame', 'editGame', params)"
                            class="flex w-full gap-2 text-sm items-center p-1 rounded-lg cursor-pointer hover:text-primary-content"
                            :data-test="`editar-juego-${id}`"
                        >
                            <iconify-icon icon="mdi-pencil-circle-outline" width="16" height="16"/> Editar
                        </button>
                    </li>
                    <li>
                        <button @click.prevent="deleteGame(id)" class="flex w-full gap-2 text-sm items-center p-1 rounded-lg cursor-pointer hover:text-primary-content" :data-test="`quitar-juego-${id}`">
                            <iconify-icon icon="mdi:progress-close" width="16" height="16"/> Quitar
                        </button>                        
                        
                    </li>
                </ul>
            </div>

        </div>
    </li>
</template>