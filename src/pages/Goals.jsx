import { useEffect, useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import GoalCard from "../components/GoalCard";
import GoalForm from "../components/GoalForm";

// import { useAuth } from "../context/AuthContext";

import {
  getGoals,
  deleteGoal,
} from "../services/goals";

import styles from "./Goals.module.css";

function Goals() {
  const { user } = useAuth();

  const [goals, setGoals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadGoals = async () => {
    if (!user) return;

    try {
      setLoading(true);

      const data = await getGoals(user.uid);

      setGoals(data);
    } catch (err) {
      console.error(err);
      setError("Не удалось загрузить цели.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGoals();
  }, [user]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Удалить эту цель?"
    );

    if (!confirmed) return;

    try {
      await deleteGoal(id);

      setGoals((prev) =>
        prev.filter((goal) => goal.id !== id)
      );
    } catch (err) {
      console.error(err);
      setError("Не удалось удалить цель.");
    }
  };

  const handleEdit = (goal) => {
    setEditingGoal(goal);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingGoal(null);
  };

  return (
    <div className={styles.layout}>
      <Sidebar />

      <main className={styles.main}>
        <Header />

        <section className={styles.content}>
          <div className={styles.heading}>
            <div>
              <span>МОИ ЦЕЛИ</span>

              <h1>Цели месяца</h1>

              <p>
                Маленькие шаги сегодня —
                большие результаты завтра.
              </p>
            </div>

            <button
              className={styles.add}
              onClick={() => {
                setEditingGoal(null);
                setShowForm(true);
              }}
            >
              + Новая цель
            </button>
          </div>

          {error && (
            <div className={styles.error}>
              {error}
            </div>
          )}

          {loading ? (
            <div className={styles.empty}>
              Загружаем твои цели...
            </div>
          ) : goals.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyIcon}>
                +
              </div>

              <h2>
                Пока нет целей
              </h2>

              <p>
                Создай первую цель и начни
                свой месяц.
              </p>

              <button
                onClick={() => setShowForm(true)}
              >
                Создать первую цель
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {goals.map((goal) => (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>

        {showForm && (
          <GoalForm
            goal={editingGoal}
            onClose={handleClose}
            onSaved={loadGoals}
          />
        )}
      </main>
    </div>
  );
}

export default Goals;