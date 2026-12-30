<script setup></script>


<template>
    <div class="flex items-center mx-auto h-screen">
        <div class="flex flex-col items-center rounded p-10 bg-secondary text-center">
            <img :src="'/images/NextToPlay.webp'" alt="Next To Play, decide tu siguiente juego" width="150" class="center">
            <div class="mb-4 mt-4 text-primary-content">
                <slot/>
            </div>          
        </div>
    </div>
</template>