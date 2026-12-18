<script setup>
import Icon from '@/Shared/Icons/Icon.vue';
defineProps({
    platforms: Object
})
</script>

<template>
    <div class="flex flex-col w-[9%] justify-center space-y-2 items-center">
        <span v-for="platform in platforms" :title="platform.name">
            <Icon v-if="platform.icon !== '' && platform.icon.includes('ico-')" :icon="platform.icon.substring(7)" :class="'text-secondary-content opacity-70 h-' + parseInt( platform.icon.substring(4,6) )" />

            <iconify-icon v-if="platform.icon !== '' &&  ! platform.icon.includes('ico-')" :icon="platform.icon" :with="(( platform.name.includes('PlayStation') )? '35':'22')" :height="(( platform.name.includes('PlayStation') )? '35':'22')"  class="text-secondary-content opacity-70"/>

            <iconify-icon v-if="platform.icon === ''" icon="mdi:controller-classic" class="text-secondary-content size-6 opacity-70"/>
        </span>
    </div>
</template>