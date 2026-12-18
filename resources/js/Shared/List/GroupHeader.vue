<script setup>
import { usePage, useForm } from '@inertiajs/vue3';
import { computed } from 'vue';
import {inject} from "vue";

const page = usePage()
const theme = computed(() => page.props.config.theme);

let props = defineProps({
    'group_id': Number,
    'groupname': String,
    'color': {
        type: String,
        default: '#152f59'
    },
    'icon':String,
});

let { modals, data, openModal, hideModals } = inject('modals');

let params = {
    id: props.group_id,
    name: props.groupname,
    color: props.color,
    icon: props.icon,
};

let deleteForm = useForm({});

let deleteGroup = (id) => {
    alert('eliminar grupo '+id)
}
</script>

<template>
    <div :id="`group-header-${group_id}`" class="flex text-center p-3 text-primary-content font-bold rounded-t-xl -mt-2 -mx-2 mb-4" :style="`background-color: ${color}`">
        <div class="flex w-[85%] items-center gap-3">
            <iconify-icon v-if="icon != ''" :icon="icon"  width="28" height="28"  :class="`text-[${color}] `+ ((theme ==='dark')?'brightness-200':'brightness-100')"/>
            <!--
            @if( ! empty($icon) ) 
            <x-icon name="{{ $icon }}" class="size-8 text-[{{ $color }}] {{ ((auth()->user()->theme ==='dark')?'brightness-150':'brightness-200') }}" />
            @endif
            -->
            <h2 :class="{
                'text-lg':true,
                'text-gray-200': theme ==='sun'
                }"
            >
                <slot/>
            </h2>
        </div>

        <div class="w-[15%] flex items-center justify-between dropdown dropdown-end">
            <a
            @click.prevent="openModal('NewGame', 'newGame', group_id)"
            class="flex cursor-pointer items-center"
            :data-test="`crear-juego-header-${group_id}`"
            >
                <iconify-icon icon="mdi:plus-circle-outline"  width="22" height="22" :class="{
                    'opacity-80': true,
                    'text-secondary-content': theme === 'dark',
                    'text-gray-100': theme === 'sun'
                }" />
            </a>
            <div tabindex="0" role="button" class="avatar cursor-pointer">                
                <iconify-icon icon="mdi:dots-vertical" width="20" height="20" :class="{
                    'text-secondary-content': theme === 'dark',
                    'text-gray-100': theme === 'sun'
                }" data-test="`menu-grupo-${group_id}`"/>             
            </div>
            <ul
                tabindex="-1"
                class="menu menu-xs dropdown-content bg-primary rounded-box z-1 w-42 shadow space-y-2 text-primary-content justify-center"
            >                                
                <li class="flex inline-flex hover:text-secondary-content items-left">
                    <button 
                        @click.prevent="openModal('NewEditGroup', 'group', params)" 
                        class="text-sm"
                        data-test="editar-grupo-{{ $group_id }}"
                    >
                        <iconify-icon icon="mdi:pencil-outline" width="20" height="20" />
                        Editar grupo
                    </button>
                </li>
                <li class="flex hover:text-secondary-content"> 
                    <button 
                        @click.prevent="openModal('DeleteGroup', 'dialog', group_id)"
                        class="text-sm"
                        :data-test="`eliminar-grupo-${group_id}`"
                    >
                        <iconify-icon icon="mdi:trash-can-outline" class="size-4"/> Eliminar grupo
                    </button>
                </li>
            </ul>
        </div>

    </div>
</template>