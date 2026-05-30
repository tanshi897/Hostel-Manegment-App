import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyC5CEdRS0r7SvakFBlA_4-_98yU89_S8qc",
  authDomain: "hostel-management-app-ee5af.firebaseapp.com",
  projectId: "hostel-management-app-ee5af",
  storageBucket: "hostel-management-app-ee5af.firebasestorage.app",
  messagingSenderId: "140623197961",
  appId: "1:140623197961:web:33d0b85eaa6dae2b4285d8",
};

const app = initializeApp(firebaseConfig);

export default app;