<script setup>
import { useTemplateRef, onMounted, inject } from 'vue'
import { useForm } from '@inertiajs/vue3';

defineProps({
    text: String,
    itemId: Number,
})

const dialog = useTemplateRef('dialog') 

onMounted(() => {
    dialog.value.showModal();
})

let { modals, data, hideModals } = inject('modals');

let deleteForm = useForm({});

let deleteGroup = (id) => {
    deleteForm.delete( route('groups.delete', id), {
        preserveScroll: true,
    });
    hideModals();
}
</script>

<template>    
    <Transition
        enter-active-class="ease-out duration-1500"
        enter-from-class="opacity-0 -translate-y-4 -translate-x-4"
        enter-to-class="ease-in opacity-100"
        leave-active-class="ease-in duration-1200"
        leave-from-class="ease-in opacity-100"
        leave-to-class="opacity-0 -translate-y-4 -translate-x-4"
    >
        <dialog ref="dialog"
            class="modal bg-alert/70 backdrop-blur-[2px]"
        >
            <div class="modal-box bg-primary text-primary-content text-center">
                <h3 class="text-lg font-bold">¡Atención!</h3>

                <p class="py-4">
                    {{ text }}
                </p>

                <div class="flex justify-between modal-action">
                    <button class="btn" @click.prevent="hideModals">Cancelar</button>
                   
                    <button @click.prevent="deleteGroup(data.group.id)" class="btn border-0 bg-error text-error-content" data-test="Eliminar">Sí, elimínalo</button>
                    
                </div>
            </div>
        </dialog>
    </Transition>
</template>

