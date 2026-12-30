<script setup>
import Navbar from '@/Shared/Navbar.vue';
import Alert from '@/Shared/Alert.vue';
import { Head, usePage } from '@inertiajs/vue3';
import { computed, watch, ref, provide, reactive  } from 'vue';

Head.name = 'Head';

const page = usePage()
const theme = computed(() => page.props.config.theme);
const flashSuccess = computed(() => page.props.flash?.success);
const flashError = computed(() => page.props.flash?.error);

document.documentElement.setAttribute('data-theme', theme.value)
watch (theme, () => { 
    document.documentElement.setAttribute('data-theme', theme.value)
});

let modals = {
    'NewEditGroup': ref(false),
    'NewGame': ref(false),
    'EditGame': ref(false),
    'DeleteGroup': ref(false),
};
let data = ref({
    'group': {},
    'game': {},
});

provide('modals', {
    modals,
    data,
    openModal: (modal, type, params) => {
        modals[modal].value = true;
        if(type === 'group'){ 
            data.value.group.name = params.name ?? '';
            data.value.group.color = params.color ?? '';
            data.value.group.id = params.id ?? '';
            data.value.group.icon = params.icon ?? '';
        }
        if(type === 'dialog'){
            data.value.group.id = params;
        }
        if(type === 'newGame'){
            data.value.game.group = params;
        }
        if(type === 'editGame'){
            data.value.game.gameName = params.gameName;
            data.value.game.itemId = params.itemId;
            data.value.game.gameId = params.gameId;
            data.value.game.cover = params.cover;
            data.value.game.finished = params.finished;
            data.value.game.developers = params.developers;
            data.value.game.platforms = params.platforms;
        }
    },
    hideModals: () => {
        Object.values(modals).forEach( (m) => m.value=false ) ;
        data.value.group={};
        data.value.game={};
    }
});

</script>

<template>
    <Head title="Tus juegos">
        <link rel="icon" type="image/png" :href="'/images/NextToPlay.webp'">
    </Head>
    <Navbar />
    <main class="flex flex-row w-full justify-center">
        <slot/>

        <Alert :key="Date.now()" :flashSuccess="flashSuccess" :flashError="flashError">
            {{ flashSuccess ?? flashError }}
        </Alert>

    </main>
</template>