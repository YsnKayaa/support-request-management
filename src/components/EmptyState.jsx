function EmptyState({ icon, title, description, buttonText, onButtonClick }) {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center gap-2.5 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
      <div className="mb-1.5 grid size-20 place-items-center rounded-full bg-indigo-50 text-4xl">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="mb-2.5 max-w-sm text-slate-500">{description}</p>
      {buttonText && (
        <button
          type="button"
          onClick={onButtonClick}
          className="cursor-pointer rounded-xl border-[1.5px] border-slate-200 bg-white px-5 py-2.5 font-semibold text-slate-900 transition hover:border-indigo-600 hover:text-indigo-600 active:scale-[0.97]"
        >
          {buttonText}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
