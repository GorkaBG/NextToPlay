<script setup></script>

<template>
    <Transition
        enter-active-class="ease-out duration-600"
        enter-from-class="opacity-0"
        enter-to-class="ease-in opacity-100"
        leave-active-class="ease-in duration-400"
        leave-from-class="ease-in opacity-100"
        leave-to-class="opacity-0"
    >
        <slot/>
    </Transition>        
</template>