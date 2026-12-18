<script setup>
    defineProps({
        finished: Boolean,
        name: String,
        cover: String
    })
</script>

<template>
    <div :class="{
        'flex w-[17%] items-center roundex-lg overflow-hidden': true,
        'grayscale': finished
    }">
        <img v-if="cover" :src="'/storage/' + cover" :alt="name" draggable="false" class="w-full max-w-100 rounded-box">                
    </div>
</template>