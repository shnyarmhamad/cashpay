import { ref } from 'vue';

const normalizedRates = ref({
  USD: { buy: 1500, sell: 1510 },
  EUR: { buy: 1650, sell: 1670 },
  IQD: { buy: 1, sell: 1 }
});

export function useExchange() {
  const getRate = (currency, type = 'buy') => {
    return normalizedRates.value[currency]?.[type] || 1;
  };

  const convertToBase = (amount, currency, type = 'buy') => {
    if (currency === 'IQD') return amount;
    return amount * getRate(currency, type);
  };

  const convertFromBase = (amount, currency, type = 'sell') => {
    if (currency === 'IQD') return amount;
    return amount / getRate(currency, type);
  };

  const convert = (amount, fromCurrency, toCurrency, type = 'buy') => {
    if (fromCurrency === toCurrency) return amount;
    const baseAmount = convertToBase(amount, fromCurrency, type);
    return convertFromBase(baseAmount, toCurrency, type === 'buy' ? 'sell' : 'buy');
  };

  return {
    rates: normalizedRates,
    getRate,
    convertToBase,
    convertFromBase,
    convert
  };
}
