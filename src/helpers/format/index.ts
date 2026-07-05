const dateFormatter = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

export function formatNumber(value: number) {
  return new Intl.NumberFormat('ru-RU').format(value);
}

export function formatCurrency(value: number, currencySymbol: string = '₸') {
  return `${formatNumber(value)} ${currencySymbol}`;
}

export function formatDate(date: Date) {
  return dateFormatter.format(date).replace(' г.', '').replace(/(\d{4})$/, ', $1');
}
