import { useEffect, useState } from "react";

import styles from "./GoalForm.module.css";

function GoalForm({
  goal = null,
  onSubmit,
  onClose,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("personal");
  const [target, setTarget] = useState("");
  const [unit, setUnit] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (goal) {
      setTitle(goal.title || "");
      setDescription(goal.description || "");
      setCategory(goal.category || "personal");
      setTarget(goal.target || "");
      setUnit(goal.unit || "");
    } else {
      setTitle("");
      setDescription("");
      setCategory("personal");
      setTarget("");
      setUnit("");
    }

    setError("");
  }, [goal]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("Введите название цели");
      return;
    }

    if (!target || Number(target) <= 0) {
      setError("Введите правильное значение цели");
      return;
    }

    try {
      setError("");
      setLoading(true);

      await onSubmit({
        ...(goal?.id && {
          id: goal.id,
        }),

        title: title.trim(),

        description: description.trim(),

        category,

        target: Number(target),

        unit: unit.trim(),
      });

      onClose();
    } catch (error) {
      console.error(error);

      setError(
        "Не удалось сохранить цель. Попробуйте ещё раз."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <form
        className={styles.form}
        onSubmit={handleSubmit}
      >
        {/* HEADER */}

        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              MY MONTH · GOALS
            </span>

            <h2 className={styles.title}>
              {goal
                ? "Измени свою цель."
                : "Новая цель."}
            </h2>

            <p className={styles.subtitle}>
              {goal
                ? "Внеси изменения и продолжай двигаться вперёд."
                : "Определи, чего хочешь достичь в этом месяце."}
            </p>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* ERROR */}

        {error && (
          <div className={styles.error}>
            <span>!</span>
            {error}
          </div>
        )}

        {/* TITLE */}

        <div className={styles.field}>
          <label htmlFor="goal-title">
            Название цели
          </label>

          <input
            id="goal-title"
            type="text"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
            placeholder="Например: Прочитать 4 книги"
            autoFocus
          />
        </div>

        {/* DESCRIPTION */}

        <div className={styles.field}>
          <label htmlFor="goal-description">
            Описание
          </label>

          <textarea
            id="goal-description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder="Что именно ты хочешь сделать?"
            rows={3}
          />
        </div>

        {/* CATEGORY */}

        <div className={styles.field}>
          <label htmlFor="goal-category">
            Категория
          </label>

          <select
            id="goal-category"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >
            <option value="books">
              📚 Книги
            </option>

            <option value="sport">
              🏃 Спорт
            </option>

            <option value="study">
              📖 Учёба
            </option>

            <option value="money">
              💰 Деньги
            </option>

            <option value="habits">
              🌱 Привычки
            </option>

            <option value="personal">
              ✦ Личное
            </option>

            <option value="other">
              ○ Другое
            </option>
          </select>
        </div>

        {/* TARGET + UNIT */}

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="goal-target">
              Цель
            </label>

            <input
              id="goal-target"
              type="number"
              min="1"
              value={target}
              onChange={(event) =>
                setTarget(event.target.value)
              }
              placeholder="4"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="goal-unit">
              Единица
            </label>

            <input
              id="goal-unit"
              type="text"
              value={unit}
              onChange={(event) =>
                setUnit(event.target.value)
              }
              placeholder="книги"
            />
          </div>
        </div>

        {/* ACTIONS */}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
            disabled={loading}
          >
            Отмена
          </button>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading
              ? "Сохраняем..."
              : goal
                ? "Сохранить изменения →"
                : "Добавить цель →"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default GoalForm;