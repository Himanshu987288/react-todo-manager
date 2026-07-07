import { useState } from "react";
import { FaPlus, FaSearch } from "react-icons/fa";
import { toast } from "react-hot-toast";

function TodoForm({
  todos,
  setTodos,
  search,
  setSearch,
}) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleAdd = () => {
    const trimmedTask = task.trim();

    if (trimmedTask === "") {
      toast.error("Please enter a task!");
      return;
    }

    const alreadyExists = todos.some(
      (todo) =>
        todo.text.toLowerCase() === trimmedTask.toLowerCase()
    );

    if (alreadyExists) {
      toast.error("Task already exists!");
      return;
    }

    setTodos([
      ...todos,
      {
        text: trimmedTask,
        completed: false,
        priority,
      },
    ]);

    toast.success("Todo Added Successfully 🎉");

    setTask("");
    setPriority("Medium");
  };

  return (
    <div className="todo-form">

      {/* Task Input */}
      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleAdd();
          }
        }}
      />

      {/* Priority */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="High">🔴 High</option>
        <option value="Medium">🟡 Medium</option>
        <option value="Low">🟢 Low</option>
      </select>

      {/* Add Button */}
      <button onClick={handleAdd}>
        <FaPlus />
        Add
      </button>

      {/* Search */}
      <div className="search-box">
        <FaSearch />

        <input
          type="text"
          placeholder="Search todo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

    </div>
  );
}

export default TodoForm;