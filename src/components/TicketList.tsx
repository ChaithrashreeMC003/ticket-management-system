import TicketCard from './TicketCard';
import './TicketList.css';
import { Ticket } from '../types';

interface TicketListProps {
  tickets: Ticket[];
}

function TicketList({ tickets }: TicketListProps) {
  return (
    <div className="ticket-list">
      {tickets.length === 0 && <p className="ticket-list__empty">No tickets match your filters.</p>}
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
