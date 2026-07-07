
import "./App.css";
import { useState, useEffect } from "react";

import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });

  // Load Todos
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save Todos
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Save Theme
  useEffect(() => {
    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  // Delete Todo
  const deleteTodo = (indexToDelete) => {
    const updatedTodos = todos.filter(
      (_, index) => index !== indexToDelete
    );

    setTodos(updatedTodos);
  };

  // Clear Completed
  const clearCompleted = () => {
    const updatedTodos = todos.filter(
      (todo) => !todo.completed
    );

    setTodos(updatedTodos);
  };

  // Search + Filter
  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.text
      .toLowerCase()
      .includes(search.toLowerCase());

    if (filter === "completed") {
      return matchesSearch && todo.completed;
    }

    if (filter === "pending") {
      return matchesSearch && !todo.completed;
    }

    return matchesSearch;
  });

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const pendingCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      <Header />

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Counters */}
      <div className="counter">
        <span>📋 Total : {todos.length}</span>
        <span>✅ Completed : {completedCount}</span>
        <span>⏳ Pending : {pendingCount}</span>
      </div>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("completed")}>
          Completed
        </button>

        <button onClick={() => setFilter("pending")}>
          Pending
        </button>

        <button onClick={clearCompleted}>
          Clear Completed
        </button>
      </div>

      {/* Add + Search */}
      <TodoForm
        todos={todos}
        setTodos={setTodos}
        search={search}
        setSearch={setSearch}
      />

      {/* Todo List */}
      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        editingIndex={editingIndex}
        setEditingIndex={setEditingIndex}
        editText={editText}
        setEditText={setEditText}
        setTodos={setTodos}
      />
    </div>
  );
}

export default App;