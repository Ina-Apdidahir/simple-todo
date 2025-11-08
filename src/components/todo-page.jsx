
import React, { useState, useEffect } from "react";
import TodoInput from "./todo-input";
import TodoList from "./todo-list";

export default function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("todos"));
    if (stored) setTodos(stored);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

const handleAddOrUpdate = () => {
  if (!input.trim()) return;

  const isDuplicate = todos.some(
    (todo) => todo.text.toLowerCase() === input.trim().toLowerCase()
  );

  if (isDuplicate && !editId) {
    alert("Todo already exists!");
    return;
  }

  if (editId) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === editId ? { ...todo, text: input.trim() } : todo
      )
    );
    setEditId(null);
  } else {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: input.trim(), completed: false },
    ]);
  }

  setInput("");
};


  const handleDelete = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  const handleEdit = (id) => {
    const todo = todos.find((t) => t.id === id);
    setInput(todo.text);
    setEditId(id);
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="todo-container">
      <div className="title">
        <svg
          className="todo-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17 2H20C20.5523 2 21 2.44772 21 3V21C21 21.5523 20.5523 22 20 22H4C3.44772 22 3 21.5523 3 21V3C3 2.44772 3.44772 2 4 2H7V0H9V2H15V0H17V2ZM17 4V6H15V4H9V6H7V4H5V20H19V4H17ZM7 8H17V10H7V8ZM7 12H17V14H7V12Z"></path>
        </svg>
        <h1>Todo List</h1>
      </div>

      <TodoInput
        input={input}
        setInput={setInput}
        handleAddOrUpdate={handleAddOrUpdate}
        editId={editId}
      />

      <TodoList
        todos={todos}
        toggleComplete={toggleComplete}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />

      {todos.length === 0 && (
        <p className="no-todos">No todos yet. Add one above!</p>
      )}
    </div>
  );
}
