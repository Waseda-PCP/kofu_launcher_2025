import { Link } from "react-router";
import "./App.css";

function App() {

  return (
    <main className="container">

      <h1>Kofu Launcher 2025</h1>

      <ul>

        <li><Link to="/launch">Launch</Link></li>
        <li><Link to="/settings">Settings</Link></li>

      </ul>

    </main>
  );
}

export default App;
