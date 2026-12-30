<script setup>
import Field from '@/Shared/Forms/Field.vue'
import { useIconSearch } from '@/Shared/Composables/useIconSearch';

const { init, selectIcon, getIcon, iconSearch, selectedIcon, iconPreview, iconsOpen, results } = useIconSearch();

const icon = defineModel();

icon.value = selectedIcon;

init(icon.value);

let searchFocus = () => {
    iconsOpen.value = true;
}
</script>

<template>
    <label for="icon" class="block text-lg font-semibold">
        Selecciona el juego
    </label>
    <div        
        
        class="flex dropdown max-w-xs -mt-4" 
    >      
      
        <input type="hidden" name="icon" v-model="icon" data-test="icono-grupo">   

        <Field 
            v-model="iconSearch"
            @click="searchFocus"
            name="searchIcon"
            placeholder="Escribe para buscar..." 
            data-test="icono-grupo-search"
        />

        <div class="flex items-center ml-2 pr-3 pointer-events-none text-secondary-content" >
            <span class="w-7 h-7 " 
                v-html="iconPreview" 
            ></span>
        </div>
            
        <ul id="icon-list" class="dropdown-content menu p-2 shadow bg-secondary tex-secondary-content rounded-box w-full max-h-55 overflow-y-auto z-50 mt-17 border border-secondary-content" v-show="iconsOpen && results.length > 0">            
            <li v-for="icon in results" :key="icon">
                <button 
                    type="button" 
                    @click="selectIcon(icon)"
                    class="flex flex-cols-3 items-center gap-3 active:bg-primary py-2 px-3  rounded-lg"
                >
                    
                    <!--div 
                        class="w-6 h-6 text-secondary-content hover:text-primary-content"
                        v-html="getIcon(icon) || '<span class=\'loading loading-spinner loading-xs\'></span>'"
                    >
                    </div-->
                    <div 
                        class="w-6 h-6 text-secondary-content hover:text-primary-content">
                        <iconify-icon :icon="icon" width="20" height="20"/>
                    </div>
                    <!--div><span class='loading loading-spinner loading-xs'></span></div-->
                    
                </button>
            </li>
        </ul>
        

    </div>
</template>