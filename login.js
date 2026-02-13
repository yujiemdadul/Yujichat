import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const loginBtn = document.getElementById("loginBtn");
const forgotBtn = document.getElementById("forgotBtn");
const email = document.getElementById("email");
const password = document.getElementById("password");
const toast = document.getElementById("toast");

function showToast(msg){
  toast.innerText = msg;
  toast.className = "show";
  setTimeout(()=>toast.className="",3000);
}

loginBtn.onclick = () => {
  const mail = email.value.trim();
  const pass = password.value.trim();
  if(!mail || !pass){ showToast("Fill all fields!"); return; }

  signInWithEmailAndPassword(auth,mail,pass)
    .then(()=> location="users.html")
    .catch(err=> showToast(err.message));
};

forgotBtn.onclick = () => {
  const mail = email.value.trim();
  if(!mail){ showToast("Enter your email!"); return; }
  sendPasswordResetEmail(auth,mail)
    .then(()=> showToast("Check your email 📬"))
    .catch(err=> showToast(err.message));
};