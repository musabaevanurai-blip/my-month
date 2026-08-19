import styles from "./DayCard.module.css";

function DayCard({
  date,
  isCurrentMonth,
  isSelected,
  record,
  onOpen,
}) {
  const completed =
    record?.actions?.filter(
      (action) => action.completed
    ).length ?? 0;

  const total =
    record?.actions?.length ?? 0;

  const isComplete =
    total > 0 &&
    completed === total;

  const today = new Date();

  const isToday =
    date.toDateString() ===
    today.toDateString();

  const classNames = [
    styles.day,
    !isCurrentMonth &&
      styles.outside,
    isSelected &&
      styles.selected,
    isToday &&
      styles.today,
    completed > 0 &&
      styles.progress,
    isComplete &&
      styles.complete,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classNames}
      disabled={!isCurrentMonth}
      onClick={() =>
        onOpen(date)
      }
    >
      <span className={styles.number}>
        {date.getDate()}
      </span>

      {completed > 0 && (
        <span
          className={styles.progressInfo}
        >
          <span
            className={styles.dot}
          />

          {completed}/{total}
        </span>
      )}
    </button>
  );
}

export default DayCard;