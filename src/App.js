import './App.css';
import { useMemo, useState } from 'react';
import FilterBar from './components/FilterBar';
import TicketList from './components/TicketList';
import './components/TicketCard.css';

function App() {
  const allTickets = [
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
 return (
    <div className="App">
      <main>
        <h1>Ticket Management System</h1>
        <FilterBar />
        <TicketList tickets={allTickets} />
      </main>
    </div>
  );
}

export default App;
