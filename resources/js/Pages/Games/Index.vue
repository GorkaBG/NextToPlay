<script setup>
import { inject, ref, provide } from 'vue';
import Dialog from '@/Shared/Dialog.vue';
import NewEditGroup from '@/Shared/Modals/NewEditGroup.vue';
import NewGame from '@/Shared/Modals/NewGame.vue';
import EditGame from '@/Shared/Modals/EditGame.vue';
import TransitionEffect from '@/Shared/Modals/TransitionEffect.vue';
import Group from '@/Shared/List/Group.vue';

let props = defineProps({
    groups: Object,
    userGames: Object
})

let { modals, openModal } = inject('modals');

const igdb_ids = ref([]);

for (const grupo of Object.values(props.userGames)) {
    grupo.forEach(function(e){
        igdb_ids.value.push( e['game']['igdb_id'] );
    })
}

const dragged = ref(null);
const placeholder = ref(null)

provide('kanban', {
    dragged: dragged,
    placeholder: placeholder
});
</script>

<template>
    
    <div v-if="Object.keys(groups).length === 0" class="flex flex-col p-2 mt-15 w-full  max-w-xl text-center justify-center text-primary-content ">
        <p>¡Para comenzar crea tu primer grupo de juegos! De esta forma podrás agruparlos según te convenga.</p>  
        <a @click="openModal('NewEditGroup')"
            class="btn mt-5"
            data-test="crear-grupo-cuerpo">
            Crear grupo
        </a>
    </div>

    <div v-if="Object.keys(groups).length > 0"" x-data="{gamelist: [], dragged: null, placeholder: null}" class="flex flex-row w-full">
        <div class="grid w-[1500px]  m-auto mt-15 px-4 gap-5 xl:grid-cols-3 lg:grid-cols-2 grid-cols-1  ">
            <Group v-for="group in groups" :group="group" :userGames="userGames[group.id]"/>

            <TransitionEffect>
                <Dialog v-if="modals.DeleteGroup.value" text="El grupo se eliminará de forma definitiva junto a su contenido. ¿Desea continuar?" />
            </TransitionEffect>
        </div>
    </div>
    <!--TransitionEffect-->
        <NewEditGroup v-if="modals.NewEditGroup.value"/>
    <!--/TransitionEffect-->
    <TransitionEffect>
        <NewGame v-if="modals.NewGame.value" :gamelist="igdb_ids"/>
    </TransitionEffect>
    <TransitionEffect>
        <EditGame v-if="modals.EditGame.value"/>
    </TransitionEffect>


    


    <!--div v-if="groups->count() > 0" x-data="{gamelist: [], dragged: null, placeholder: null}" class="flex flex-row w-full">
        <!-- grupos de juegos del usuario -->
        <!--div class="grid w-[1500px]  m-auto mt-15 px-4 gap-5 xl:grid-cols-3 lg:grid-cols-2 grid-cols-1  ">
            @foreach($groups as $group)
                <x-list.group :group="$group" :userGames="$userGames" />                
            @endforeach
        </div-->

        <!-- Dialog de eliminación de juego -->
        <!--x-dialog name="confirm-dialog">
            <p class="py-4">
                El grupo se eliminará de forma definitiva junto a su contenido.
                ¿Desea continuar?
            </p>

            <div class="flex justify-between modal-action">
                <form method="dialog">
                    @csrf
                    <button class="btn">Cancelar</button>
                </form>
                <form 
                    :action="`/groups/${itemId}`"
                    method="POST">
                    @csrf
                    @method('DELETE')                
                    <button type="submit" ref="`/groups/${itemId}/delete`" class="btn border-0 bg-error text-error-content" data-test="Eliminar">Sí, elimínalo</button>
                </form>
            </div>
        </x-dialog>
        <x-modals.newGame />
        <x-modals.editGame /-->
    <!--/div>
    <!--x-modals.newEditGroup /-->
    <!--
    @if( session('error') || session('success') || $errors->any() )
        <!-- mensaje de error o success-->
    <!--     <x-alert type="{{ ((session('success'))?'success':'warning') }}" >
            {{ session('error') ?? session('success') ?? $errors->first() }}
        </x-alert>
    @endif  
    -->
</template>
