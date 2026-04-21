import { useParams, useNavigate, Navigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import { useState, useEffect } from "react";
import styles from "../App.module.css";

function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { todos, updateTodo, deleteTodo } = useTodos();

  const [value, setValue] = useState("");

  const todo = todos.find((todo) => todo.id == id);

  useEffect(() => {
    if (todo) {
      setValue(todo.title);
    }
  }, [todo]);

  if (!todos.length) {
    return <div>Загрузка...</div>;
  }

  if (!todo) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className={styles.app}>
      <button onClick={() => navigate(-1)}>← Назад</button>

      <h2>Задача</h2>

      <input
        className={styles.input}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button
        className={styles.addButton}
        onClick={() => updateTodo(todo.id, value)}
      >
        Сохранить
      </button>

      <button
        className={styles.deleteButton}
        onClick={() => {
          deleteTodo(todo.id);
          navigate("/");
        }}
      >
        Удалить
      </button>
    </div>
  );
}

export default TaskPage;
