<template>
  <div class="p-8">
    <header class="mb-8">
      <h1 class="text-3xl font-bold tracking-tight mb-2">{{ code }} Exchange</h1>
      <p class="text-slate-400">Manage rates and quick conversions for {{ code }}</p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <!-- Buy Rate Card -->
      <div class="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div class="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl"></div>
        <h2 class="text-lg font-bold mb-4 flex items-center gap-2">
          <ArrowDownLeft class="text-emerald-400" />
          Buying Rate
        </h2>
        <div class="flex items-center gap-4">
          <input 
            type="number" 
            v-model.number="currentBuyRate" 
            class="bg-slate-900/50 border border-slate-700 rounded-xl p-3 text-2xl font-mono text-emerald-400 w-full focus:outline-none focus:border-emerald-500/50"
          />
          <button @click="saveRate('buy')" class="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-xl font-medium transition-colors">
            Update
          </button>
        </div>
      </div>

      <!-- Sell Rate Card -->
      <div class="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div class="absolute -right-6 -top-6 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl"></div>
        <h2 class="text-lg font-bold mb-4 flex items-center gap-2">
          <ArrowUpRight class="text-rose-400" />
          Selling Rate
        </h2>
        <div class="flex items-center gap-4">
          <input 
            type="number" 
            v-model.number="currentSellRate" 
            class="bg-slate-900/50 border border-slate-700 rounded-xl p-3 text-2xl font-mono text-rose-400 w-full focus:outline-none focus:border-rose-500/50"
          />
          <button @click="saveRate('sell')" class="bg-rose-600 hover:bg-rose-500 text-white px-4 py-3 rounded-xl font-medium transition-colors">
            Update
          </button>
        </div>
      </div>
    </div>

    <!-- Quick Conversion -->
    <div class="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-xl">
      <h2 class="text-xl font-bold mb-6">Quick Calculator</h2>
      
      <div class="flex gap-4 items-end">
        <div class="flex-1">
          <label class="block text-xs font-semibold text-slate-400 uppercase mb-2">Amount in {{ code }}</label>
          <input 
            type="number" 
            v-model.number="quickAmount" 
            class="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-3 text-xl font-mono text-white focus:outline-none focus:border-blue-500/50"
          />
        </div>
        
        <div class="flex-1">
          <label class="block text-xs font-semibold text-slate-400 uppercase mb-2">IQD Value (Buy)</label>
          <div class="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 text-xl font-mono text-emerald-400">
            {{ formatCurrency(quickAmount * currentBuyRate) }}
          </div>
        </div>

        <div class="flex-1">
          <label class="block text-xs font-semibold text-slate-400 uppercase mb-2">IQD Value (Sell)</label>
          <div class="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 text-xl font-mono text-rose-400">
            {{ formatCurrency(quickAmount * currentSellRate) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { ArrowDownLeft, ArrowUpRight } from '@lucide/vue'
import { useExchange } from '../composables/useExchange'

const props = defineProps({
  code: {
    type: String,
    required: true
  }
})

const { rates } = useExchange()

const currentBuyRate = ref(0)
const currentSellRate = ref(0)
const quickAmount = ref(100)

const syncRates = () => {
  if (rates.value[props.code]) {
    currentBuyRate.value = rates.value[props.code].buy
    currentSellRate.value = rates.value[props.code].sell
  }
}

onMounted(syncRates)

watch(() => props.code, syncRates)

const saveRate = (type) => {
  if (rates.value[props.code]) {
    rates.value[props.code][type] = type === 'buy' ? currentBuyRate.value : currentSellRate.value
    // In a real app, you would persist this via API or LocalStorage
  }
}

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US').format(val)
}
</script>
