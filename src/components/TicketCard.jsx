import { useState } from 'react';
import { STATUSES, STATUS_STYLES, BADGE_BASE, getPriorityClass } from '../utils/helpers.js';

const SHORT_LENGTH = 80;

function TicketCard({ ticket, onStatusChange, onDelete }) {
  const [showDetails, setShowDetails] = useState(false);

  const isLong = ticket.description.length > SHORT_LENGTH;
  const visibleDescription =
    isLong && !showDetails
      ? ticket.description.slice(0, SHORT_LENGTH) + '...'
      : ticket.description;

  const statusStyle = STATUS_STYLES[ticket.status];
  const isDone = ticket.status === 'Çözüldü';

  return (
    <article
      className={`animate-fade-in rounded-xl border border-l-[5px] border-slate-200 bg-white px-5 py-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/10 ${statusStyle.border}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h3 className={`leading-snug font-bold ${isDone ? 'text-slate-500' : 'text-slate-900'}`}>
          {ticket.title}
        </h3>
        <div className="flex shrink-0 items-center gap-2">
          <label
            className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyle.pill}`}
          >
            Durum:
            <select
              value={ticket.status}
              onChange={(event) => onStatusChange(ticket.id, event.target.value)}
              className="cursor-pointer bg-transparent font-bold outline-none"
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            title="Talebi sil"
            onClick={() => onDelete(ticket)}
            className="grid size-9 cursor-pointer place-items-center rounded-xl border border-slate-200 bg-slate-50 transition hover:border-red-200 hover:bg-red-50"
          >
            🗑️
          </button>
        </div>
      </div>
      <div className="my-3 flex flex-wrap gap-1.5">
        <span className={`${BADGE_BASE} border-slate-200 bg-slate-100 text-slate-600`}>
          {ticket.category}
        </span>
        {ticket.orderNumber && (
          <span className={`${BADGE_BASE} border-slate-200 bg-slate-100 text-slate-600`}>
            {ticket.orderNumber}
          </span>
        )}
        <span className={getPriorityClass(ticket.priority)}>● {ticket.priority}</span>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">{visibleDescription}</p>
      {isLong && (
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="mt-1.5 cursor-pointer text-xs font-semibold text-indigo-600 hover:underline"
        >
          {showDetails ? 'Detayları Gizle ▲' : 'Detayları Gör ▼'}
        </button>
      )}

      <p className="mt-3 border-t border-dashed border-slate-200 pt-2.5 text-xs text-slate-400">
        Oluşturulma: {ticket.createdAt} • ID: #{ticket.id.slice(-6)}
      </p>
    </article>
  );
}

export default TicketCard;
