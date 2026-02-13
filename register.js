import { auth, db } from "./firebase.js";

import { createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { ref, set } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const registerBtn = document.getElementById("registerBtn");
const toast = document.getElementById("toast");

function showToast(msg) {
  toast.innerText = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

registerBtn.onclick = async () => {

  const name = username.value.trim();
  const mail = email.value.trim();
  const pass = password.value.trim();

  if (!name || !mail || !pass) {
    showToast("Fill all fields");
    return;
  }

  if(pass.length < 6){
    showToast("Password min 6 chars");
    return;
  }

  try {

    const cred = await createUserWithEmailAndPassword(auth, mail, pass);
    const uid = cred.user.uid;

    // ✅ users.html compatible data format
    await set(ref(db, "users/" + uid), {
      name: name,              // ⚠️ username → name (important)
      email: mail,
      photo: "",
      createdAt: Date.now()
    });

    showToast("Registration successful");

    setTimeout(()=>{
      location = "index.html";
    }, 1200);

  } catch (e) {
    showToast(e.message);
  }

};