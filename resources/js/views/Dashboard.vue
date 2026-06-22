<template>
  <v-layout class="rounded rounded-md">
    <v-navigation-drawer expand-on-hover rail class="bg-primary">
      <v-list>
        <v-list-item
          prepend-avatar="https://randomuser.me/api/portraits/men/85.jpg"
          :title="user?.name || 'Administrador'"
          :subtitle="user?.email || 'admin@vetsys.com'"
        ></v-list-item>
      </v-list>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-view-dashboard" title="Dashboard" value="dashboard"></v-list-item>
        <v-list-item prepend-icon="mdi-account-group" title="Clientes" value="clients"></v-list-item>
        <v-list-item prepend-icon="mdi-dog" title="Mascotas" value="pets"></v-list-item>
        <v-list-item prepend-icon="mdi-clipboard-text-clock" title="Historial Clínico" value="history"></v-list-item>
      </v-list>
      
      <template v-slot:append>
        <div class="pa-2">
          <v-btn block color="error" variant="text" prepend-icon="mdi-logout" @click="handleLogout" class="justify-start">
            Salir
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <v-app-bar title="VetSys - Dashboard" elevation="1" class="bg-white text-primary">
        <template v-slot:append>
            <v-btn icon="mdi-bell-outline"></v-btn>
        </template>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4" style="min-height: 100vh;">
        <v-container>
            <h2 class="text-h4 font-weight-light mb-6">Resumen General</h2>
            <v-row>
                <v-col cols="12" md="4">
                    <v-card class="rounded-xl elevation-2 text-center pa-4">
                        <v-icon size="48" color="info" class="mb-2">mdi-account-multiple</v-icon>
                        <h3 class="text-h5 font-weight-bold">120</h3>
                        <p class="text-medium-emphasis">Clientes Registrados</p>
                    </v-card>
                </v-col>
                <v-col cols="12" md="4">
                    <v-card class="rounded-xl elevation-2 text-center pa-4">
                        <v-icon size="48" color="success" class="mb-2">mdi-paw</v-icon>
                        <h3 class="text-h5 font-weight-bold">154</h3>
                        <p class="text-medium-emphasis">Mascotas</p>
                    </v-card>
                </v-col>
                <v-col cols="12" md="4">
                    <v-card class="rounded-xl elevation-2 text-center pa-4">
                        <v-icon size="48" color="warning" class="mb-2">mdi-calendar-check</v-icon>
                        <h3 class="text-h5 font-weight-bold">25</h3>
                        <p class="text-medium-emphasis">Consultas Hoy</p>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </v-main>
  </v-layout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import AuthService from '../services/AuthService';

const router = useRouter();
const user = ref(null);

onMounted(() => {
    user.value = AuthService.getUser();
});

const handleLogout = async () => {
    await AuthService.logout();
    router.push({ name: 'Login' });
};
</script>
