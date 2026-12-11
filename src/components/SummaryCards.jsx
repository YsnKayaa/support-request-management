function SummaryCards({ tickets }) {
  const totalCount = tickets.length;
  const openCount = tickets.filter((ticket) => ticket.status === 'Açık').length;
  const urgentCount = tickets.filter((ticket) => ticket.priority === 'Acil').length;

  const cards = [
    {
      title: 'Toplam Talep',
      value: totalCount,
      description: 'Toplam açılan talep',
      icon: '📋',
      bar: 'from-blue-500 to-indigo-500',
      iconBg: 'bg-blue-50',
    },
    {
      title: 'Açık Talep',
      value: openCount,
      description: 'Bekleyen / aktif',
      icon: '⏳',
      bar: 'from-amber-500 to-orange-500',
      iconBg: 'bg-amber-50',
    },
    {
      title: 'Acil Talep',
      value: urgentCount,
      description: 'Yüksek öncelikli',
      icon: '🚨',
      bar: 'from-red-500 to-pink-500',
      iconBg: 'bg-red-50',
    },
  ];

  return (
    <section className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.title}
          className="relative flex items-start justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-md shadow-slate-900/5 transition duration-200 hover:-translate-y-1 hover:shadow-xl"
        >
          <span className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${card.bar}`}></span>
          <div>
            <h3 className="text-sm font-semibold text-slate-500">{card.title}</h3>
            <p className="mt-1.5 mb-0.5 text-4xl font-extrabold text-slate-900">{card.value}</p>
            <p className="text-sm text-slate-500">{card.description}</p>
          </div>
          <span className={`grid size-12 place-items-center rounded-xl text-2xl ${card.iconBg}`}>
            {card.icon}
          </span>
        </div>
      ))}
    </section>
  );
}

export default SummaryCards;
