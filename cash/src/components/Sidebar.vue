<template>
  <aside class="w-64 bg-slate-900 text-slate-100 min-h-screen flex flex-col p-4">
    <div class="flex items-center gap-3 mb-8 px-2">
      <Wallet class="text-blue-500" :size="28" />
      <h1 class="text-xl font-bold tracking-tight">Cash<span class="text-blue-500">Flow</span></h1>
    </div>

    <nav class="flex-1 space-y-2">
      <router-link 
        to="/" 
        class="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-slate-800"
        active-class="bg-blue-600 hover:bg-blue-600 text-white"
      >
        <LayoutDashboard :size="20" />
        <span class="font-medium">Dashboard</span>
      </router-link>
      
      <router-link 
        to="/transactions" 
        class="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-slate-800"
        active-class="bg-blue-600 hover:bg-blue-600 text-white"
      >
        <Users :size="20" />
        <span class="font-medium">Customers</span>
      </router-link>

      <div class="pt-6 pb-2 px-3">
        <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Currencies</p>
      </div>

      <router-link 
        v-for="currency in ['USD', 'EUR', 'IQD']"
        :key="currency"
        :to="`/currency/${currency}`" 
        class="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-slate-800"
        active-class="bg-blue-600 hover:bg-blue-600 text-white"
      >
        <CircleDollarSign :size="20" />
        <span class="font-medium">{{ currency }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<script setup>
import { LayoutDashboard, Users, CircleDollarSign, Wallet } from '@lucide/vue'
</script>
