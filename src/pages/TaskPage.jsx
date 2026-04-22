import { useParams, useNavigate, Navigate } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import { useState, useEffect } from "react";
import styles from "../App.module.css";
import { TODOS_URL } from "../api/api";

function TaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [value, setValue] = useState("");
  const [todo, setTodo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const { updateTodo, deleteTodo } = useTodos();

  useEffect(() => {
    const loadTodo = async () => {
      try {
        const res = await fetch(`${TODOS_URL}/${id}`);

        if (!res.ok) {
          throw new Error("Not Found");
        }
        const data = await res.json();
        setTodo(data);
        setValue(data.title);
      } catch (err) {
        setError(err.message);
        setTodo(null);
      } finally {
        setIsLoading(false);
      }
    };
    loadTodo();
  }, [id]);

  return (
    <div className={styles.app}>
      {isLoading ? (
        <div>Загрузка...</div>
      ) : error || !todo ? (
        <Navigate to="/404" replace />
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}

export default TaskPage;
