<script setup>
import {  useForm } from '@inertiajs/vue3';
import { computed, inject, ref } from 'vue';
    
const props = defineProps({
    id: Number,
    gameId: Number,
    name:String,
    cover: String,
    finished: Boolean,
    developers: Object,
    platforms: Object
})

const { openModal } = inject('modals');

const finishedForm = useForm({});
const deleteForm = useForm({});

const finishGame = (gameId) => {
    finishedForm.patch( route('games.toggle-finished', gameId ), {
        preserveScroll: true,
    });
}
const deleteGame = (gameId) => {
    finishedForm.delete( route ('games.delete', gameId), {
        preserveScroll: true,
    });
}

const params = ref({
    gameName: computed(() => props.name),
    itemId: props.id,
    gameId: props.gameId,
    cover: props.cover,
    finished: computed(() => props.finished),
    developers: props.developers,
    platforms: computed(() => props.platforms),
});
</script>

<template>
    <div class="w-[4%] dropdown dropdown-end">
        <div tabindex="0" role="button" class="avatar cursor-pointer">                 
            <iconify-icon icon="mdi:dots-vertical" class="size-5 text-secondary-content"  :data-test="`menu-juego-${id}`"/>           
        </div>
        <ul
            tabindex="-1"
            class="menu menu-xs dropdown-content bg-secondary rounded-box z-1 w-52 p-2 shadow space-y-2 text-secondary-content font-bold "
        >
            <li>                                           
                <button onclick="document.activeElement.blur()" @click="finishGame(id);" class="flex w-full gap-2 text-sm items-center p-1 rounded-lg cursor-pointer hover:text-primary-content" :data-test="`finalizar-juego-${id}`">                            
                    <iconify-icon v-if="finished" icon="mdi:checkbox-blank-circle-outline" width="16" height="16"/> <span v-if="finished">Quitar finalizado</span>
                    <iconify-icon  v-if="! finished"icon="mdi:checkbox-marked-circle-outline" width="16" height="16"/> <span v-if="! finished">Finalizado</span>
                </button>                        
            </li>
            <li>
                <button 
                    type="button" 
                    @click="openModal('EditGame', 'editGame', params)"
                    class="flex w-full gap-2 text-sm items-center p-1 rounded-lg cursor-pointer hover:text-primary-content"
                    :data-test="`editar-juego-${id}`"
                >
                    <iconify-icon icon="mdi-pencil-circle-outline" width="16" height="16"/> Editar
                </button>
            </li>
            <li>
                <button @click="deleteGame(id)" class="flex w-full gap-2 text-sm items-center p-1 rounded-lg cursor-pointer hover:text-primary-content" :data-test="`quitar-juego-${id}`">
                    <iconify-icon icon="mdi:progress-close" width="16" height="16"/> Quitar
                </button>                        
                
            </li>
        </ul>
    </div>
</template>