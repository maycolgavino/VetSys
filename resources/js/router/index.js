import { createRouter, createWebHistory } from 'vue-router';
import AuthService from '../services/AuthService';
import RoleConfig  from '../services/RoleConfig';

const routes = [
  // ─── Guest routes ────────────────────────────────────────────────────
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { guestOnly: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue'),
    meta: { guestOnly: true }
  },

  // ─── Authenticated & role-aware shell ─────────────────────────────────
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true },
    children: [
      // Default redirect based on role (handled in Dashboard)
      {
        path: '',
        name: 'DashboardHome',
        component: () => import('../views/panels/Overview.vue'),
      },

      // ── Admin only ──────────────────────────────────────────────────
      {
        path: 'admin/usuarios',
        name: 'AdminUsers',
        component: () => import('../views/panels/AdminUsers.vue'),
        meta: { roles: ['admin'] }
      },

      // ── Admin + Vet + Receptionist ───────────────────────────────────
      {
        path: 'clientes',
        name: 'Clientes',
        component: () => import('../views/panels/Clientes.vue'),
        meta: { roles: ['admin', 'vet', 'receptionist'] }
      },
      {
        path: 'mascotas',
        name: 'Mascotas',
        component: () => import('../views/panels/Mascotas.vue'),
        meta: { roles: ['admin', 'vet', 'receptionist'] }
      },
      {
        path: 'historial',
        name: 'Historial',
        component: () => import('../views/panels/Historial.vue'),
        meta: { roles: ['admin', 'vet'] }
      },

      // ── Client self-service ──────────────────────────────────────────
      {
        path: 'mi-perfil',
        name: 'MiPerfil',
        component: () => import('../views/panels/MiPerfil.vue'),
        meta: { roles: ['client'] }
      },
    ]
  },

  // ─── 403 Forbidden ────────────────────────────────────────────────────
  {
    path: '/forbidden',
    name: 'Forbidden',
    component: () => import('../views/Forbidden.vue'),
  },

  // ─── 404 catch-all ────────────────────────────────────────────────────
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = AuthService.isAuthenticated();

  // Redirect unauthenticated users away from protected pages
  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'Login' });
  }

  // Redirect authenticated users away from guest pages
  if (to.meta.guestOnly && isAuthenticated) {
    return next({ name: 'Dashboard' });
  }

  // Role-based guard for child routes
  if (to.meta.roles && isAuthenticated) {
    if (!AuthService.hasRole(...to.meta.roles)) {
      return next({ name: 'Forbidden' });
    }
  }

  next();
});

export default router;
