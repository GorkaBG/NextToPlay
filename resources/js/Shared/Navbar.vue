<script setup>
import { useForm, usePage } from '@inertiajs/vue3';
import { computed,inject } from 'vue';

const page = usePage()

const showFinished = computed(() => Boolean(page.props.config.show_finished));
let finishedForm = useForm({});

const theme = computed(() => page.props.config.theme);
let themeForm = useForm({});

let logoutForm = useForm({});

let toggleFinished = () => { 
    finishedForm.post( route('games.show.finished'), {
        onSuccess: () => { console.log("Muestra finalizados: " + page.props.config.show_finished)},
        preserveScroll: true,
    } );
};
let toggleTheme = () => {
    themeForm.post( route('toggle.theme'), {
        onSuccess: () => { console.log("Theme: " + page.props.config.theme)},
        preserveScroll: true,
    } )
};
let logout = () => {
    logoutForm.delete( route('logout') );
};

let { modals, data, openModal, hideModals } = inject('modals');
</script>

<template>
    <div class="navbar flex flex-col justify-between content-center pl-6 pr-6 bg-primary shadow-sm md:flex-row sm:pl-10 sm:pr-10">
        <div class="flex content-center py-2 md:py-0" >
            <Link :href="route('games.list')" class="inline-flex items-center gap-2 text-xl font-semibold text-primary-content">
                <img :src="'/images/NextToPlay.webp'" alt="NextToPlay" class="h-15 md:h-10"> NextToPlay
            </Link>
        </div>
        <div class="flex flex-col w-full justify-between mt-5 gap-5 md:gap-10 md:w-auto md:mt-0 sm:flex-row">
            <div class="flex w-full justify-center sm:w-auto">
            <button
                @click.prevent="openModal('NewEditGroup')"
                class="btn"
                data-test="crear-grupo"
            >
                Crear grupo
            </button>
        </div>

            <div :class="{
                'content-center text-sm text-primary-content':true,
                'opacity-50': ! page.props.config.show_finished
            }">                
                <input 
                    type="checkbox" 
                    name="finished"
                    class="toggle text-primary-content mr-1 " 
                    autocomplete="off" 
                    :checked="showFinished"
                    data-test="btn-toggle-finished"
                    @change="toggleFinished()"
                    />
                Mostrar completados                
            </div>
            <div class="inline-flex items-center space-x-2 text-primary-content">
                <iconify-icon icon="heroicons:sun-16-solid" width="20" height="20"></iconify-icon>
                <input 
                    type="checkbox" 
                    name="theme"
                    :checked="page.props.config.theme === 'dark'"                        
                    class="toggle text-primary-content" autocomplete="off"
                    @change="toggleTheme()"
                    data-test="btn-toggle-theme"
                    />
                <iconify-icon icon="heroicons:moon-solid" width="20" height="20"></iconify-icon>
            </div>
            
            <div class="dropdown dropdown-end">
                <div tabindex="0" role="button" class="avatar cursor-pointer">
                    <div class="flex items-center w-10 rounded-full text-primary-content content-center">
                        <iconify-icon icon="mdi:account-circle" width="26" height="26"></iconify-icon>
                    </div>
                </div>
                <ul
                tabindex="-1"
                class="menu menu-xs dropdown-content bg-secondary rounded-box z-1 mt-3 w-52 p-2 shadow ">
                    <!--li>
                        <a href="/profile" class="text-sm text-primary-content">
                            <x-icon name="mdi-account" class="size-4"/> Tu usuario
                        </a>
                    </li-->
                    <li>
                            <Link class="flex text-sm cursor-pointer text-primary-content items-center gap-2" @click.prevent="logout()">
                                <iconify-icon icon="mdi:power" width="20" height="20"></iconify-icon> Cerrar sesión
                            </Link>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>