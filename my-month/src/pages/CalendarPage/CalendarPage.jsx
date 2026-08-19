import Calendar from "../../components/Calendar/Calendar";

import styles from "./CalendarPage.module.css";

function CalendarPage({
  currentMonth,
  getDayRecord,
  goals,
  onCloseDay,
  onNavigateMonth,
  onOpenDay,
  onSaveNote,
  onSelectCurrentMonth,
  onToggleAction,
  selectedDate,
}) {
  const selected = selectedDate
    ? new Date(
        `${selectedDate}T12:00:00`
      )
    : null;

  const record = selectedDate
    ? getDayRecord(selectedDate)
    : null;

  const title = selected?.toLocaleDateString(
    "ru-RU",
    {
      day: "numeric",
      month: "long",
    }
  );

  const weekday =
    selected?.toLocaleDateString(
      "ru-RU",
      {
        weekday: "long",
      }
    );

  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div>
          <span className={styles.eyebrow}>
            ПЛАН НА КАЖДЫЙ ДЕНЬ
          </span>

          <h1>Мой календарь</h1>
        </div>

        <p>
          Отмечай выполненное, следи
          за привычками и оставляй
          заметки для себя.
        </p>
      </section>

      <div className={styles.layout}>
        <Calendar
          currentMonth={currentMonth}
          getDayRecord={getDayRecord}
          onNavigateMonth={
            onNavigateMonth
          }
          onOpenDay={onOpenDay}
          onSelectCurrentMonth={
            onSelectCurrentMonth
          }
          selectedDate={selectedDate}
        />

        <aside
          className={
            record
              ? styles.dayPanel
              : `${styles.dayPanel} ${styles.empty}`
          }
        >
          {!record ? (
            <>
              <div className={styles.symbol}>
                ✦
              </div>

              <h2>
                Выберите день
              </h2>

              <p>
                Здесь появятся действия
                и заметка выбранного дня.
              </p>
            </>
          ) : (
            <>
              <header
                className={
                  styles.panelHeader
                }
              >
                <div>
                  <span
                    className={
                      styles.panelLabel
                    }
                  >
                    ВЫБРАННЫЙ ДЕНЬ
                  </span>

                  <h2>{title}</h2>

                  <p>{weekday}</p>
                </div>

                <button
                  type="button"
                  className={
                    styles.close
                  }
                  onClick={
                    onCloseDay
                  }
                >
                  ×
                </button>
              </header>

              <span
                className={
                  styles.sectionLabel
                }
              >
                Действия
              </span>

              <div
                className={
                  styles.actions
                }
              >
                {record.actions.map(
                  (action) => {
                    const goal =
                      goals.find(
                        (item) =>
                          item.id ===
                          action.goalId
                      );

                    return (
                      <label
                        className={
                          action.completed
                            ? `${styles.action} ${styles.actionDone}`
                            : styles.action
                        }
                        key={action.id}
                      >
                        <input
                          type="checkbox"
                          checked={
                            action.completed
                          }
                          onChange={() =>
                            onToggleAction(
                              selectedDate,
                              action.id
                            )
                          }
                        />

                        <span>
                          {action.label}
                        </span>

                        <i
                          style={{
                            background:
                              goal?.color ||
                              "#292521",
                          }}
                        />
                      </label>
                    );
                  }
                )}
              </div>

              <label
                className={
                  styles.sectionLabel
                }
                htmlFor="daily-note"
              >
                Заметка
              </label>

              <textarea
                id="daily-note"
                className={
                  styles.note
                }
                value={
                  record.note || ""
                }
                placeholder="Что было важного сегодня?"
                onChange={(event) =>
                  onSaveNote(
                    selectedDate,
                    event.target.value
                  )
                }
              />

              <p
                className={
                  styles.status
                }
              >
                ✓ Сохраняется автоматически
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export default CalendarPage;