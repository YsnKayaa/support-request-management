const FILTER_OPTIONS = ['Tümü', 'Açık', 'İnceleniyor', 'Çözüldü'];

function FilterBar({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
  statusCounts,
  sortBy,
  onSortChange,
}) {
  return (
    <div>
      <div className="mb-3.5 flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center rounded-xl border-[1.5px] border-slate-200 bg-slate-50 px-3.5 transition focus-within:border-indigo-600 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-600/10">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Talep başlığında ara..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            className="w-full bg-transparent px-2 py-2.5 text-sm outline-none placeholder:text-slate-400"
          />
        </div>
        <select
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
          className="cursor-pointer rounded-xl border-[1.5px] border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-indigo-600"
        >
          <option value="newest">Yeniden Eskiye</option>
          <option value="oldest">Eskiden Yeniye</option>
          <option value="priority">Öncelik (Acil → Düşük)</option>
        </select>
      </div>
      <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1.5 md:grid-cols-4">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onStatusChange(option)}
            className={`cursor-pointer rounded-lg px-2 py-2 text-sm transition ${
              statusFilter === option
                ? 'bg-white font-bold text-indigo-600 shadow-md shadow-slate-900/10'
                : 'font-medium text-slate-500 hover:text-slate-900'
            }`}
          >
            {option} ({statusCounts[option]})
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
