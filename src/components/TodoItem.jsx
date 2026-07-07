import { motion } from "framer-motion";

function TodoItem({
  task,
  index,
  deleteTodo,
  editingIndex,
  setEditingIndex,
  editText,
  setEditText,
  todos,
  setTodos,
}) {

  const saveEdit = () => {
    const updatedTodos = [...todos];

    updatedTodos[index] = {
      ...task,
      text: editText,
    };

    setTodos(updatedTodos);

    setEditingIndex(null);
    setEditText("");
  };

  const toggleComplete = () => {
    const updatedTodos = [...todos];

    updatedTodos[index] = {
      ...task,
      completed: !task.completed,
    };

    setTodos(updatedTodos);
  };

  return (
    <motion.div
      className="todo-item"
      whileHover={{
        scale: 1.02,
        y: -4,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        duration: 0.2,
      }}
    >
      {editingIndex === index ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={toggleComplete}
          />

          <span
            className={`priority ${(task.priority || "Medium").toLowerCase()}`}
          >
            {task.priority || "Medium"}
          </span>

          <span
            style={{
              textDecoration: task.completed
                ? "line-through"
                : "none",
              opacity: task.completed ? 0.6 : 1,
            }}
          >
            {task.text}
          </span>
        </>
      )}

      {editingIndex === index ? (
        <button onClick={saveEdit}>
          Save
        </button>
      ) : (
        <button
          onClick={() => {
            setEditingIndex(index);
            setEditText(task.text);
          }}
        >
          Edit
        </button>
      )}

      <button onClick={() => deleteTodo(index)}>
        Delete
      </button>
    </motion.div>
  );
}

export default TodoItem;