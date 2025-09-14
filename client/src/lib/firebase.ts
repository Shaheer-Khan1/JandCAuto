import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDMvGXyjZDRC9RIPd7POTjurK3W6ctaeyM",
  authDomain: "autoshop-4d255.firebaseapp.com",
  projectId: "autoshop-4d255",
  storageBucket: "autoshop-4d255.firebasestorage.app",
  appId: "1:707054891085:web:b160de3c4fa1fdc8786c04",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
