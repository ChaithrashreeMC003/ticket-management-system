import { render, screen, waitFor } from '@testing-library/react';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders ticket management system heading', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      } as Response)
    ) as jest.Mock;

    render(<App />);
    const headingElement = screen.getByText(/Ticket Management System/i);
    expect(headingElement).toBeInTheDocument();
  });

  it('displays loading state initially', () => {
    global.fetch = jest.fn(() =>
      new Promise(() => {}) // Never resolves
    ) as jest.Mock;

    render(<App />);
    expect(screen.getByText(/Loading tickets/i)).toBeInTheDocument();
  });

  it('fetches and displays tickets successfully', async () => {
    const mockTickets = [
      {
        ticketId: 'TCK-1024',
        title: 'Test Ticket',
        description: 'Test Description',
        priority: 'High',
        status: 'Open',
        assignedTo: 'John Doe',
      },
    ];

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockTickets),
      } as Response)
    ) as jest.Mock;

    render(<App />);

    await waitFor(() => {
      expect(screen.queryByText(/Loading tickets/i)).not.toBeInTheDocument();
    });

    expect(screen.getByText(/TCK-1024/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Ticket/i)).toBeInTheDocument();
  });

  it('displays error message when fetch fails', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        status: 500,
      } as Response)
    ) as jest.Mock;

    render(<App />);

    await waitFor(() => {
      expect(screen.queryByText(/Loading tickets/i)).not.toBeInTheDocument();
    });

    expect(screen.getByText(/Unable to load tickets/i)).toBeInTheDocument();
  });

  it('displays empty state when no tickets are available', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      } as Response)
    ) as jest.Mock;

    render(<App />);

    await waitFor(() => {
      expect(screen.queryByText(/Loading tickets/i)).not.toBeInTheDocument();
    });

    expect(screen.getByText(/No tickets found/i)).toBeInTheDocument();
  });
});
