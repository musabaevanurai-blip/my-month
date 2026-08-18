import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import {
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "./firebase";

// Регистрация пользователя
export const registerUser = async (email, password, name) => {
  const result = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  const user = result.user;

  // Создаём профиль пользователя в Firestore
  await setDoc(doc(db, "users", user.uid), {
    name: name,
    email: email,
    createdAt: serverTimestamp(),
  });

  return user;
};

// Вход
export const loginUser = async (email, password) => {
  const result = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return result.user;
};

// Выход
export const logoutUser = async () => {
  await signOut(auth);
};