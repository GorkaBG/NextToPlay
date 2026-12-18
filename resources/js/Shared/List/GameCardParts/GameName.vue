<script setup>
defineProps({
    name: String,
    developers: Object
})
</script>

<template>
    <div class="flex flex-col w-[47%] justify-between text-left py-3 px-3">
        <div class="title text-primary-content font-bold text-base/5 line-clamp-3">
            {{ name }}
        </div>
        <div class="text-xs uppercase font-semibold opacity-60 text-secondary-content">
            <span v-for="(developer, i) in developers" >
                {{  ((i>0)?' | ':'') + developer.name }}
            </span>
        </div>
    </div>
</template>