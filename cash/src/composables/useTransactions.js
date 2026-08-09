import { ref, watch } from 'vue';

const TRANSACTIONS_KEY = 'cash_transactions';

const loadTransactions = () => {
  const stored = localStorage.getItem(TRANSACTIONS_KEY);
  return stored ? JSON.parse(stored) : [];
};

const transactions = ref(loadTransactions());

watch(transactions, (newVal) => {
  localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(newVal));
}, { deep: true });

export function useTransactions() {
  const addTransaction = (transaction) => {
    transactions.value.unshift({
      ...transaction,
      id: Date.now().toString(),
      date: new Date().toISOString()
    });
  };

  const getTransactions = () => transactions.value;

  const deleteTransaction = (id) => {
    transactions.value = transactions.value.filter(t => t.id !== id);
  };

  return {
    transactions,
    addTransaction,
    getTransactions,
    deleteTransaction
  };
}
