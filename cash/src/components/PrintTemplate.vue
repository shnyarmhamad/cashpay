<template>
  <div class="print-only">
    <!-- 80mm Thermal Receipt Layout (Hidden in A4) -->
    <div class="thermal-receipt">
      <div class="text-center border-b border-black pb-2 mb-2">
        <h1 class="text-xl font-bold"> کاش حەواڵە</h1>
        <p class="text-xs">ئاڵوگۆڕی دراو و حەواڵە</p>
        <p class="text-xs mt-1">{{ new Date().toLocaleString() }}</p>
      </div>
      
      <div class="text-sm mb-4 border-b border-black pb-2">
        <p><strong>ناو:</strong> {{ data.name || 'N/A' }}</p>
        <p><strong>تەلەفۆن:</strong> {{ data.phone || 'N/A' }}</p>
        <p><strong>ناسنامە:</strong> {{ data.idNumber || 'N/A' }}</p>
      </div>

      <div class="text-sm mb-4 space-y-1">
        <div class="flex justify-between">
          <span>دراو:</span>
          <span>{{ formatCurrency(data.givenAmount) }}</span>
        </div>
        <div class="flex justify-between">
          <span>داواکراو:</span>
          <span>{{ formatCurrency(data.owedAmount) }}</span>
        </div>
      </div>

      <div class="text-base font-bold flex justify-between border-t border-black pt-2 mb-4">
        <span>قەرز:</span>
        <span :class="balance < 0 ? 'text-black' : ''">{{ formatCurrency(Math.abs(balance)) }} {{ balance < 0 ? '(CR)' : '' }}</span>
      </div>

      <div class="text-center text-xs">
        <p>سوپاس بۆ مامەڵەکردن لەگەڵمان!</p>
        <p>-------------------------</p>
      </div>
    </div>

    <!-- A4 Statement Layout (Hidden in Thermal) -->
    <div class="a4-statement hidden">
      <div class="flex justify-between items-end border-b-2 border-black pb-4 mb-8">
        <div>
          <h1 class="text-3xl font-bold">کاش </h1>
          <p class="text-gray-600">ئاڵوگۆڕی دراو و خزمەتگوزاری دارایی</p>
        </div>
        <div class="text-right">
          <h2 class="text-2xl text-gray-400 font-bold uppercase tracking-widest">پسوولە</h2>
          <p class="text-sm font-medium mt-1">بەروار: {{ new Date().toLocaleDateString() }}</p>
          <p class="text-sm font-medium">کات: {{ new Date().toLocaleTimeString() }}</p>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-12 mb-12">
        <div>
          <h3 class="text-sm font-bold uppercase text-gray-500 mb-2 border-b border-gray-200 pb-1">وردەکارییەکانی کڕیار</h3>
          <p class="text-lg font-bold">{{ data.name || 'کڕیاری ئاسایی' }}</p>
          <p v-if="data.phone" class="text-gray-600 mt-1">تەلەفۆن: {{ data.phone }}</p>
          <p v-if="data.idNumber" class="text-gray-600 mt-1">ناسنامە/پاسپۆرت: {{ data.idNumber }}</p>
        </div>
      </div>

      <table class="w-full text-left border-collapse mb-12">
        <thead>
          <tr class="bg-gray-100 border-y-2 border-black">
            <th class="py-3 px-4 font-bold text-gray-700">وەسف</th>
            <th class="py-3 px-4 font-bold text-gray-700 text-right w-48">بڕ (دینار)</th>
          </tr>
        </thead>
        <tbody class="divide-y border-b-2 border-black">
          <tr>
            <td class="py-4 px-4 font-medium">کۆی پارەی دراو</td>
            <td class="py-4 px-4 text-right font-mono text-lg">{{ formatCurrency(data.givenAmount) }}</td>
          </tr>
          <tr>
            <td class="py-4 px-4 font-medium">پارەی داواکراو</td>
            <td class="py-4 px-4 text-right font-mono text-lg">{{ formatCurrency(data.owedAmount) }}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr class="bg-gray-50">
            <td class="py-4 px-4 font-bold text-xl text-right">قەرزی ماوە</td>
            <td class="py-4 px-4 text-right font-mono text-2xl font-bold border-l-2 border-black bg-white">
              {{ formatCurrency(Math.abs(balance)) }}
              <span class="text-sm block text-gray-500 font-normal mt-1">{{ balance < 0 ? 'قەرزی لای کڕیارە' : 'باقیی کڕیار' }}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      
      <div class="mt-24 grid grid-cols-2 gap-24 text-center">
        <div>
          <div class="border-t border-black pt-2">
            <p class="font-bold">واژۆی کڕیار</p>
          </div>
        </div>
        <div>
          <div class="border-t border-black pt-2">
            <p class="font-bold">واژۆی ڕێگەپێدراو</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  data: {
    type: Object,
    required: true
  },
  balance: {
    type: Number,
    required: true
  }
})

const formatCurrency = (val) => {
  return new Intl.NumberFormat('en-US').format(val || 0)
}
</script>
