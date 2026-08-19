import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import styles from "./Header.module.css";

function Header() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const userName =
    user?.displayName ||
    user?.email?.split("@")[0] ||
    "User";

  const avatarLetter =
    userName.charAt(0).toUpperCase();

  return (
    <header className={styles.header}>
      {/* BRAND */}

      <div
        className={styles.brand}
        onClick={() => navigate("/dashboard")}
      >
        <div className={styles.logo}>
          <span>M</span>
        </div>

        <div className={styles.brandText}>
          <strong>my month</strong>

          <span>
            personal planner
          </span>
        </div>
      </div>

      {/* RIGHT */}

      <div className={styles.right}>
        <div className={styles.date}>
          <span>MY MONTH</span>

          <strong>
            {new Date().toLocaleDateString(
              "ru-RU",
              {
                month: "long",
                year: "numeric",
              }
            )}
          </strong>
        </div>

        <div className={styles.divider} />

        <button
          type="button"
          className={styles.profile}
          onClick={() => navigate("/profile")}
        >
          <div className={styles.avatar}>
            {avatarLetter}
          </div>

          <div className={styles.userInfo}>
            <strong>{userName}</strong>

            <span>
              Мой профиль
            </span>
          </div>

          <span className={styles.arrow}>
            →
          </span>
        </button>
      </div>
    </header>
  );
}

export default Header;