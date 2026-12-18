<script setup></script>

<template>
    <div 
        @mousedown="$event.currentTarget.closest('li').setAttribute('draggable', 'true')"
        @mouseup.window="$event.currentTarget.closest('li').setAttribute('draggable', 'false')"
        class="flex items-center w-[6%] space-x-0 content-center cursor-move dragpoint"
    >        
        <iconify-icon icon="mdi:drag-vertical" with="25" height="25" class="text-secondary-content"/>
    </div>
</template>