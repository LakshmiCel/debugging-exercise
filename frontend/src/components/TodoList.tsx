import { useEffect, useState } from "react";
import {
  fetchTodos,
  createTodo,
  toggleTodo,
  deleteTodo,
  searchTodosApi,
  getStats,
  clearCompletedApi,
  Todo,
} from "../api";

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Todo[] | null>(null);
  const [stats, setStats] = useState<{
    total: number;
    completed: number;
    pending: number;
  } | null>(null);

  useEffect(() => {
    const loadTodos = async () => {
      const data = await fetchTodos();
      setTodos(data);
    };
    const loadStats = async () => {
      const data = await getStats();
      setStats(data);
    };
    loadStats();
    loadTodos();
  }, []);

  // useEffect(() => {
  //   const loadStats = async () => {
  //     const data = await getStats();
  //     setStats(data);
  //   };
  //   loadStats();
  // }, [todos]);

  const handleSearch = async () => {
    try {
      if (!searchQuery.trim()) {
        setSearchResults(null);
        return;
      }
      const results = await searchTodosApi(searchQuery);
      setSearchResults(results);
    } catch (error) {
      console.log("Error at handle search");
    }
  };

  const handleAdd = async () => {
    try {
      if (!newTitle.trim()) return;
      await createTodo(newTitle);
      setNewTitle("");
      const data = await fetchTodos();
      setTodos(data);
    } catch (error) {
      console.log("Error at adding todo");
    }
  };

  const handleToggle = async (id: number) => {
    try {
      const updated = await toggleTodo(id);

      const todo = todos.find((t) => t.id === id);
      if (todo) {
        todo.isCompleted = updated.isCompleted;
      }
      const data = await fetchTodos();
      setTodos(data);
    } catch (error) {
      console.log("Error at toggling todo");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTodo(id);
      const data = await fetchTodos();
      setTodos(data);
    } catch (error) {
      console.log("Error at delete todo");
    }
  };

  const handleClearCompleted = async () => {
    try {
      const completedIds = todos.filter((t) => t.isCompleted).map((t) => t.id);
      await clearCompletedApi(completedIds);
      const data = await fetchTodos();
      setTodos(data);
    } catch (error) {
      console.log("Error at clear completed todo");
    }
  };

  const displayedTodos = searchResults ?? todos;

  return (
    <div>
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a new task..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            handleSearch();
          }}
          placeholder="Search tasks..."
        />
      </div>

      {stats && (
        <div
          style={{ marginBottom: "1rem", fontSize: "0.9rem", color: "#666" }}
        >
          Total: {stats.total} | Completed: {stats.completed} | Pending:{" "}
          {stats.pending}
        </div>
      )}

      {/* {displayedTodos.length === 0 && <p>No tasks yet.</p>} */}

      <ul>
        {displayedTodos?.length > 0 ? (
          displayedTodos.map((todo, index) => (
            <li key={index}>
              <span
                style={{
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                  marginRight: "1rem",
                }}
              >
                {todo.title}
              </span>
              <button onClick={()=>handleToggle(todo.id)}>Toggle</button>
              <button onClick={()=>handleDelete(todo.id)}>Delete</button>
            </li>
          ))
        ) : (
          <p>No tasks yet.</p>
        )}
      </ul>

      {stats && stats.completed > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <button onClick={handleClearCompleted}>Clear Completed</button>
        </div>
      )}
    </div>
  );
};

export default TodoList;
