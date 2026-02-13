import { auth, db } from "./firebase.js";
import { ref, push, onValue, update }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const p = new URLSearchParams(location.search);
const toUid = p.get("uid");
const toName = p.get("name");

const chatHeader = document.getElementById("chatHeader");
const messages = document.getElementById("messages");
const send = document.getElementById("send");
const msg = document.getElementById("msg");

chatHeader.innerText = toName || "Chat";

auth.onAuthStateChanged(user => {
  if (!user) { location="index.html"; return; }

  if (!toUid) {
    alert("Chat user missing!");
    location="users.html";
    return;
  }

  const chatId = [user.uid, toUid].sort().join("_");
  const msgRef = ref(db, "messages/"+chatId);

  onValue(msgRef, snap=>{
    messages.innerHTML="";

    snap.forEach(c=>{
      const m = c.val();
      const div = document.createElement("div");

      div.style.margin="5px 0";
      div.style.padding="8px";
      div.style.borderRadius="8px";

      if(m.sender === user.uid){
        div.style.background="#dcf8c6";
        div.style.textAlign="right";
      } else {
        div.style.background="#ffffff";
      }

      div.innerText = m.text;
      messages.appendChild(div);
    });

    messages.scrollTop = messages.scrollHeight;
  });

  send.onclick = () => {
    const text = msg.value.trim();
    if(!text) return;

    push(msgRef,{
      text:text,
      sender:user.uid,
      time:Date.now()
    });

    update(ref(db,"users/"+toUid),{ lastMessage:text });
    msg.value="";
  };
});