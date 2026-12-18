<script setup>
import {inject} from "vue";
import { useForm } from '@inertiajs/vue3';
import ModalBase from './BaseModal.vue';
import Field from '@/Shared/Forms/Field.vue'
import IconSelector from '@/Shared/Forms/IconSelector.vue'
import Buttons from './Buttons.vue'

let { modals, data, openModal, hideModals } = inject('modals');

let groupForm = useForm({
    id: data.value.group.id ?? '',
    name:  data.value.group.name ?? '',
    color: data.value.group.color ?? '',
    icon: data.value.group.icon ?? '',
});

let storeGroup = () => {
    if(!groupForm.id || groupForm.id== 'undefined'){
        groupForm.post( route('groups.store') , {
            onSuccess: () => hideModals()
        } );
    }else{
        groupForm.patch( route('groups.update', groupForm.id), {
            preserveScroll:true,
            onSuccess: () => hideModals(),
        } );
    }
}
</script>

<template>
    <!--form 
        x-data="{ action: '{{ route('groups.store') }}', editing: false }"
        :action="action"
        method="POST"  
        @open-modal.window="
            if ($event.detail.name === name){                            
                if($event.detail.id) {
                    action = '{{ route('groups.update', ['gameGroup' => '__ID__']) }}'.replace('__ID__', $event.detail.id);                   
                    editing = true;
                }   
                $nextTick(() => {
                    $el.querySelector('#name').focus();
                });
            }
        "
        @close-modal.window="$el.reset();action = `{{ route('groups.store') }}`"
        class="flex flex-col w-full space-y-2 text-secondary-content">
        @csrf
        <template x-if="editing">
            <input type="hidden" name="_method" value="PATCH">
        </template>

        <x-forms.field name="name" required label="Nombre del grupo" maxlength="30" x-model="groupname" data-test="nombre-grupo" class="w-full" />

        <x-forms.field name="color" required type="color" x-model="color" label="Selecciona un color" data-test="color-grupo" class="max-w-2xl" />
    
        <x-forms.icon-selector name="icon" x-model="icon" data_test="icono-grupo" label="Selecciona un icono" />

        <x-modals.buttons type="grupo" />

    </form-->
    <ModalBase :show="modals.NewEditGroup.value" title="Crea un nuevo grupo para tus juegos">        
        <Field v-model="groupForm.name" name="name" required label="Nombre del grupo" maxlength="30" data-test="nombre-grupo" class="w-full" />
        <p v-show="groupForm.errors.name" class="text-red-500 text-sm italic mb-4">{{ groupForm.errors.name }}</p>

        <Field v-model="groupForm.color" name="color" required type="color" label="Selecciona un color" data-test="color-grupo" class="max-w-2xl" />
        <p v-show="groupForm.errors.color" class="text-red-500 text-sm italic mb-4">{{ groupForm.errors.color }}</p>

        <div class="mb-4 mt-4 text-primary-content max-w-2xl">
            <IconSelector v-model="groupForm.icon"/>
        </div>

        <Buttons type="grupo" @store="storeGroup()"/>
    </ModalBase>
</template>