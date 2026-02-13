import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCLNkLKRn3f1EZJx2qfABmoFeRrDW7S2ws",
  authDomain: "weebchat-9bdac.firebaseapp.com",
  databaseURL: "https://weebchat-9bdac-default-rtdb.firebaseio.com",
  projectId: "weebchat-9bdac",
  storageBucket: "weebchat-9bdac.firebasestorage.app",
  messagingSenderId: "522128818928",
  appId: "1:522128818928:web:fa0727dadaec003f7ab835"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);