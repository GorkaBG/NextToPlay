<script setup>
defineProps({
    hltb: Array
})

function durationWithHalfs(duration){
    let hours = Math.floor(duration);

    let decimal = duration - hours;
        return String(hours) + ((decimal >= 0.25 && decimal <= 0.75 && hours<100)? '½':'');
}
</script>

<template>
    <div class="flex flex-col w-[17%] h-full px-2 py-6 text-secondary-content text-xs">                
        <div v-if="hltb !== null &&  hltb.length > 0 && hltb[0] != 0" class="flex flex-col items-center h-full">
            <div class="flex flex-1 items-center">
                <iconify-icon icon="heroicons:clock" class="size-4 mr-1"/> {{ durationWithHalfs(hltb[0]) }} h
            </div>
            <div class="flex flex-1 items-center">
                <iconify-icon icon="heroicons:sparkles" class="size-4 mr-1"/> {{ durationWithHalfs(hltb[1]) }} h
            </div>
            <div class="flex flex-1 items-center">
                <iconify-icon icon="heroicons:trophy" class="size-4 mr-1"/> {{ durationWithHalfs(hltb[2]) }} h
            </div>
        </div>
    </div>
</template>