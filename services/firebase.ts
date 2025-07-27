import { initializeApp } from "firebase/app";

// TODO: Replace the following with your app's Firebase project configuration.
// You can find this in your Firebase console under project settings.
const firebaseConfig = {
  apiKey: "AIzaSyBz0OjpqyL4SN3QjFKieNdhOP6_scAcqkY",
  authDomain: "maulana-38450.firebaseapp.com",
  projectId: "maulana-38450",
  storageBucket: "maulana-38450.firebasestorage.app",
  messagingSenderId: "3199761841",
  appId: "1:3199761841:web:da90388de9e345e0331190",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;
