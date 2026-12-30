<script setup>
import KanbanCard from '@/Shared/List/GameCardParts/KanbanCard.vue';
import DragIcon from '@/Shared/List/GameCardParts/DragIcon.vue';
import CardImage from '@/Shared/List/GameCardParts/CardImage.vue';
import GameName from '@/Shared/List/GameCardParts/GameName.vue';
import GameDuration from '@/Shared/List/GameCardParts/GameDuration.vue';
import GamePlatforms from '@/Shared/List/GameCardParts/GamePlatforms.vue';
import CardMenu from '@/Shared/List/GameCardParts/CardMenu.vue';

let props = defineProps({
    'id': Number,
    'game_id': Number,
    'igdb_id': Number,
    'cover': String,
    'name': String,
    'developers': Array,
    'platforms': Array,
    'rating': Number,
    'rating_count': Number,
    'finished': Number,
    'first_release_date': String,
    'hltb': Array,
});
</script>

<template>
    <KanbanCard :finished="Boolean(finished)" :cover="cover" :id="id">
        <div class="flex rounded-xl border border-secondary shadow-md h-[120px] py-2 px-1 bg-gradient w-full" style="background: 
            linear-gradient(
                to right,
                color-mix(in srgb, var(--color-secondary) 97%, transparent) 10%,
                color-mix(in srgb, var(--color-secondary) 97%, transparent) 40%,
                color-mix(in srgb, var(--color-secondary) 92%, transparent) 60%,
                color-mix(in srgb, var(--color-secondary) 92%, transparent) 80%,
                color-mix(in srgb, var(--color-secondary) 97%, transparent) 95%,
                var(--color-secondary) 100%
            );"
        >            
            <DragIcon />

            <CardImage :finished="Boolean(finished)" :cover="cover" :name="name" />
            
            <GameName :name="name" :developers="developers" />
            
            <GameDuration :hltb="hltb" />

            <GamePlatforms :platforms="platforms" />
            
            <CardMenu :id="id" :gameId="game_id" :name="name" :cover="cover" :finished="Boolean(finished)" :developers="developers" :platforms="platforms" />
        </div>
    </KanbanCard>
</template>