<template>
  <v-container fluid class="fill-height login-container">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12 rounded-xl login-card pa-6">
          <div class="text-center mb-6">
            <v-icon size="64" color="primary" class="mb-4">mdi-paw</v-icon>
            <h1 class="text-h4 font-weight-bold primary--text">VetSys</h1>
            <p class="text-subtitle-1 text-medium-emphasis">Gestión Integral Veterinaria</p>
          </div>

          <v-alert v-if="errorMsg" type="error" variant="tonal" class="mb-4 rounded-lg">
            {{ errorMsg }}
          </v-alert>

          <v-form @submit.prevent="handleLogin" ref="form">
            <v-text-field
              v-model="credentials.email"
              label="Correo Electrónico"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
              color="primary"
              :rules="[v => !!v || 'El correo es requerido', v => /.+@.+\..+/.test(v) || 'El correo debe ser válido']"
              required
              class="mb-2"
              rounded="lg"
            ></v-text-field>

            <v-text-field
              v-model="credentials.password"
              label="Contraseña"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
              :type="showPassword ? 'text' : 'password'"
              variant="outlined"
              color="primary"
              :rules="[v => !!v || 'La contraseña es requerida']"
              required
              class="mb-6"
              rounded="lg"
            ></v-text-field>

            <v-btn
              type="submit"
              block
              color="primary"
              size="x-large"
              class="rounded-lg text-none font-weight-bold shadow-btn"
              :loading="isLoading"
              elevation="4"
            >
              Iniciar Sesión
            </v-btn>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import AuthService from '../services/AuthService';

const router = useRouter();
const form = ref(null);
const isLoading = ref(false);
const errorMsg = ref('');
const showPassword = ref(false);

const credentials = reactive({
  email: '',
  password: ''
});

const handleLogin = async () => {
  const { valid } = await form.value.validate();
  if (!valid) return;

  isLoading.value = true;
  errorMsg.value = '';

  try {
    await AuthService.login(credentials);
    router.push({ name: 'Dashboard' });
  } catch (error) {
    errorMsg.value = error.response?.data?.message || 'Error de conexión o credenciales inválidas.';
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.login-container {
  background: linear-gradient(135deg, #f0f4f8 0%, #d9e2ec 100%);
}

.login-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.shadow-btn {
  box-shadow: 0 8px 20px rgba(25, 118, 210, 0.3) !important;
  transition: transform 0.2s, box-shadow 0.2s;
}

.shadow-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(25, 118, 210, 0.4) !important;
}
</style>
