import './App.css';
import { useMemo, useState } from 'react';
import FilterBar from './components/FilterBar';
import TicketList from './components/TicketList';
import './components/TicketCard.css';
import { Ticket, FilterState } from './types';

const allTickets: Ticket[] = [
  {
    ticketId: 'TCK-1024',
    title: 'Unable to submit expense report',
    description:
      'Users receive a validation error after attaching receipts, even when all required fields are completed.',
    priority: 'High',
    status: 'In Progress',
    assignedTo: 'Avery Johnson',
  },
  {
    ticketId: 'TCK-1031',
    title: 'Login page keeps refreshing',
    description:
      'After entering valid credentials, the login form reloads and does not navigate to the dashboard.',
    priority: 'Medium',
    status: 'Open',
    assignedTo: 'Jordan Lee',
  },
  {
    ticketId: 'TCK-1040',
    title: 'Email notifications not delivered',
    description:
      'New ticket assignment emails are not being received by support staff in production.',
    priority: 'Critical',
    status: 'Blocked',
    assignedTo: 'Morgan Patel',
  },
];

function App() {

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
  }, [appliedFilters]);

  return (
    <div className="App">
      <main>
        <h1>Ticket Management System</h1>
        <FilterBar filters={draftFilters} onFilterChange={handleFilterChange} onApply={applyFilters} />
        <TicketList tickets={filteredTickets} />
      </main>
    </div>
  );
}

export default App;
