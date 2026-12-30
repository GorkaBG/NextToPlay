<script setup>
import { useTemplateRef, onMounted} from 'vue';

let props = defineProps({
    type: String,
    label: String,
    name: String,
    value: String,
    placeholder: String,
    autofocus: {
        type: Boolean,
        default: false
    },
    'dataTest': String
});

const model = defineModel();
const input = useTemplateRef('input');

onMounted( ()=> {
    if(props.autofocus){
        input.value.focus();
    }
});
</script>

<template>
    <div class="mb-4 mt-4 text-primary-content">
        <label v-if="type != 'hidden'" :for="name" class="block mb-2 text-lg font-semibold">
            {{ label }}
        </label>
        <input v-model="model" ref="input" :type="type" :name="name" :id="name" :placeholder="placeholder ?? label" :autofocus="autofocus" :data-test="dataTest" class="appearance-none min-h-13 border border-primary rounded py-3 px-5 text-xl leading-tight bg-primary shadow focus:bg-primary/50  focus:outline-none focus:shadow-outline">
    </div>
</template>