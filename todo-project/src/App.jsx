import React, { useState } from "react";
import "./app.css";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: trimmed, completed: false }
    ]);
    setInput("");
  };

  const toggleCompleted = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="todo-container">
      <h2>Todo List</h2>
      <div className="todo-input-container">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new task"
          onKeyDown={e => {
            if (e.key === "Enter") addTodo();
          }}
          className="todo-input"
        />
        <button onClick={addTodo} className="todo-add-button">
          Add
        </button>
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li
            key={todo.id}
            className={`todo-item ${todo.completed ? "completed" : ""}`}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleCompleted(todo.id)}
              style={{ marginRight: 10 }}
            />
            <span className="todo-text">{todo.text}</span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="todo-delete-button"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div className="todo-footer">
        <span>{activeCount} task{activeCount !== 1 ? "s" : ""} left</span>
        <button
          onClick={clearCompleted}
          disabled={todos.filter(todo => todo.completed).length === 0}
          className="todo-clear-button"
        >
          Clear Completed
        </button>
      </div>
    </div>
  );
}

export default TodoList;
