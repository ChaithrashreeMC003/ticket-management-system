import TicketCard from './TicketCard';
import './TicketList.css';
import { Ticket } from '../types';

interface TicketListProps {
  tickets: Ticket[];
  loading: boolean;
  error: string | null;
  hasFilters: boolean;
}

function TicketList({ tickets, loading, error, hasFilters }: TicketListProps) {
  if (loading) {
    return (
      <div className="ticket-list">
        <div className="ticket-list__loading">Loading tickets...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ticket-list">
        <div className="ticket-list__error">
          Unable to load tickets. Please try again later.
        </div>
      </div>
    );
  }

  if (tickets.length === 0) {
    const emptyMessage = hasFilters 
      ? 'No tickets match your filters.' 
      : 'No tickets found.';
    
    return (
      <div className="ticket-list">
        <p className="ticket-list__empty">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="ticket-list">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.ticketId}
          ticketId={ticket.ticketId}
          title={ticket.title}
          description={ticket.description}
          priority={ticket.priority}
          status={ticket.status}
          assignedTo={ticket.assignedTo}
        />
      ))}
    </div>
  );
}

export default TicketList;
