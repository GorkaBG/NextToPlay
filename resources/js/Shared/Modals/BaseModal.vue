<script setup>
import {inject} from "vue";

let props = defineProps({
    title: String,
    name: String,
    show: Boolean,
    title: String,
    itemId: Number,
    groupname: String,
    color: String,
    icon: String,
    game: String,
})

let { modals, hideModals } = inject('modals');

</script>

<template>
    <div 
        class="flex fixed inset-0 z-50  items-center justify-center bg-base-100/70 backdrop-blur-[2px]" 
    >
        <div class="flex flex-col p-2 w-96 sm:w-2xl bg-secondary rounded-lg">
            <iconify-icon icon="mdi:close" width="28" height="28" class="ml-auto cursor-pointer text-primary-content" @click="hideModals"></iconify-icon> 
            <div class="w-full pt-4 p-6">
                <h3 class="font-bold text-lg uppercase mb-5 text-primary-content" v-text="title"></h3> 
                <slot/>
            </div>        
        </div>
    </div> 
</template>