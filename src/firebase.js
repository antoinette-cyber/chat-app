// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDt75tQhs2mc_9_QghuJ7jY6exXsXeNG0I",
  authDomain: "my-chat-app-a8b79.firebaseapp.com",
  projectId: "my-chat-app-a8b79",
  storageBucket: "my-chat-app-a8b79.firebasestorage.app",
  messagingSenderId: "545975774084",
  appId: "1:545975774084:web:19344a5df4022ccca60bd1",
  measurementId: "G-GMM7Z8QXVE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
