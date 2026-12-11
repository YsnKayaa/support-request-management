export const CATEGORIES = ['Teknik Destek', 'Ödeme Sorunu', 'Hesap İşlemleri', 'Diğer'];
export const PRIORITIES = ['Düşük', 'Orta', 'Acil'];
export const STATUSES = ['Açık', 'İnceleniyor', 'Çözüldü'];

export const STORAGE_KEY = 'destek-talepleri';

export function formatDate(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

export const PRIORITY_ORDER = {
  Acil: 1,
  Orta: 2,
  Düşük: 3,
};

export const BADGE_BASE = 'rounded-full border px-3 py-0.5 text-xs font-semibold';

export function getPriorityClass(priority) {
  if (priority === 'Acil') return `${BADGE_BASE} border-red-200 bg-red-50 text-red-600`;
  if (priority === 'Orta') return `${BADGE_BASE} border-amber-200 bg-amber-50 text-amber-600`;
  return `${BADGE_BASE} border-green-200 bg-green-50 text-green-600`;
}

export const STATUS_STYLES = {
  Açık: {
    border: 'border-l-blue-600',
    pill: 'border-blue-200 bg-blue-50 text-blue-600',
  },
  İnceleniyor: {
    border: 'border-l-amber-500',
    pill: 'border-amber-200 bg-amber-50 text-amber-600',
  },
  Çözüldü: {
    border: 'border-l-green-600',
    pill: 'border-green-200 bg-green-50 text-green-600',
  },
};
