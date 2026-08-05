import './App.css';
import { useMemo, useState } from 'react';
import FilterBar from './components/FilterBar';
import TicketList from './components/TicketList';
import './components/TicketCard.css';
import { Ticket, FilterState } from './types';
import useFetch from './hooks/useFetch';

function App() {
  const { data: allTickets, loading, error } = useFetch<Ticket[]>('http://localhost:3001/tickets');

  const [draftFilters, setDraftFilters] = useState<FilterState>({
    search: '',
    priority: '',
    status: '',
  });
  const [appliedFilters, setAppliedFilters] = useState<FilterState>({
    search: '',
    priority: '',
    status: '',
  });

  const handleFilterChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;

    setDraftFilters((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === 'search') {
      setAppliedFilters((prev) => ({
        ...prev,
        search: value,
      }));
    }
  };

  const applyFilters = () => {
    setAppliedFilters(draftFilters);
  };

  const filteredTickets = useMemo(() => {
    if (!allTickets) return [];
    
    const searchQuery = appliedFilters.search.trim().toLowerCase();

    return allTickets.filter((ticket) => {
      const matchesSearch =
        searchQuery === '' ||
        ticket.ticketId.toLowerCase().includes(searchQuery) ||
        ticket.title.toLowerCase().includes(searchQuery) ||
        ticket.description.toLowerCase().includes(searchQuery) ||
        ticket.assignedTo.toLowerCase().includes(searchQuery);

      const matchesPriority =
        appliedFilters.priority === '' || ticket.priority === appliedFilters.priority;
      const matchesStatus = appliedFilters.status === '' || ticket.status === appliedFilters.status;

      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [allTickets, appliedFilters]);

  const hasActiveFilters = 
    appliedFilters.search !== '' ||
    appliedFilters.priority !== '' ||
    appliedFilters.status !== '';

  return (
    <div className="App">
      <main>
        <h1>Ticket Management System</h1>
        <FilterBar filters={draftFilters} onFilterChange={handleFilterChange} onApply={applyFilters} />
        <TicketList 
          tickets={filteredTickets} 
          loading={loading} 
          error={error}
          hasFilters={hasActiveFilters}
        />
      </main>
    </div>
  );
}

export default App;
