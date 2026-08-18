import styles from "./GoalCard.module.css";

function GoalCard({ goal, onEdit, onDelete }) {
  const target = Number(goal.target) || 0;
  const current = Number(goal.current) || 0;

  const percent =
    target > 0
      ? Math.min(Math.round((current / target) * 100), 100)
      : 0;

  const completed = current >= target;

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span className={styles.category}>
          {goal.category || "Другое"}
        </span>

        {completed && (
          <span className={styles.done}>
            ✓ Выполнено
          </span>
        )}
      </div>

      <h3>{goal.title}</h3>

      {goal.description && (
        <p className={styles.description}>
          {goal.description}
        </p>
      )}

      <div className={styles.progressInfo}>
        <strong>
          {current} / {target}
        </strong>

        <span>{percent}%</span>
      </div>

      <div className={styles.progress}>
        <div
          className={styles.progressValue}
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className={styles.bottom}>
        <span>
          {goal.unit || "раз"}
        </span>

        <div className={styles.actions}>
          <button onClick={() => onEdit(goal)}>
            Изменить
          </button>

          <button
            className={styles.delete}
            onClick={() => onDelete(goal.id)}
          >
            Удалить
          </button>
        </div>
      </div>
    </article>
  );
}

export default GoalCard;