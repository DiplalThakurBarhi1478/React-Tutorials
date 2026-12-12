
import type { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="todo-item">

      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      <span className={todo.completed ? "completed" : ""}>
        {todo.title}
      </span>

      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>

    </div>
  );
}

export default TodoItem;
