import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ticket management system heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/Ticket Management System/i);
  expect(headingElement).toBeInTheDocument();
});
