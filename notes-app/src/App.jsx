import NotesApp from "./components/NotesApp";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>My Notes App</h1>
        <p>Create and manage your notes.</p>
      </header>
      <main className="main-content">
        <NotesApp />
      </main>
      <footer className="footer">Made with React.js</footer>
    </div>
  );
}

export default App;