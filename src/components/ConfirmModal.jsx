import { useEffect } from 'react';

function ConfirmModal({ ticket, onConfirm, onCancel }) {
  useEffect(() => {
    if (!ticket) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') onCancel();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [ticket, onCancel]);

  if (!ticket) return null;

  return (
    <div
      onClick={onCancel}
      className="fixed inset-0 z-50 grid animate-fade-in place-items-center bg-slate-900/45 p-5 backdrop-blur-sm"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md animate-pop-in rounded-2xl bg-white px-7 pt-8 pb-6 text-center shadow-2xl"
      >
        <div className="mx-auto mb-4 grid size-16 place-items-center rounded-full bg-red-50 text-3xl ring-8 ring-red-50/50">
          🗑️
        </div>
        <h3 className="mb-2.5 text-lg font-bold text-slate-900">
          Talebi silmek istediğinize emin misiniz?
        </h3>
        <p className="mb-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700">
          "{ticket.title}"
        </p>
        <p className="mb-6 text-sm text-slate-500">Bu işlem geri alınamaz.</p>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-xl bg-slate-100 px-5 py-3 font-semibold text-slate-900 transition hover:bg-slate-200 active:scale-[0.97]"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-xl bg-linear-to-br from-red-500 to-red-600 px-5 py-3 font-semibold text-white shadow-lg shadow-red-600/30 transition hover:shadow-xl hover:shadow-red-600/45 active:scale-[0.97]"
          >
            Evet, Sil
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
