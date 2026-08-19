function actionWord(count) {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  if (
    lastTwoDigits >= 11 &&
    lastTwoDigits <= 14
  ) {
    return "действий";
  }

  if (lastDigit === 1) {
    return "действие";
  }

  if (
    lastDigit >= 2 &&
    lastDigit <= 4
  ) {
    return "действия";
  }

  return "действий";
}

function ProgressBar({
  completed,
  target,
}) {
  const value = target
    ? Math.min(
        100,
        Math.round(
          (completed / target) * 100
        )
      )
    : 0;

  const copy =
    target === 0
      ? "Создай цели и начни отмечать свой прогресс"
      : completed >= target
      ? completed > target
        ? `Месячный план выполнен — на ${
            completed - target
          } ${actionWord(
            completed - target
          )} больше плана`
        : "Месячная цель выполнена ✦"
      : `${completed} из ${target} действий уже выполнено`;

  return (
    <section
      className="progress-card"
      aria-label="Общий прогресс"
    >
      <div>
        <h2>Прогресс за месяц</h2>

        <p>{copy}</p>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${value}%`,
            }}
          />
        </div>
      </div>

      <div className="progress-value">
        {value}%
      </div>
    </section>
  );
}

export default ProgressBar;