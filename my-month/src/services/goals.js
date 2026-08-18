import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";

// Получить цели пользователя
export const getGoals = async (userId) => {
  const goalsRef = collection(db, "goals");

  const q = query(
    goalsRef,
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

// Добавить цель
export const addGoal = async (goal, userId) => {
  const goalsRef = collection(db, "goals");

  const newGoal = {
    ...goal,
    userId,
    current: 0,
    createdAt: serverTimestamp(),
  };

  const result = await addDoc(goalsRef, newGoal);

  return result.id;
};

// Изменить цель
export const updateGoal = async (goalId, data) => {
  const goalRef = doc(db, "goals", goalId);

  await updateDoc(goalRef, data);
};

// Удалить цель
export const deleteGoal = async (goalId) => {
  const goalRef = doc(db, "goals", goalId);

  await deleteDoc(goalRef);
};