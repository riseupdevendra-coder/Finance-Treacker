export function formatCurrency(amount: number, currency: string = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCurrencySymbol(currency: string): string {
  const symbols: Record<string, string> = {
    INR: '₹',
    USD: '$',
    EUR: '€',
    GBP: '£'
  };
  return symbols[currency] || '';
}

export function abbreviateNumber(amount: number, currency: string = 'INR') {
  const symbol = getCurrencySymbol(currency);
  const sign = amount < 0 ? '-' : '';
  const absAmount = Math.abs(amount);
  
  if (absAmount >= 1e9) {
    return `${sign}${symbol}${(absAmount / 1e9).toFixed(1)}B`;
  }
  if (absAmount >= 1e6) {
    return `${sign}${symbol}${(absAmount / 1e6).toFixed(1)}M`;
  }
  if (absAmount >= 1e3) {
    return `${sign}${symbol}${(absAmount / 1e3).toFixed(1)}k`;
  }
  return `${sign}${symbol}${absAmount}`;
}

export function calculateNetWorth(transactions: any[]) {
  return transactions.reduce((acc, curr) => {
    return curr.type === 'income' ? acc + curr.amount : acc - curr.amount;
  }, 0);
}

export function calculateMonthlyIncome(transactions: any[], monthStr: string) {
    return transactions.filter(t => t.type === 'income' && t.date.startsWith(monthStr)).reduce((a, b) => a + b.amount, 0);
}

export function calculateMonthlyExpense(transactions: any[], monthStr: string) {
    return transactions.filter(t => t.type === 'expense' && t.date.startsWith(monthStr)).reduce((a, b) => a + b.amount, 0);
}
