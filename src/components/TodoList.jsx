import TodoItem from "./TodoItem";

function TodoList({
  todos,
  deleteTodo,
  editingIndex,
  setEditingIndex,
  editText,
  setEditText,
  setTodos,
}) {
  return (
    <div>
      {todos.map((todo, index) => (
        <TodoItem
          key={index}
          task={todo}
          index={index}
          deleteTodo={deleteTodo}
          editingIndex={editingIndex}
          setEditingIndex={setEditingIndex}
          editText={editText}
          setEditText={setEditText}
          todos={todos}
          setTodos={setTodos}
        />
      ))}
    </div>
  );
}

export default TodoList;