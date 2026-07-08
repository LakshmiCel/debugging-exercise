import TodoList from "./components/TodoList";

function App() {
  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1>My To-Do List</h1>
      <TodoList />
    </div>
  );
}

export default App;
