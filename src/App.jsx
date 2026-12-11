import { useState, useEffect } from 'react';
import SummaryCards from './components/SummaryCards.jsx';
import TicketForm from './components/TicketForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import TicketList from './components/TicketList.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import { sampleTickets } from './data/sampleTickets.js';
import { STORAGE_KEY, PRIORITY_ORDER } from './utils/helpers.js';

function App() {
  const [tickets, setTickets] = useState([]);

  const [isLoading, setIsLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');

  const [statusFilter, setStatusFilter] = useState('Tümü');

  const [sortBy, setSortBy] = useState('newest');

  const [ticketToDelete, setTicketToDelete] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        setTickets(JSON.parse(savedData));
      }
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    }
  }, [tickets, isLoading]);

  function addTicket(newTicket) {
    setTickets((prevTickets) => [newTicket, ...prevTickets]);
  }

  function updateTicketStatus(id, newStatus) {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === id ? { ...ticket, status: newStatus } : ticket
      )
    );
  }

  function requestDelete(ticket) {
    setTicketToDelete(ticket);
  }

  function confirmDelete() {
    setTickets((prevTickets) =>
      prevTickets.filter((ticket) => ticket.id !== ticketToDelete.id)
    );
    setTicketToDelete(null);
  }

  function cancelDelete() {
    setTicketToDelete(null);
  }

  function loadSampleTickets() {
    setTickets((prevTickets) => {
      const newOnes = sampleTickets.filter(
        (sample) => !prevTickets.some((ticket) => ticket.id === sample.id)
      );
      return [...prevTickets, ...newOnes];
    });
  }

  function clearFilters() {
    setSearchTerm('');
    setStatusFilter('Tümü');
  }

  const statusCounts = {
    Tümü: tickets.length,
    Açık: tickets.filter((t) => t.status === 'Açık').length,
    İnceleniyor: tickets.filter((t) => t.status === 'İnceleniyor').length,
    Çözüldü: tickets.filter((t) => t.status === 'Çözüldü').length,
  };

  const searchText = searchTerm.trim().toLocaleLowerCase('tr-TR');

  const filteredTickets = tickets
    .filter((ticket) => statusFilter === 'Tümü' || ticket.status === statusFilter)
    .filter((ticket) => ticket.title.toLocaleLowerCase('tr-TR').includes(searchText))
    .sort((a, b) => {
      if (sortBy === 'priority') {
        return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      }
      if (sortBy === 'oldest') {
        return Number(a.id) - Number(b.id);
      }
      return Number(b.id) - Number(a.id);
    });

  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-8 pb-12 font-sans sm:px-6">
      <header className="mb-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="grid size-13 place-items-center rounded-2xl bg-linear-to-br from-indigo-500 to-violet-500 text-2xl shadow-lg shadow-indigo-500/35">
            🎧
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[1.65rem]">
              Destek Talebi Yönetim Paneli
            </h1>
            <p className="mt-0.5 text-[0.95rem] text-slate-500">Müşteri Destek Yönetimi</p>
          </div>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium whitespace-nowrap shadow-sm">
          <span className="size-2 animate-pulse-dot rounded-full bg-green-500"></span>
          Müşteri Temsilcisi Paneli • Canlı
        </span>
      </header>
      <SummaryCards tickets={tickets} />
      <main className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        <TicketForm onAddTicket={addTicket} />
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-900/5 lg:col-span-2">
          <FilterBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            statusCounts={statusCounts}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
          <TicketList
            tickets={filteredTickets}
            totalCount={tickets.length}
            isLoading={isLoading}
            onStatusChange={updateTicketStatus}
            onDelete={requestDelete}
            onClearFilters={clearFilters}
            onLoadSamples={loadSampleTickets}
          />
        </section>
      </main>
      <ConfirmModal
        ticket={ticketToDelete}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

export default App;
