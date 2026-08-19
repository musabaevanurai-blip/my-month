import { useNavigate } from "react-router-dom";

import styles from "./Home.module.css";

function Home() {
  const navigate = useNavigate();

  return (
    <main className={styles.home}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span>M</span>
          my month
        </div>

        <button
          onClick={() => navigate("/login")}
        >
          Войти
        </button>
      </header>

      <section className={styles.hero}>
        <div className={styles.badge}>
          PERSONAL MONTH PLANNER
        </div>

        <h1>
          Сделай этот
          <br />
          месяц <i>своим.</i>
        </h1>

        <p>
          Ставь цели, отмечай каждый день,
          следи за прогрессом и смотри,
          чего ты достиг.
        </p>

        <div className={styles.buttons}>
          <button
            className={styles.primary}
            onClick={() => navigate("/register")}
          >
            Начать бесплатно →
          </button>

          <button
            className={styles.secondary}
            onClick={() => navigate("/login")}
          >
            Уже есть аккаунт
          </button>
        </div>
      </section>

      <section className={styles.features}>
        <div>
          <strong>01</strong>
          <h3>Цели</h3>
          <p>
            Создавай цели на каждый месяц
            и наблюдай за своим прогрессом.
          </p>
        </div>

        <div>
          <strong>02</strong>
          <h3>Календарь</h3>
          <p>
            Отмечай свои действия
            каждый день.
          </p>
        </div>

        <div>
          <strong>03</strong>
          <h3>Статистика</h3>
          <p>
            Смотри, насколько продуктивным
            был твой месяц.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Home;