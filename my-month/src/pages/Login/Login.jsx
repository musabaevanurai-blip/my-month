 import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import styles from "./Login.module.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      setError("Заполни все поля");
      return;
    }

    try {
      setError("");
      setLoading(true);

      await login(email, password);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      setError("Неверный email или пароль");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>

      <div className={styles.backgroundShapeOne} />
      <div className={styles.backgroundShapeTwo} />

      <section className={styles.card}>

        <div className={styles.logo}>
          <span>M</span>
        </div>

        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            MY MONTH
          </p>

          <h1>
            С возвращением
          </h1>

          <p>
            Войди в свой аккаунт и продолжи
            работать над своим месяцем.
          </p>
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >

          {error && (
            <div className={styles.error}>
              {error}
            </div>
          )}

          <div className={styles.field}>
            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
            />
          </div>

          <div className={styles.field}>
            <div className={styles.labelRow}>
              <label htmlFor="password">
                Пароль
              </label>
            </div>

            <div className={styles.passwordWrapper}>
              <input
                id="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Введите пароль"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
              />

              <button
                type="button"
                className={styles.showPassword}
                onClick={() =>
                  setShowPassword(
                    (previous) => !previous
                  )
                }
              >
                {showPassword ? "Скрыть" : "Показать"}
              </button>
            </div>
          </div>

          <button
            className={styles.submit}
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Входим..."
              : "Войти"}
          </button>

        </form>

        <div className={styles.divider}>
          <span />
          <p>или</p>
          <span />
        </div>

        <p className={styles.bottomText}>
          Ещё нет аккаунта?{" "}
          <Link to="/register">
            Создать аккаунт
          </Link>
        </p>

      </section>

      <div className={styles.quote}>
        <span>✦</span>
        Маленькие шаги создают большой месяц.
      </div>

    </main>
  );
}

export default Login;