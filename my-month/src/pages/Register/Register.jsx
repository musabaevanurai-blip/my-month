import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import styles from "./Register.module.css";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setError("Заполни все поля");
      return;
    }

    if (password.length < 6) {
      setError(
        "Пароль должен содержать минимум 6 символов"
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }

    try {
      setError("");
      setLoading(true);

      await register(email, password, name);

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      if (
        error.code ===
        "auth/email-already-in-use"
      ) {
        setError(
          "Этот email уже зарегистрирован"
        );
      } else if (
        error.code === "auth/invalid-email"
      ) {
        setError("Введите корректный email");
      } else if (
        error.code === "auth/weak-password"
      ) {
        setError("Пароль слишком простой");
      } else {
        setError(
          "Не удалось создать аккаунт. Попробуйте ещё раз."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>

      <div className={styles.shapeOne} />
      <div className={styles.shapeTwo} />

      <section className={styles.card}>

        <div className={styles.logo}>
          <span>M</span>
        </div>

        <div className={styles.heading}>

          <p className={styles.eyebrow}>
            MY MONTH
          </p>

          <h1>
            Начни свой месяц
          </h1>

          <p>
            Создай аккаунт и преврати планы
            в реальные достижения.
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
            <label htmlFor="name">
              Имя
            </label>

            <input
              id="name"
              type="text"
              placeholder="Как тебя зовут?"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
            />
          </div>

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
            <label htmlFor="password">
              Пароль
            </label>

            <div className={styles.passwordWrapper}>

              <input
                id="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Минимум 6 символов"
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
                {showPassword
                  ? "Скрыть"
                  : "Показать"}
              </button>

            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="confirmPassword">
              Повторите пароль
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Повторите пароль"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(
                  event.target.value
                )
              }
            />
          </div>

          <button
            className={styles.submit}
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Создаём аккаунт..."
              : "Создать аккаунт"}
          </button>

        </form>

        <div className={styles.divider}>
          <span />
          <p>или</p>
          <span />
        </div>

        <p className={styles.bottomText}>
          Уже есть аккаунт?{" "}
          <Link to="/login">
            Войти
          </Link>
        </p>

      </section>

      <div className={styles.quote}>
        <span>✦</span>
        Этот месяц может стать твоим лучшим.
      </div>

    </main>
  );
}

export default Register;