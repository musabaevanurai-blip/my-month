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

/*
 * Получить все дни пользователя
 */
export const getDays = async (userId) => {
  const daysRef = collection(
    db,
    "dailyEntries"
  );

  const q = query(
    daysRef,
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

/*
 * Добавить день
 */
export const addDay = async (
  day,
  userId
) => {
  const daysRef = collection(
    db,
    "dailyEntries"
  );

  const newDay = {
    ...day,
    userId,
    createdAt: serverTimestamp(),
  };

  const result = await addDoc(
    daysRef,
    newDay
  );

  return result.id;
};

/*
 * Изменить день
 */
export const updateDay = async (
  dayId,
  data
) => {
  const dayRef = doc(
    db,
    "dailyEntries",
    dayId
  );

  await updateDoc(dayRef, data);
};

/*
 * Удалить день
 */
export const deleteDay = async (
  dayId
) => {
  const dayRef = doc(
    db,
    "dailyEntries",
    dayId
  );

  await deleteDoc(dayRef);
};