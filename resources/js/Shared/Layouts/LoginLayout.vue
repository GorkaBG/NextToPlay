<script setup>
import { Head } from '@inertiajs/vue3';
</script>

<template>
    <Head title="Login ">
        <link rel="icon" type="image/png" :href="'/images/NextToPlay.webp'">
    </Head>
    <main class="flex flex-row w-full justify-center">
        <slot/>
    </main>
</template>
