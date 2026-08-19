import { NavLink } from "react-router-dom";

import styles from "./Sidebar.module.css";

function Sidebar() {
  const links = [
    {
      path: "/dashboard",
      label: "Главная",
      icon: "⌂",
    },
    {
      path: "/goals",
      label: "Мои цели",
      icon: "○",
    },
    {
      path: "/calendar",
      label: "Календарь",
      icon: "□",
    },
    {
      path: "/statistics",
      label: "Статистика",
      icon: "◒",
    },
    {
      path: "/profile",
      label: "Профиль",
      icon: "♙",
    },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.title}>
        Мой месяц
      </div>

      <nav>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              isActive
                ? `${styles.link} ${styles.active}`
                : styles.link
            }
          >
            <span>{link.icon}</span>

            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.bottom}>
        <span>MY MONTH</span>

        <p>
          Твой месяц. Твои правила.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;