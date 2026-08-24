import TodoApp from "./components/TodoApp";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>My To-Do App</h1>
        <p>Manage your daily tasks easily.</p>
      </header>
      <main className="main-content">
        <TodoApp />
      </main>
      <footer className="footer">Made with React.js</footer>
    </div>
  );
}

export default App;