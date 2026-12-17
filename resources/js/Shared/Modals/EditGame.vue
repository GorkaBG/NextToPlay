<script setup>
import { inject, ref, onMounted } from 'vue';
import { useForm } from '@inertiajs/vue3';
import Buttons from './Buttons.vue';
import ModalBase from './BaseModal.vue';
import Field from '@/Shared/Forms/Field.vue';

const { modals, data, hideModals } = inject('modals');

const gameForm = useForm({
    name: data.value.game.gameName,
    finished: Boolean(data.value.game.finished),
    platforms: Object.values(data.value.game.platforms).map(item => item.id),
});

const gamePlatforms = {
    availablePlatforms: ref({}),
    async showGamePlatforms(game_id) {
        const response = await fetch( route('games.game_platform')+'?q='+game_id);
        return response.json();
    },
    async init(id){
        this.availablePlatforms.value = await this.showGamePlatforms(id)
    }
}
gamePlatforms.init(data.value.game.itemId)

const storeGame = () => {
    gameForm.patch( route('games.update', data.value.game.itemId), {
        preserveScroll: true,
        onSuccess: () => hideModals(),
    } );

}
</script>

<template>
    <ModalBase :show="modals.EditGame.value" title="Modifica los datos del juego">
        <div                      
        
        class="flex flex-col w-full space-y-2 text-secondary-content">
        

            <!-- gamebar -->
            <div 
            class="gamecard mb-2 rounded-box border border-secondary mb-5" 
            :style="`background-image: url('/storage/${data.game.cover}'); background-position: center; background-size: cover;`">
                <div class="flex shadow-md h-[120px] py-2 px-1 bg-gradient w-full" style="background: 
                linear-gradient(
                    to right,
                    color-mix(in srgb, var(--color-secondary) 97%, transparent) 10%,
                    color-mix(in srgb, var(--color-primary) 97%, transparent) 40%,
                    color-mix(in srgb, var(--color-primary) 92%, transparent) 60%,
                    color-mix(in srgb, var(--color-primary) 92%, transparent) 80%,
                    color-mix(in srgb, var(--color-primary) 97%, transparent) 95%,
                    var(--color-secondary) 100%
                );
                    
                ">
                    <div class="flex w-[6%] space-x-0 content-center "></div>

                    <div class="flex w-[19%] items-center roundex-lg overflow-hidden">            
                        <img 
                            v-show="data.game.cover.length > 0" 
                            :src="`/storage/${data.game.cover}`" 
                            :alt="data.game.gameName" 
                            class="w-full max-w-100 rounded-box">            
                    </div>
                    <div class="flex flex-col w-[70%] justify-between text-left py-3 px-3">
                        <div 
                            v-text="data.game.gameName"
                            class="title text-primary-content text-lg font-bold text-base"></div>
                        <div                            
                            class="text-xs uppercase font-semibold opacity-60 text-secondary-content">
                            <span v-for="(developer, i) in data.game.developers" >
                                {{  ((i>0)?' | ':'') + developer.name }}
                            </span>
                        </div>
                    </div>

                </div>
            </div>

            <!-- custom title -->
            <Field v-model="gameForm.name" name="name" required label="Nombre del juego" maxlength="255" class="w-full" data-test="editar-nombre-juego" />
            <p v-show="gameForm.errors.name" class="text-red-500 text-sm italic mb-4">{{ gameForm.errors.name }}</p>

            <!-- finished status -->
            <div class="flex items-center gap-3 mt-3">
                <span class="text-lg font-semibold text-primary-content">¿Finalizado?</span>
                <label class="swap swap-rotate bg-secondary " data-test="editar-finalizado">
                    
                    <input type="checkbox" name="finished" v-model="gameForm.finished" />
                    <iconify-icon icon="mdi:checkbox-marked-outline" width="30" height="30" class="p-0 swap-on fill-current"/>
                    <iconify-icon icon="mdi:checkbox-blank-outline" width="30" height="30" class="p-0 swap-off fill-current "/>
                </label>
            </div>

            <!-- Game is available on platforms... -->
            <p class="mt-3 text-primary-content">
                    Selecciona la(s) plataforma(s) o tienda(s) donde lo tienes para jugar
            </p>
            <div 
                class="grid grid-cols-2 mt-2 gap-2">
                
                <!--div v-for="pl in showGamePlatforms(data.game.itemId)" :key="pl.id">
                    <span>{{pl.name}}</span>
                    <input type="checkbox" name="platforms[]" :id="pl.name" :value="pl.id" :checked="data.game.platforms.includes(pl.id)"/>
                    <label :for="pl.name">
                        <span v-text="pl.name"/>
                    </label>
                </div-->
            </div>

            <div class="grid grid-cols-2 mt-4 gap-2">                
                <div v-for="pl in gamePlatforms.availablePlatforms.value" :key="pl.id" :data-test="'plataforma-' + pl.name.replaceAll(' ', '-')">
                    <input type="checkbox" v-model="gameForm.platforms" :id="pl.name" :value="pl.id" :checked="data.game.platforms.includes(pl.id)" class="mr-2"/>
                    <label :for="pl.name"><span v-text="pl.name"></span></label>
                </div>
            </div>
        </div>

        <Buttons type="juego-editado" @store="storeGame()" />
    </ModalBase>
</template>