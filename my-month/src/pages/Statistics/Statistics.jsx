import ProgressBar from "../../components/ProgressBar/ProgressBar";
import StatCard from "../../components/StatCard/StatCard";

import styles from "./Statistics.module.css";

const monthKey = (date) =>
  `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;

const formatMonth = (date) => {
  const value =
    date.toLocaleDateString(
      "ru-RU",
      {
        month: "long",
        year: "numeric",
      }
    );

  return (
    value.charAt(0).toUpperCase() +
    value.slice(1)
  );
};

function Statistics({
  currentMonth,
  goals,
  onChooseMonth,
  records,
}) {
  const currentKey =
    monthKey(currentMonth);

  const monthRecords = Object.entries(
    records
  )
    .filter(([date]) =>
      date.startsWith(currentKey)
    )
    .map(([date, record]) => ({
      date,
      record,
    }));

  const completedActions =
    monthRecords.reduce(
      (sum, { record }) =>
        sum +
        (record.actions || []).filter(
          (action) =>
            action.completed
        ).length,
      0
    );

  const activeDays =
    monthRecords.filter(
      ({ record }) =>
        (record.actions || []).some(
          (action) =>
            action.completed
        )
    ).length;

  const completedByGoal =
    goals.map((goal) => ({
      ...goal,

      completed:
        monthRecords.reduce(
          (sum, { record }) =>
            sum +
            (record.actions || [])
              .filter(
                (action) =>
                  action.goalId ===
                    goal.id &&
                  action.completed
              ).length,
          0
        ),
    }));

  const totalTarget =
    goals.reduce(
      (sum, goal) =>
        sum +
        (Number(goal.target) || 0),
      0
    );

  const completedGoals =
    completedByGoal.filter(
      (goal) =>
        goal.completed >=
        Number(goal.target)
    );

  const average = activeDays
    ? (
        completedActions /
        activeDays
      )
        .toFixed(1)
        .replace(".", ",")
    : "0";

  const history = Array.from(
    { length: 4 },
    (_, index) => {
      const date = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() -
          index,
        1
      );

      const prefix =
        monthKey(date);

      const actions =
        Object.entries(records)
          .filter(([key]) =>
            key.startsWith(prefix)
          )
          .reduce(
            (sum, [, record]) =>
              sum +
              (record.actions || [])
                .filter(
                  (action) =>
                    action.completed
                ).length,
            0
          );

      return {
        date,
        key: prefix,
        actions,
      };
    }
  );

  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div>
          <span
            className={styles.eyebrow}
          >
            ДВИЖЕНИЕ К РЕЗУЛЬТАТУ
          </span>

          <h1>Статистика</h1>
        </div>

        <p>
          {formatMonth(currentMonth)}:
          твой месяц в цифрах.
        </p>
      </section>

      <ProgressBar
        completed={completedActions}
        target={totalTarget}
      />

      <section className={styles.summary}>
        <div
          className={styles.sectionHeader}
        >
          <span>ОБЩАЯ СТАТИСТИКА</span>

          <h2>
            Как проходит твой месяц
          </h2>
        </div>

        <div className={styles.cards}>
          <StatCard
            icon="✓"
            value={completedActions}
            label="выполнено действий"
          />

          <StatCard
            icon="◉"
            value={activeDays}
            label="активных дней"
          />

          <StatCard
            icon="↗"
            value={average}
            label="действия в день"
          />
        </div>
      </section>

      <div className={styles.grid}>
        <section className={styles.goalSection}>
          <div
            className={
              styles.sectionHeader
            }
          >
            <span>ПРОГРЕСС</span>

            <h2>
              Статистика по целям
            </h2>
          </div>

          <div className={styles.goals}>
            {completedByGoal.map(
              (goal) => {
                const target =
                  Number(
                    goal.target
                  ) || 1;

                const percent =
                  Math.min(
                    100,
                    Math.round(
                      (goal.completed /
                        target) *
                        100
                    )
                  );

                return (
                  <article
                    className={
                      styles.goal
                    }
                    key={goal.id}
                  >
                    <div
                      className={
                        styles.goalTop
                      }
                    >
                      <div>
                        <h3>
                          {
                            goal.title
                          }
                        </h3>

                        <p>
                          {
                            goal.description
                          }
                        </p>
                      </div>

                      <strong>
                        {percent}%
                      </strong>
                    </div>

                    <div
                      className={
                        styles.track
                      }
                    >
                      <div
                        className={
                          styles.fill
                        }
                        style={{
                          width: `${percent}%`,
                        }}
                      />
                    </div>

                    <span
                      className={
                        styles.count
                      }
                    >
                      {goal.completed} /{" "}
                      {target}
                    </span>
                  </article>
                );
              }
            )}
          </div>
        </section>

        <aside className={styles.side}>
          <div
            className={
              styles.sectionHeader
            }
          >
            <span>ДОСТИЖЕНИЯ</span>

            <h2>
              Выполненные цели
            </h2>
          </div>

          <div
            className={
              styles.completed
            }
          >
            {completedGoals.length >
            0 ? (
              completedGoals.map(
                (goal) => (
                  <div
                    className={
                      styles.completedGoal
                    }
                    key={goal.id}
                  >
                    <span>✓</span>

                    {goal.title}
                  </div>
                )
              )
            ) : (
              <p>
                Выполненные цели
                появятся здесь после
                достижения месячного
                плана.
              </p>
            )}
          </div>

          <div
            className={
              styles.sectionHeader
            }
          >
            <span>АРХИВ</span>

            <h2>
              История месяцев
            </h2>
          </div>

          <div
            className={
              styles.history
            }
          >
            {history.map(
              (month) => (
                <button
                  type="button"
                  key={month.key}
                  className={
                    month.key ===
                    currentKey
                      ? `${styles.month} ${styles.current}`
                      : styles.month
                  }
                  onClick={() =>
                    onChooseMonth(
                      month.date
                    )
                  }
                >
                  <span>
                    {formatMonth(
                      month.date
                    )}
                  </span>

                  <small>
                    {month.actions}{" "}
                    действий
                  </small>
                </button>
              )
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Statistics;