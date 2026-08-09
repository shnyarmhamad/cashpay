import { createRouter, createWebHistory } from 'vue-router';

import Dashboard from '../views/Dashboard.vue';
import CurrencyModule from '../views/CurrencyModule.vue';
import CustomerTransaction from '../views/CustomerTransaction.vue';

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/currency/:code',
    name: 'CurrencyModule',
    component: CurrencyModule,
    props: true
  },
  {
    path: '/transactions',
    name: 'CustomerTransaction',
    component: CustomerTransaction
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
