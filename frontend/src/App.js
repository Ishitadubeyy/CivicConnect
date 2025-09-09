import logo from './logo.svg';
import './App.css';
import CitizenLogin from "./Components/CitizenLogin"
import AuthorityDashboard from './Components/AuthorityDashboard';
import ComplaintTracker from './Components/ComplaintTracker';
import ComplaintSubmission from './Components/ComplaintSubmission';
import LeaderboardBadges from './Components/LeaderboardBadges';

function App() {
  return (
    <div className="App">
      <CitizenLogin />
      <AuthorityDashboard />
      <ComplaintTracker />
      <ComplaintSubmission />
      <LeaderboardBadges />
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
