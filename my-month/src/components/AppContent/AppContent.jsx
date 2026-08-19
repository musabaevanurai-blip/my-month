import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";

import CalendarPage from "../../pages/CalendarPage/CalendarPage";
import Statistics from "../../pages/Statistics/Statistics";

import { useAuth } from "../../context/AuthContext";

import { getGoals } from "../../services/goals";
import {
  getDays,
  addDay,
  updateDay,
} from "../../services/days";

import styles from "./AppContent.module.css";

function AppContent() {
  const { user } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();

  const [currentMonth, setCurrentMonth] = useState(
    () => new Date()
  );

  const [goals, setGoals] = useState([]);
  const [records, setRecords] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [loading, setLoading] = useState(true);

  /*
   * Загружаем цели и записи пользователя
   */
  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      try {
        setLoading(true);

        const [goalsData, daysData] =
          await Promise.all([
            getGoals(user.uid),
            getDays(user.uid),
          ]);

        setGoals(goalsData);

        const formattedRecords = {};

        daysData.forEach((day) => {
          formattedRecords[day.date] = day;
        });

        setRecords(formattedRecords);
      } catch (error) {
        console.error(
          "Ошибка загрузки календаря:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user]);

  /*
   * Создаём пустую запись дня
   */
  const createRecord = (dateKey) => {
    return {
      date: dateKey,
      note: "",
      actions: goals.map((goal) => ({
        id: goal.id,
        goalId: goal.id,
        label: goal.title,
        completed: false,
      })),
    };
  };

  /*
   * Получить запись дня
   */
  const getDayRecord = (dateKey) => {
    if (records[dateKey]) {
      return records[dateKey];
    }

    return createRecord(dateKey);
  };

  /*
   * Сохранение записи в Firebase
   */
  const saveRecord = async (dateKey, record) => {
    try {
      const existing = records[dateKey];

      if (existing?.id) {
        await updateDay(existing.id, {
          date: record.date,
          note: record.note,
          actions: record.actions,
        });

        setRecords((previous) => ({
          ...previous,
          [dateKey]: {
            ...record,
            id: existing.id,
          },
        }));
      } else {
        const id = await addDay(
          {
            date: record.date,
            note: record.note,
            actions: record.actions,
          },
          user.uid
        );

        setRecords((previous) => ({
          ...previous,
          [dateKey]: {
            ...record,
            id,
          },
        }));
      }
    } catch (error) {
      console.error(
        "Ошибка сохранения дня:",
        error
      );
    }
  };

  /*
   * Отметить действие
   */
  const toggleAction = async (
    dateKey,
    actionId
  ) => {
    const currentRecord =
      getDayRecord(dateKey);

    const updatedRecord = {
      ...currentRecord,

      actions: currentRecord.actions.map(
        (action) =>
          action.id === actionId
            ? {
                ...action,
                completed:
                  !action.completed,
              }
            : action
      ),
    };

    await saveRecord(
      dateKey,
      updatedRecord
    );
  };

  /*
   * Сохранить заметку
   */
  const saveNote = async (
    dateKey,
    note
  ) => {
    const currentRecord =
      getDayRecord(dateKey);

    const updatedRecord = {
      ...currentRecord,
      note,
    };

    await saveRecord(
      dateKey,
      updatedRecord
    );
  };

  /*
   * Открыть день
   */
  const openDay = (date) => {
    const key = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${String(
      date.getDate()
    ).padStart(2, "0")}`;

    setSelectedDate(key);
  };

  /*
   * Переключение месяца
   */
  const navigateMonth = (amount) => {
    setCurrentMonth(
      (date) =>
        new Date(
          date.getFullYear(),
          date.getMonth() + amount,
          1
        )
    );

    setSelectedDate(null);
  };

  /*
   * Вернуться к текущему месяцу
   */
  const selectCurrentMonth = () => {
    setCurrentMonth(new Date());
    setSelectedDate(null);
  };

  /*
   * Переход из статистики к месяцу
   */
  const goToMonth = (date) => {
    setCurrentMonth(
      new Date(
        date.getFullYear(),
        date.getMonth(),
        1
      )
    );

    setSelectedDate(null);

    navigate("/calendar");
  };

  const isCalendar =
    location.pathname === "/calendar";

  const isStatistics =
    location.pathname === "/statistics";

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.loadingLogo}>
          M
        </div>

        <h2>my month</h2>

        <p>
          Загружаем твой месяц...
        </p>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.main}>
        <Header />

        <main className={styles.content}>
          {isCalendar && (
            <CalendarPage
              currentMonth={currentMonth}
              getDayRecord={getDayRecord}
              goals={goals}
              onCloseDay={() =>
                setSelectedDate(null)
              }
              onNavigateMonth={
                navigateMonth
              }
              onOpenDay={openDay}
              onSaveNote={saveNote}
              onSelectCurrentMonth={
                selectCurrentMonth
              }
              onToggleAction={
                toggleAction
              }
              selectedDate={selectedDate}
            />
          )}

          {isStatistics && (
            <Statistics
              currentMonth={currentMonth}
              goals={goals}
              records={records}
              onChooseMonth={goToMonth}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default AppContent;