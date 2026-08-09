<template>
  <div class="p-8 pb-24">
    <header class="mb-8 flex justify-between items-end">
      <div>
        <h1 class="text-3xl font-bold tracking-tight mb-2">Customer Transactions</h1>
        <p class="text-slate-400">Record customer details, calculate balances, and print receipts</p>
      </div>
      <button @click="printReceipt" class="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shadow-blue-500/20">
        <Printer :size="20" />
        Print Receipt
      </button>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Entry Form -->
      <div class="space-y-6">
        <div class="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-xl">
          <h2 class="text-xl font-bold mb-6 flex items-center gap-2 border-b border-slate-700/50 pb-4">
            <UserCircle class="text-blue-400" />
            Customer Details
          </h2>
          
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-slate-400 uppercase mb-2">Full Name</label>
              <input v-model="form.name" type="text" class="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500/50" placeholder="John Doe">
            </div>
            
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-400 uppercase mb-2">Phone Number</label>
                <input v-model="form.phone" type="tel" class="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500/50" placeholder="0750 000 0000">
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-400 uppercase mb-2">ID / Passport</label>
                <input v-model="form.idNumber" type="text" class="w-full bg-slate-900/50 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-blue-500/50" placeholder="A1234567">
              </div>
            </div>
          </div>
        </div>

        <div class="bg-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-xl">
          <h2 class="text-xl font-bold mb-6 flex items-center gap-2 border-b border-slate-700/50 pb-4">
            <BadgeDollarSign class="text-emerald-400" />
            Financial Actions
          </h2>
          
          <div class="space-y-6">
            <div class="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4">
              <label class="block text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Total Amount Given (پارەی دراو)</label>
              <div class="relative">
                <input v-model.number="form.givenAmount" type="number" class="w-full bg-slate-900/80 border border-emerald-500/30 rounded-xl p-4 text-2xl font-mono text-emerald-400 focus:outline-none focus:border-emerald-500 shadow-inner" placeholder="0.00">
              </div>
            </div>

            <div class="bg-rose-500/5 border border-rose-500/20 rounded-xl p-4">
              <label class="block text-xs font-bold text-rose-400 uppercase tracking-wider mb-2">Owed / Requested (پارەی داواکراو)</label>
              <div class="relative">
                <input v-model.number="form.owedAmount" type="number" class="w-full bg-slate-900/80 border border-rose-500/30 rounded-xl p-4 text-2xl font-mono text-rose-400 focus:outline-none focus:border-rose-500 shadow-inner" placeholder="0.00">
              </div>
            </div>

            <div class="bg-slate-900/80 border border-slate-700 rounded-xl p-6 flex justify-between items-center relative overflow-hidden">
              <div class="absolute inset-0 opacity-10" :class="remainingBalance < 0 ? 'bg-rose-500' : 'bg-blue-500'"></div>
              <div>
                <label class="block text-sm font-bold uppercase tracking-wider mb-1 text-slate-400">Remaining Balance (قەرز)</label>
                <div class="text-3xl font-mono font-bold" :class="remainingBalance < 0 ? 'text-rose-400' : 'text-blue-400'">
                  {{ formatCurrency(Math.abs(remainingBalance)) }}
                </div>
              </div>
              <div class="text-right">
                <span v-if="remainingBalance < 0" class="inline-block bg-rose-500/20 text-rose-400 px-3 py-1 rounded-full text-sm font-bold border border-rose-500/30">
                  Customer Owes
                </span>
                <span v-else-if="remainingBalance > 0" class="inline-block bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-bold border border-blue-500/30">
                  Customer Change
                </span>
                <span v-else class="inline-block bg-slate-500/20 text-slate-400 px-3 py-1 rounded-full text-sm font-bold border border-slate-500/30">
                  Cleared
                </span>
              </div>
            </div>

            <button @click="saveTransaction" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white p-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-emerald-500/20">
              Save Transaction
            </button>
          </div>
        </div>
      </div>

      <!-- History Sidebar -->
      <div class="bg-slate-800/80 border border-slate-700/50 rounded-2xl flex flex-col shadow-xl overflow-hidden h-[calc(100vh-12rem)]">
        <div class="p-6 border-b border-slate-700/50 flex justify-between items-center bg-slate-800/95 backdrop-blur z-10 sticky top-0">
          <h2 class="text-xl font-bold flex items-center gap-2">
            <History class="text-slate-400" />
            Recent History
          </h2>
        </div>
        
        <div class="flex-1 overflow-y-auto p-4 space-y-3 relative">
          <div v-for="t in getTransactions()" :key="t.id" class="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 hover:border-slate-600 transition-colors">
            <div class="flex justify-between items-start mb-3">
              <div>
                <p class="font-bold text-slate-200">{{ t.name || 'Unknown' }}</p>
                <p class="text-xs text-slate-500">{{ new Date(t.date).toLocaleString() }}</p>
              </div>
              <button @click="deleteTransaction(t.id)" class="text-slate-500 hover:text-rose-400 p-1 transition-colors">
                <Trash2 :size="16" />
              </button>
            </div>
            
            <div class="grid grid-cols-2 gap-2 text-sm">
              <div class="text-slate-400">Given:</div>
              <div class="text-emerald-400 text-right font-mono">{{ formatCurrency(t.givenAmount) }}</div>
              
              <div class="text-slate-400">Owed:</div>
              <div class="text-rose-400 text-right font-mono">{{ formatCurrency(t.owedAmount) }}</div>
              
              <div class="text-slate-300 font-medium mt-1 pt-1 border-t border-slate-700/50">Balance:</div>
              <div class="text-right font-mono font-bold mt-1 pt-1 border-t border-slate-700/50" :class="t.balance < 0 ? 'text-rose-400' : 'text-blue-400'">
                {{ formatCurrency(t.balance) }}
              </div>
            </div>
          </div>
          
          <div v-if="getTransactions().length === 0" class="text-center py-12 text-slate-500">
            No transactions recorded yet.
          </div>
        </div>
      </div>
    </div>

    <!-- Hidden Print Area -->
    <PrintTemplate :data="form" :balance="remainingBalance" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { UserCircle, BadgeDollarSign, Printer, History, Trash2 } from '@lucide/vue'
import { useTransactions } from '../composables/useTransactions'
import PrintTemplate from '../components/PrintTemplate.vue'

const { addTransaction, getTransactions, deleteTransaction } = useTransactions()

const form = ref({
  name: '',
  phone: '',
  idNumber: '',
  givenAmount: null,
  owedAmount: null
})

const remainingBalance = computed(() => {
  const given = Number(form.value.givenAmount) || 0;
  const owed = Number(form.value.owedAmount) || 0;
  return given - owed;
})

const saveTransaction = () => {
  addTransaction({
    ...form.value,
    balance: remainingBalance.value
  })
  
  // Reset form
  form.value = {
    name: '',
    phone: '',
    idNumber: '',
    givenAmount: null,
    owedAmount: null
  }
}

const printReceipt = () => {
  window.print()
}

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US').format(val)
}
</script>
