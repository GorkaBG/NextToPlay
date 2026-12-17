<script setup>
import {inject} from "vue";
import Button from '@/Shared/Forms/Button.vue';

let props = defineProps({
    type: String
})

let { modals, hideModals } = inject('modals');

</script>

<template>
    <div class="flex justify-between items-center pt-4">
        <a class="text-primary-content font-bold cursor-pointer" @click="hideModals">Cerrar</a>
        <Button @click="$emit('store')" :data-test="'btn-guardar'+((type.length > 0)?'-'+type:'')">Guardar</Button>
    </div>
</template>