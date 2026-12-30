<script setup>
import LoginForm from "@/Shared/Forms/LoginForm.vue";
import Field from "@/Shared/Forms/Field.vue";
import Button from "@/Shared/Forms/Button.vue";
import { useForm } from '@inertiajs/vue3';
import LoginLayout from '@/Shared/Layouts/LoginLayout.vue';

defineOptions({
    layout: LoginLayout,
})

let form = useForm({
    email: '',
});

let enviar = () => {
    form.post( route('login.store') );
}
</script>
    
<template>
    <LoginForm>
        <!--form id="loginForm" @submit.prevent="enviar"-->
            <Field type="email" v-model="form.email" name="email" label="Tu email" />

            <p v-show="form.errors.email" class="text-red-500 text-sm italic mb-4">{{ form.errors.email }}</p>

            <div class="flex items-center justify-center">
                <Button @click="enviar" data-test="btn-entrar">¡Entrar!</Button>
            </div>
        <!--/form--> 
    </LoginForm>
</template>