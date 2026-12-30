<script setup>
import Buttons from './Buttons.vue'
import ModalBase from './BaseModal.vue';
import GameSelector from '@/Shared/Forms/GameSelector.vue';
import {inject, ref} from "vue";
import { useForm } from '@inertiajs/vue3';

let { modals, data, openModal, hideModals } = inject('modals');
import Field from '@/Shared/Forms/Field.vue'

defineProps({
    gamelist: Array
});

let selectedGame = ref('');
let platforms = ref('');

let gameForm = useForm({
    game: '',
    group: data.value.game.group ?? '',
    platforms: []
});

let storeGame = () => { 
    if ( gameForm.game === '' || isNaN(gameForm.game) ) {
        hideModals();
    }
    gameForm.post( route('games.store'), {
        preserveScroll: true,
        onSuccess: () => hideModals(),
    } );
    
}
</script>

<template>
    <ModalBase :show="modals.NewGame.value" title="Añade un nuevo juego al grupo">
        <div class="flex flex-col w-full space-y-2 text-secondary-content">

            <GameSelector v-model:game="gameForm.game" v-model:platforms="gameForm.platforms" :autofocus="true" :gamelist="gamelist"/>
            <p v-show="gameForm.errors.game" class="text-red-500 text-sm italic mb-4">{{ gameForm.errors.game }}</p>

            <Buttons type="nuevo-juego" @store="storeGame()"/>
        </div>
    </ModalBase>
    <!--div class="flex flex-col w-full space-y-2 text-secondary-content">
        @csrf

        <input type="hidden" name="group" :value="groupId" />

        <x-forms.game-selector x-model="game"  name="game" label="Selecciona el juego" data_test="juego"/>

        <x-modals.buttons type="nuevo-juego"/>
        
    </div-->
</template>