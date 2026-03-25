import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/login/LoginPage.vue'),
    meta: {
      public: true,
      title: 'Admin Login',
      titleKey: 'login.title',
    },
  },
  {
    path: '/',
    component: () => import('../layouts/AdminLayout.vue'),
    children: [
      {
        path: '',
        redirect: '/dashboard',
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/dashboard/DashboardPage.vue'),
        meta: {
          title: 'Dashboard',
          titleKey: 'menu.dashboard',
        },
      },
      {
        path: 'users',
        name: 'UserList',
        component: () => import('../views/users/UserListPage.vue'),
        meta: {
          title: 'Users',
          titleKey: 'menu.users',
        },
      },
      {
        path: 'users/:id',
        name: 'UserDetail',
        component: () => import('../views/users/UserDetailPage.vue'),
        meta: {
          title: 'User Detail',
          titleKey: 'userDetail.title',
        },
      },
      {
        path: 'transactions',
        name: 'TransactionList',
        component: () => import('../views/transactions/TransactionListPage.vue'),
        meta: {
          title: 'Transactions',
          titleKey: 'menu.transactions',
        },
      },
      {
        path: 'categories',
        name: 'CategoryList',
        component: () => import('../views/categories/CategoryListPage.vue'),
        meta: {
          title: 'Categories',
          titleKey: 'menu.categories',
        },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();

  if (to.meta.public) {
    next();
    return;
  }

  if (!authStore.token) {
    next({ path: '/login', query: { redirect: to.fullPath } });
    return;
  }

  next();
});

export default router;
