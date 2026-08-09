<template>
  <div class="bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl">
    <h3 class="text-lg font-bold mb-6 flex items-center gap-2">
      <Calculator class="text-blue-500" :size="20" />
      Live Exchange Calculator
    </h3>

    <div class="space-y-6">
      <div class="flex gap-4 items-center">
        <div class="flex-1 bg-slate-900/50 rounded-xl p-3 border border-slate-700/50 focus-within:border-blue-500/50 transition-colors">
          <label class="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1">Amount</label>
          <input 
            type="number" 
            v-model.number="amount"
            class="bg-transparent border-none outline-none w-full text-2xl font-mono text-white placeholder-slate-600"
            placeholder="0.00"
          />
        </div>
        <div class="flex-none bg-slate-900/50 rounded-xl p-3 border border-slate-700/50">
          <label class="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1">From</label>
          <select v-model="fromCurrency" class="bg-transparent border-none outline-none text-xl font-bold text-white appearance-none pr-8 cursor-pointer">
            <option value="IQD">IQD</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>
      </div>

      <div class="flex justify-center -my-2 relative z-10">
        <button @click="swapCurrencies" class="bg-blue-600 hover:bg-blue-500 text-white p-2 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95">
          <ArrowDownUp :size="18" />
        </button>
      </div>

      <div class="flex gap-4 items-center">
        <div class="flex-1 bg-slate-900/50 rounded-xl p-3 border border-emerald-500/30 bg-emerald-500/5">
          <label class="text-xs text-emerald-400/80 font-semibold uppercase tracking-wider block mb-1">Converted Amount</label>
          <div class="text-2xl font-mono text-emerald-400">
            {{ formatCurrency(convertedAmount) }}
          </div>
        </div>
        <div class="flex-none bg-slate-900/50 rounded-xl p-3 border border-slate-700/50">
          <label class="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-1">To</label>
          <select v-model="toCurrency" class="bg-transparent border-none outline-none text-xl font-bold text-white appearance-none pr-8 cursor-pointer">
            <option value="IQD">IQD</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>
      </div>

      <div class="flex gap-4 mt-6 p-4 rounded-xl bg-slate-900/50 border border-slate-700/30">
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="radio" v-model="calcType" value="buy" class="text-blue-500 focus:ring-blue-500 bg-slate-800 border-slate-600">
          <span class="text-sm font-medium">Buy Rate</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
          <input type="radio" v-model="calcType" value="sell" class="text-rose-500 focus:ring-rose-500 bg-slate-800 border-slate-600">
          <span class="text-sm font-medium">Sell Rate</span>
        </label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Calculator, ArrowDownUp } from '@lucide/vue'
import { useExchange } from '../composables/useExchange'

const { convert } = useExchange()

const amount = ref(100)
const fromCurrency = ref('USD')
const toCurrency = ref('IQD')
const calcType = ref('buy')

const convertedAmount = computed(() => {
  return convert(amount.value || 0, fromCurrency.value, toCurrency.value, calcType.value)
})

const swapCurrencies = () => {
  const temp = fromCurrency.value
  fromCurrency.value = toCurrency.value
  toCurrency.value = temp
}

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(val)
}
</script>

<style scoped>
/* Custom select styling for a sleeker look */
select {
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right center;
  background-size: 1em;
}
</style>
