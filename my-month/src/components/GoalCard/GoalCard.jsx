import styles from "./GoalCard.module.css";

const categoryNames = {
  books: "Книги",
  sport: "Спорт",
  study: "Учёба",
  money: "Деньги",
  habits: "Привычки",
  personal: "Личное",
  other: "Другое",
};

const categoryIcons = {
  books: "📚",
  sport: "🏃",
  study: "📖",
  money: "₽",
  habits: "✦",
  personal: "○",
  other: "✧",
};

function GoalCard({ goal, onEdit, onDelete }) {
  const target = Number(goal.target) || 0;
  const current = Number(goal.current) || 0;

  const percent =
    target > 0
      ? Math.min(
          Math.round((current / target) * 100),
          100
        )
      : 0;

  const completed =
    target > 0 && current >= target;

  const category =
    categoryNames[goal.category] || "Другое";

  const icon =
    categoryIcons[goal.category] || "✧";

  return (
    <article
      className={`${styles.card} ${
        completed ? styles.completed : ""
      }`}
    >
      {/* TOP */}

      <div className={styles.top}>
        <div className={styles.category}>
          <span className={styles.categoryIcon}>
            {icon}
          </span>

          <span>
            {category}
          </span>
        </div>

        {completed && (
          <div className={styles.done}>
            <span>✓</span>
            Выполнено
          </div>
        )}
      </div>

      {/* CONTENT */}

      <div className={styles.content}>
        <h3>
          {goal.title}
        </h3>

        {goal.description && (
          <p className={styles.description}>
            {goal.description}
          </p>
        )}
      </div>

      {/* PROGRESS */}

      <div className={styles.progressSection}>
        <div className={styles.progressInfo}>
          <div>
            <span className={styles.progressLabel}>
              ПРОГРЕСС
            </span>

            <strong>
              {current}
              <small>
                {" "}
                / {target}
              </small>
            </strong>
          </div>

          <span className={styles.percent}>
            {percent}%
          </span>
        </div>

        <div className={styles.progress}>
          <div
            className={styles.progressValue}
            style={{
              width: `${percent}%`,
            }}
          />
        </div>
      </div>

      {/* BOTTOM */}

      <div className={styles.bottom}>
        <span className={styles.unit}>
          {goal.unit || "раз"}
        </span>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.editButton}
            onClick={() => onEdit(goal)}
            aria-label="Изменить цель"
          >
            <span>↗</span>
            Изменить
          </button>

          <button
            type="button"
            className={styles.deleteButton}
            onClick={() => onDelete(goal.id)}
            aria-label="Удалить цель"
          >
            Удалить
          </button>
        </div>
      </div>
    </article>
  );
}

export default GoalCard;