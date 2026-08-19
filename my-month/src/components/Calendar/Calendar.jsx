import DayCard from "../DayCard/DayCard";

import styles from "./Calendar.module.css";

const weekdays = [
  "Пн",
  "Вт",
  "Ср",
  "Чт",
  "Пт",
  "Сб",
  "Вс",
];

function getCalendarDays(month) {
  const firstDay = new Date(
    month.getFullYear(),
    month.getMonth(),
    1
  );

  const offset =
    (firstDay.getDay() + 6) % 7;

  const start = new Date(
    month.getFullYear(),
    month.getMonth(),
    1 - offset
  );

  return Array.from(
    { length: 42 },
    (_, index) => {
      const day = new Date(start);

      day.setDate(
        start.getDate() + index
      );

      return day;
    }
  );
}

function Calendar({
  currentMonth,
  getDayRecord,
  onNavigateMonth,
  onOpenDay,
  onSelectCurrentMonth,
  selectedDate,
}) {
  const days =
    getCalendarDays(currentMonth);

  const title =
    currentMonth.toLocaleDateString(
      "ru-RU",
      {
        month: "long",
        year: "numeric",
      }
    );

  const formattedTitle =
    title.charAt(0).toUpperCase() +
    title.slice(1);

  return (
    <section
      className={styles.calendar}
      aria-label="Календарь"
    >
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>
            MY MONTH
          </span>

          <h2>{formattedTitle}</h2>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.today}
            onClick={
              onSelectCurrentMonth
            }
          >
            Сегодня
          </button>

          <button
            type="button"
            className={styles.arrow}
            onClick={() =>
              onNavigateMonth(-1)
            }
          >
            ←
          </button>

          <button
            type="button"
            className={styles.arrow}
            onClick={() =>
              onNavigateMonth(1)
            }
          >
            →
          </button>
        </div>
      </header>

      <div className={styles.weekdays}>
        {weekdays.map((day) => (
          <span key={day}>
            {day}
          </span>
        ))}
      </div>

      <div className={styles.grid}>
        {days.map((date) => {
          const key = `${date.getFullYear()}-${String(
            date.getMonth() + 1
          ).padStart(2, "0")}-${String(
            date.getDate()
          ).padStart(2, "0")}`;

          return (
            <DayCard
              key={key}
              date={date}
              isCurrentMonth={
                date.getMonth() ===
                currentMonth.getMonth()
              }
              isSelected={
                key === selectedDate
              }
              onOpen={onOpenDay}
              record={getDayRecord(key)}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Calendar;