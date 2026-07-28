import './App.css';
import TicketList from './components/TicketList';
import './components/TicketCard.css';

function App() {
  return (
    <div className="App">
      <main>
        <h1>Ticket Management System</h1>
        <TicketList />
      </main>
    </div>
  );
}

export default App;
