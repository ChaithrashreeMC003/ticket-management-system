import { Ticket } from '../types';

interface TicketCardProps {
  ticketId: Ticket['ticketId'];
  title: Ticket['title'];
  description: Ticket['description'];
  priority: Ticket['priority'];
  status: Ticket['status'];
  assignedTo: Ticket['assignedTo'];
}

function TicketCard({ ticketId, title, description, priority, status, assignedTo }: TicketCardProps) {
  const prioritySlug = priority.toLowerCase().replace(/\s+/g, '-');
  const statusSlug = status.toLowerCase().replace(/\s+/g, '-');

  return (
    <article className="ticket-card" aria-label={`Ticket ${ticketId}`}>
      <header className="ticket-card__header">
        <p className="ticket-card__id">Ticket ID: {ticketId}</p>
        <h2 className="ticket-card__title">{title}</h2>
      </header>

      <section className="ticket-card__body" aria-label="Ticket details">
        <p className="ticket-card__description">{description}</p>

        <dl className="ticket-card__meta">
          <div className="ticket-card__meta-row">
            <dt>Priority</dt>
            <dd>
              <span className={`ticket-card__badge ticket-card__badge--priority-${prioritySlug}`}>
                {priority}
              </span>
            </dd>
          </div>
          <div className="ticket-card__meta-row">
            <dt>Status</dt>
            <dd>
              <span className={`ticket-card__badge ticket-card__badge--status-${statusSlug}`}>
                {status}
              </span>
            </dd>
          </div>
          <div className="ticket-card__meta-row">
            <dt>Assigned To</dt>
            <dd>{assignedTo}</dd>
          </div>
        </dl>
      </section>
    </article>
  );
}

export default TicketCard;
