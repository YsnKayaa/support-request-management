import TicketCard from './TicketCard.jsx';
import EmptyState from './EmptyState.jsx';

function TicketList({
  tickets,
  totalCount,
  isLoading,
  onStatusChange,
  onDelete,
  onClearFilters,
  onLoadSamples,
}) {
  if (isLoading) {
    return (
      <div className="flex min-h-96 flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
        <div className="size-11 animate-spin rounded-full border-4 border-indigo-50 border-t-indigo-600"></div>
        <p className="font-medium text-slate-500">Talepler yükleniyor...</p>
      </div>
    );
  }

  if (totalCount === 0) {
    return (
      <EmptyState
        icon="📭"
        title="Henüz hiç destek talebi oluşturulmadı"
        description="Soldaki formu kullanarak ilk talebi oluşturabilir veya örnek verileri yükleyebilirsiniz."
        buttonText="Örnek Veri Yükle"
        onButtonClick={onLoadSamples}
      />
    );
  }

  if (tickets.length === 0) {
    return (
      <EmptyState
        icon="🔎"
        title="Arama kriterlerinize uygun destek talebi bulunamadı"
        description="Farklı bir anahtar kelime deneyin veya filtreleri sıfırlayın"
        buttonText="↺ Filtreleri Temizle"
        onButtonClick={onClearFilters}
      />
    );
  }

  return (
    <div className="flex flex-col gap-3.5">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TicketList;
