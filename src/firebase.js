import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyACzm8If8iyPQvMKIMrYZx5gLeq0ax9Lz0",
  authDomain: "iot-v3nc.firebaseapp.com",
  projectId: "iot-v3nc",
  storageBucket: "iot-v3nc.firebasestorage.app",
  messagingSenderId: "229289457795",
  appId: "1:229289457795:web:250092690740c8f52e83b6"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
