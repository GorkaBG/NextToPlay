<script setup>
import LoginForm from "@/Shared/Forms/LoginForm.vue";
import Field from "@/Shared/Forms/Field.vue";
import Button from "@/Shared/Forms/Button.vue";
import { useForm } from '@inertiajs/vue3';
import LoginLayout from '@/Shared/Layouts/LoginLayout.vue';

defineOptions({
    layout: LoginLayout,
})

let props = defineProps({
    emailAttempt: String
})

let form = useForm({
    email: props.emailAttempt,
    code: '',
});

let enviar = () => {
    form.post( route('codeaccess.store'));
};


</script>
    
<template>
    <LoginForm>
        <!--form id="loginForm" @submit.prevent="enviar"  class="mb-4 mt-4 text-primary-content"-->
            <div class="flex flex-col items-center justify-center mb-4 mt-4 space-y-4   font-semibold">
                <p>Introduce el código que se ha enviado al email que has indicado</p>
                <label class="otp otp-xl otp-success">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <input type="text" v-model="form.code" autocomplete="one-time-code" inputmode="numeric" name="code" maxlength="4" pattern="[0-9]{4}" required />
                </label>
            </div>
            
            <p v-show="form.errors.email || form.errors.code" class="text-red-500 text-sm italic mb-4">{{ form.errors.email ?? form.errors.code }}</p>
            
            <div class="flex items-center justify-center">
                <Button data-test="btn-aceptar" @click="enviar">Aceptar</Button>
            </div>

            <div class="mt-5">
                <Link :href="route('login')" class="text-xs">← Volver</Link>
            </div>
        <!--/form--> 
    </LoginForm>
</template>