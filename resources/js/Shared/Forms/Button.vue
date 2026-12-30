<script setup>
defineProps({
    type: {
        type: String,
        default: 'button'
    },
})
</script>

<template>
    <button :type="type" @click="$emit('click')" class="rounded py-2 px-4 bg-blue-500 font-bold  text-white hover:bg-blue-700 focus:outline-none focus:shadow-outline">
        <slot/>
    </button>
</template>