<script setup>
import { ref, onMounted } from 'vue';
const props = defineProps({
    flashSuccess: String,
    flashError: String,
});

const alertActive = ref(false);

onMounted(() => {
    if (props.flashSuccess || props.flashError) {
        alertActive.value = true;
        setTimeout(() => alertActive.value = false, 5000);
    }
});
</script>

<template>
    <Transition
        enter-active-class="transition ease-out duration-800"
        enter-from-class="opacity-0 translate-x-full"
        enter-to-class="opacity-100 translate-x-0"
        leave-active-class="transition ease-in duration-800"
        leave-from-class="opacity-100 translate-x-0"
        leave-to-class="opacity-0 translate-x-full"
        @after-enter="ocultar"
    >
        <div
            v-if="alertActive"
            role="alert"
            :class="'alert alert-' + ((flashSuccess)? 'success':'error') + ' fixed bottom-20 right-5'"
        >

            <svg v-if="flashSuccess" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                
            </svg>

            <svg v-if="flashError" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>

            <span>
                <slot />
            </span> 
        </div>
    </Transition>
</template>