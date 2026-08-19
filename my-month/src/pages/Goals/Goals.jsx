import { useEffect, useState } from "react";

import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import GoalCard from "../../components/GoalCard/GoalCard";
import GoalForm from "../../components/GoalForm/GoalForm";

import { useAuth } from "../../context/AuthContext";

import {
  getGoals,
  addGoal,
  updateGoal,
  deleteGoal,
} from "../../services/goals";

import styles from "./Goals.module.css";

function Goals() {
  const { user } = useAuth();

  const [goals, setGoals] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // ЗАГРУЗКА ЦЕЛЕЙ
  // =========================

  const loadGoals = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError("");

      const data = await getGoals(user.uid);

      setGoals(data);
    } catch (err) {
      console.error("Ошибка загрузки целей:", err);

      setError("Не удалось загрузить цели.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGoals();
  }, [user]);

  // =========================
  // СОЗДАНИЕ / РЕДАКТИРОВАНИЕ
  // =========================

  const handleGoalSubmit = async (data) => {
    if (!user) return;

    try {
      setError("");

      if (editingGoal) {
        // Редактирование
        await updateGoal(editingGoal.id, data);
      } else {
        // Создание
        await addGoal(data, user.uid);
      }

      // Обновляем список
      await loadGoals();

      // Закрываем форму
      setShowForm(false);
      setEditingGoal(null);
    } catch (err) {
      console.error("Ошибка сохранения цели:", err);

      throw err;
    }
  };

  // =========================
  // УДАЛЕНИЕ
  // =========================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Удалить эту цель?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteGoal(id);

      setGoals((prev) =>
        prev.filter((goal) => goal.id !== id)
      );
    } catch (err) {
      console.error("Ошибка удаления:", err);

      setError("Не удалось удалить цель.");
    }
  };

  // =========================
  // РЕДАКТИРОВАНИЕ
  // =========================

  const handleEdit = (goal) => {
    setEditingGoal(goal);
    setShowForm(true);
  };

  // =========================
  // ЗАКРЫТИЕ ФОРМЫ
  // =========================

  const handleClose = () => {
    setShowForm(false);
    setEditingGoal(null);
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div className={styles.layout}>
      <Sidebar />

      <main className={styles.main}>
        <Header />

        <section className={styles.content}>

          {/* HEADER */}

          <div className={styles.heading}>
            <div>
              <span className={styles.eyebrow}>
                MY MONTH · GOALS
              </span>

              <h1>
                Цели месяца
              </h1>

              <p>
                Маленькие шаги сегодня —
                большие результаты завтра.
              </p>
            </div>

            <button
              type="button"
              className={styles.add}
              onClick={() => {
                setEditingGoal(null);
                setShowForm(true);
              }}
            >
              <span>+</span>
              Новая цель
            </button>
          </div>

          {/* ERROR */}

          {error && (
            <div className={styles.error}>
              {error}
            </div>
          )}

          {/* LOADING */}

          {loading ? (
            <div className={styles.empty}>
              <div className={styles.loader} />

              <p>
                Загружаем твои цели...
              </p>
            </div>
          ) : goals.length === 0 ? (

            /* EMPTY */

            <div className={styles.empty}>
              <div className={styles.emptyIcon}>
                ✦
              </div>

              <span className={styles.emptySmall}>
                YOUR MONTH
              </span>

              <h2>
                Пока нет целей
              </h2>

              <p>
                Создай первую цель и начни
                свой месяц.
              </p>

              <button
                type="button"
                onClick={() => {
                  setEditingGoal(null);
                  setShowForm(true);
                }}
              >
                Создать первую цель →
              </button>
            </div>

          ) : (

            /* GOALS */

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

        {/* FORM */}

        {showForm && (
          <GoalForm
            goal={editingGoal}
            onClose={handleClose}
            onSubmit={handleGoalSubmit}
          />
        )}
      </main>
    </div>
  );
}

export default Goals;