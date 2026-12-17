<script setup>
    import { computed,defineAsyncComponent } from 'vue';

    let props = defineProps({
        'icon': String,
        
    });

    const Icon = computed(()=> {
        return defineAsyncComponent(() => import(/* @vite-ignore */`./${props.icon}.vue`));
    });
    

</script>

<template>
    <component :is="Icon" />
</template>
