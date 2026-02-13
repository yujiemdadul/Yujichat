import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { ref, onValue, update, onDisconnect }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

onAuthStateChanged(auth, user => {
  if (!user) { location="index.html"; return; }

  const myRef = ref(db,"users/"+user.uid);
  update(myRef,{status:"online"});
  onDisconnect(myRef).update({status:"offline"});

  const usersRef = ref(db,"users");

  onValue(usersRef, snap=>{
    userList.innerHTML="";

    snap.forEach(c=>{
      if(c.key === user.uid) return; // 👉 নিজের নাম লুকানো

      const d = c.val();
      const li = document.createElement("li");

      li.innerHTML = `
      <div style="padding:8px; border-bottom:1px solid #ddd; cursor:pointer">
        <b>${d.username}</b>
        ${d.status==="online"?"🟢":"⚪"}
        <br><small>${d.lastMessage || ""}</small>
      </div>
      `;

      // 🔥 সবচেয়ে গুরুত্বপূর্ণ লাইন (Error FIX)
      li.onclick = () => {
        location = 
        `chat.html?uid=${c.key}&name=${encodeURIComponent(d.username)}`;
      };

      userList.appendChild(li);
    });
  });
});

logoutBtn.onclick = () => {
  signOut(auth).then(()=>location="index.html");
};