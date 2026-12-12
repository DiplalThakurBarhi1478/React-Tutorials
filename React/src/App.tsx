
import { useState } from "react";

import type { Todo } from "./types";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/todolist";

import "./App.css";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Add a new task
  function addTodo(title: string) {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: title,
      completed: false,
    };

    setTodos((previousTodos) => [
      ...previousTodos,
      newTodo,
    ]);
  }

  // Toggle task completion
  function toggleTodo(id: string) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }

  // Delete a task
  function deleteTodo(id: string) {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  }

  // Calculate task statistics
  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;

  const remainingCount = todos.length - completedCount;

  return (
    <main className="container">

      <h1>My Todo List</h1>
      <p>Organize your day, one task at a time.</p>

      <div className="stats">
        <span>Total: {todos.length}</span>
        <span>Completed: {completedCount}</span>
        <span>Remaining: {remainingCount}</span>
      </div>

      <TodoForm onAdd={addTodo} />

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />

    </main>
  );
}

export default App;
