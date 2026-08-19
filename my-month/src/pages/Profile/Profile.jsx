import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import styles from "./Profile.module.css";

function Profile() {
  const { user, logout } = useAuth();

  const [name, setName] = useState(
    user?.displayName || ""
  );

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = () => {
    console.log("Новое имя:", name);
  };

  const avatarLetter = name
    ? name.charAt(0).toUpperCase()
    : "M";

  return (
    <main className={styles.profilePage}>
      <div className={styles.decorOne} />
      <div className={styles.decorTwo} />

      <section className={styles.profileCard}>
        {/* TOP */}

        <div className={styles.top}>
          <span className={styles.eyebrow}>
            MY MONTH · PROFILE
          </span>

          <div className={styles.avatar}>
            {avatarLetter}
          </div>

          <h1>
            {name
              ? `Привет, ${name}.`
              : "Мой профиль."}
          </h1>

          <p className={styles.description}>
            Управляй своим аккаунтом и продолжай
            строить свой месяц.
          </p>
        </div>

        {/* ACCOUNT INFO */}

        <div className={styles.infoCard}>
          <div className={styles.infoHeader}>
            <div>
              <span className={styles.infoLabel}>
                ACCOUNT
              </span>

              <h2>Информация об аккаунте</h2>
            </div>

            <span className={styles.status}>
              <span />
              Активен
            </span>
          </div>

          <div className={styles.emailBlock}>
            <span>Email</span>

            <strong>
              {user?.email || "Email не указан"}
            </strong>
          </div>
        </div>

        {/* FORM */}

        <div className={styles.formSection}>
          <div className={styles.sectionTitle}>
            <span>01</span>

            <div>
              <h2>Личные данные</h2>

              <p>
                Измени имя, которое будет отображаться
                в твоём аккаунте.
              </p>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="name">
              Имя
            </label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="Введите имя"
            />
          </div>

          <button
            type="button"
            className={styles.saveButton}
            onClick={handleSave}
          >
            <span>Сохранить изменения</span>
            <span className={styles.arrow}>→</span>
          </button>
        </div>

        {/* LOGOUT */}

        <div className={styles.logoutSection}>
          <div>
            <span className={styles.logoutLabel}>
              SESSION
            </span>

            <h2>Хочешь выйти?</h2>

            <p>
              Ты сможешь снова войти в аккаунт
              в любое время.
            </p>
          </div>

          <button
            type="button"
            className={styles.logoutButton}
            onClick={handleLogout}
          >
            Выйти из аккаунта
          </button>
        </div>

        {/* FOOTER */}

        <div className={styles.footer}>
          <span>MY MONTH</span>

          <span>
            Сделай этот месяц своим.
          </span>
        </div>
      </section>
    </main>
  );
}

export default Profile;