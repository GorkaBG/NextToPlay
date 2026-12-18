<script setup>
import { inject, useTemplateRef, computed } from 'vue';
import { usePage } from '@inertiajs/vue3';

defineProps({
    finished: Boolean,
    cover: String,
    id: Number
})

const page = usePage();
const showFinished = computed(() => Boolean(page.props.config.show_finished));
const theme = computed(() => page.props.config.theme);

const gamecard = useTemplateRef('gamecard')
const {dragged, placeholder} = inject('kanban');
const dragstart = () => {
    dragged.value = gamecard.value;

    placeholder.value = document.createElement('li');
    placeholder.value.style.height = (gamecard.value.offsetHeight/1.5) + 'px';
    placeholder.value.classList.add('placeholder');

    gamecard.value.parentNode.insertBefore(placeholder.value, gamecard.value.nextSibling);
    gamecard.value.style.opacity = '0.4';
}
const dragend = () => {
    placeholder.value.replaceWith(dragged.value);
    dragged.value.style.opacity = '1';
    dragged.value = null;
    placeholder.value = null;
    gamecard.value.setAttribute('draggable', 'false');
    
    reorder_games(
        gamecard.value.dataset.gameUserId, 
        gamecard.value.parentNode.dataset.groupId, 
        Array.from(gamecard.value.parentNode.children).indexOf(gamecard.value)+1
    );
}
const dragover = (event) => { 
    if (dragged.value && gamecard.value !== dragged.value && gamecard.value !== placeholder.value) {
        const rect = gamecard.value.getBoundingClientRect();
        const after = event.clientY > rect.top + rect.height / 2;
        gamecard.value.parentNode.insertBefore(
            placeholder.value,
            after ? gamecard.value.nextElementSibling : gamecard.value
        );
    }
}
</script>

<template>
    <li 
        v-show="!finished || showFinished"
        ref="gamecard"
        draggable="false"
    @dragstart="dragstart"
    @dragend="dragend"
    @dragover.prevent="dragover" 
        :data-game-user-id="id"   
        :class="'gamecard mb-2 rounded-xl ' + ((finished)?'opacity-50 ':'')" 
        :style="'background-image: url( ' + (( cover.length > 0 )? '/storage/' + cover : '/images/NextToPlay.webp') + '); background-position: center;background-size:cover;'"
    >
        <slot />
    </li>
</template>