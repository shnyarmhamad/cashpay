<template>
  <div class="p-8">
    <header class="mb-8 flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p class="text-slate-400 mt-1">Live market overview and quick actions</p>
      </div>
      <div class="flex items-center gap-3">
        <span class="relative flex h-3 w-3">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </span>
        <span class="text-emerald-400 font-medium text-sm">Live Rates Active</span>
      </div>
    </header>

    <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
      <div class="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-for="(rate, currency) in rates" :key="currency" class="bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden group hover:border-blue-500/30 transition-all">

        <div class="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all"></div>
        
        <div class="flex justify-between items-start mb-6 relative">
          <div class="flex items-center gap-3">
            <div class="bg-slate-700/50 p-3 rounded-xl border border-slate-600/50 text-white">
              <CircleDollarSign v-if="currency !== 'EUR'" :size="24" />
              <Euro v-else :size="24" />
            </div>
            <div>
              <h2 class="text-xl font-bold">{{ currency }}</h2>
              <p class="text-slate-400 text-sm">vs IQD (Base)</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="bg-slate-900/50 rounded-xl p-3 border border-slate-700/30">
            <p class="text-xs text-slate-400 uppercase tracking-wider mb-1 font-semibold">Buy Rate</p>
            <p class="text-lg font-mono text-emerald-400">{{ formatCurrency(rate.buy) }}</p>
          </div>
          <div class="bg-slate-900/50 rounded-xl p-3 border border-slate-700/30">
            <p class="text-xs text-slate-400 uppercase tracking-wider mb-1 font-semibold">Sell Rate</p>
            <p class="text-lg font-mono text-rose-400">{{ formatCurrency(rate.sell) }}</p>
          </div>
        </div>
      </div>
      </div>
      <div>
        <LiveCalculator />
      </div>
    </div>

    <div class="bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl shadow-xl overflow-hidden">
      <div class="p-6 border-b border-slate-700/50">
        <h2 class="text-xl font-bold">Recent Transactions</h2>
      </div>
      <div class="p-0">
        <table class="w-full text-left">
          <thead class="bg-slate-900/50 text-slate-400 text-xs uppercase tracking-wider">
            <tr>
              <th class="px-6 py-4 font-semibold">Customer</th>
              <th class="px-6 py-4 font-semibold">Given (پارەی دراو)</th>
              <th class="px-6 py-4 font-semibold">Owed (پارەی داواکراو)</th>
              <th class="px-6 py-4 font-semibold text-right">Balance (قەرز)</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-700/50">
            <tr v-for="t in recentTransactions" :key="t.id" class="hover:bg-slate-700/20 transition-colors">
              <td class="px-6 py-4">
                <p class="font-medium text-slate-200">{{ t.name }}</p>
                <p class="text-xs text-slate-400">{{ t.phone }}</p>
              </td>
              <td class="px-6 py-4 text-emerald-400 font-mono">{{ formatCurrency(t.givenAmount) }}</td>
              <td class="px-6 py-4 text-rose-400 font-mono">{{ formatCurrency(t.owedAmount) }}</td>
              <td class="px-6 py-4 text-right font-mono" :class="t.balance < 0 ? 'text-rose-400' : 'text-slate-200'">
                {{ formatCurrency(Math.abs(t.balance)) }} <span class="text-xs ml-1">{{ t.balance < 0 ? 'Debt' : 'Clear' }}</span>
              </td>
            </tr>
            <tr v-if="recentTransactions.length === 0">
              <td colspan="4" class="px-6 py-8 text-center text-slate-500">
                No recent transactions found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { CircleDollarSign, Euro } from '@lucide/vue'
import { useExchange } from '../composables/useExchange'
import { useTransactions } from '../composables/useTransactions'
import LiveCalculator from '../components/LiveCalculator.vue'

const { rates } = useExchange()
const { getTransactions } = useTransactions()

const recentTransactions = computed(() => {
  return getTransactions().slice(0, 5)
})

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US').format(val)
}
</script>
