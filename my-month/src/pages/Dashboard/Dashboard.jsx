import { useEffect, useState } from "react";

import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";

import { useAuth } from "../../context/AuthContext";
import { getGoals } from "../../services/goals";

import styles from "./Dashboard.module.css";

function Dashboard() {
  const { user } = useAuth();

  const [goals, setGoals] = useState([]);

  useEffect(() => {
    if (!user) return;

    getGoals(user.uid)
      .then(setGoals)
      .catch(console.error);
  }, [user]);

  const completed = goals.filter(
    (goal) =>
      Number(goal.current) >= Number(goal.target)
  ).length;

  const progress = goals.length
    ? Math.round(
        goals.reduce((sum, goal) => {
          const target = Number(goal.target) || 1;
          const current = Number(goal.current) || 0;

          return (
            sum +
            Math.min(current / target, 1)
          );
        }, 0) /
          goals.length *
          100
      )
    : 0;

  return (
    <div className={styles.layout}>
      <Sidebar />

      <main className={styles.main}>
        <Header />

        <section className={styles.content}>
          <span className={styles.label}>
            DASHBOARD
          </span>

          <h1>
            Твой месяц.
            <br />
            Твои достижения.
          </h1>

          <p className={styles.subtitle}>
            Следи за своими целями и
            превращай планы в результат.
          </p>

          <div className={styles.cards}>
            <div>
              <span>ЦЕЛИ</span>
              <strong>{goals.length}</strong>
              <p>создано</p>
            </div>

            <div>
              <span>ВЫПОЛНЕНО</span>
              <strong>{completed}</strong>
              <p>целей</p>
            </div>

            <div>
              <span>ПРОГРЕСС</span>
              <strong>{progress}%</strong>
              <p>месяца</p>
            </div>
          </div>

          <div className={styles.progress}>
            <div>
              <span>Общий прогресс</span>
              <strong>{progress}%</strong>
            </div>

            <div className={styles.bar}>
              <div
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;