<script setup>
import { inject,ref } from 'vue';
import GroupHeader from './GroupHeader.vue';
import GameCard from './GameCard.vue';

defineProps({
    group: Object,
    userGames:Object,
});

let { modals, data, openModal, hideModals } = inject('modals');

</script>

<template>
    <div class="flex flex-col flex-3 mb-10 bg-primary p-2 border border-secondary rounded-xl" :id="`group-${group.id}`">
        <GroupHeader :group_id="group.id" :groupname="group.groupname" :color="group.color" :icon="group.icon">
            {{ group.groupname }}
        </GroupHeader>

        <div>
            <ul 
                :data-group-id="group.id" 
                @dragover.prevent
                class="list group min-h-50"
            >
                <GameCard v-for="userGame in userGames"
                    :id="userGame.id"
                    :igdb_id="userGame.game.igdb_id" 
                    :cover="userGame.game.cover"
                    :name="(( userGame.custom_title )? userGame.custom_title : userGame.game.name)"
                    :developers="userGame.game.developers"
                    :platforms="userGame.platforms"
                    :rating="userGame.game.total_rating"
                    :rating_count="userGame.game.total_rating_count"
                    :finished="userGame.finished"
                    :first_release_date="userGame.game.first_release_date"
                    :game_id="userGame.game_id"
                    :hltb="userGame.game.duration"  
                />
            </ul>       
        </div>
        <button 
            @click.prevent="openModal('NewGame', 'newGame', group.id)"
            class="flex mt-auto p-4 gap-2 justify-center border border-secondary border-dashed border-2 rounded-xl text-secondary-content text-sm font-bold cursor-pointer" 
            :data-test="`crear-juego-${group.id}`">
            <iconify-icon icon="heroicons:plus-circle" width="20" height="20" />
            Añadir juego
        </button>
    </div>
</template>