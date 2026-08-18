import { useNavigate } from "react-router-dom";

// import { useAuth } from "../context/AuthContext";

import styles from "./Header.module.css";

function Header() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.logo}>M</div>

        <div>
          <strong>my month</strong>
          <span>personal planner</span>
        </div>
      </div>

      <div className={styles.user}>
        <div className={styles.avatar}>
          {user?.email?.[0]?.toUpperCase() || "U"}
        </div>

        <button onClick={() => navigate("/profile")}>
          Профиль
        </button>
      </div>
    </header>
  );
}

export default Header;