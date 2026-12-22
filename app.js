const form=document.querySelector("#chatForm");
const input=document.querySelector("#messageInput");
const messages=document.querySelector("#messages");
const clearBtn=document.querySelector("#clearBtn");
// Paste your deployed Cloudflare Worker URL here after deployment.
const API_URL="PASTE_CLOUDFLARE_WORKER_URL_HERE";
let history=[];
let busy=false;
function addMessage(text,kind){const row=document.createElement("div");row.className="message "+kind;if(kind==="bot"){const avatar=document.createElement("span");avatar.className="avatar";avatar.textContent="V";row.append(avatar)}const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=text;row.append(bubble);messages.append(row);messages.scrollTop=messages.scrollHeight}
function setBusy(value){busy=value;input.disabled=value;form.querySelector("button").disabled=value;form.querySelector("button").textContent=value?"...":"إرسال ➤"}
form.addEventListener("submit",async e=>{e.preventDefault();const text=input.value.trim();if(!text||busy)return;addMessage(text,"user");history.push({role:"user",text});history=history.slice(-12);input.value="";if(API_URL.includes("PASTE_CLOUDFLARE")){addMessage("واجهة المحادثة جاهزة، وباقي خطوة نشر الخادم وإضافة رابطه هنا. اتبع التعليمات في README.","bot");return}setBusy(true);try{const res=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:history})});const data=await res.json();if(!res.ok)throw new Error(data.error||"تعذر الاتصال بالخادم.");const reply=data.reply||"ما وصلني رد نصي.";history.push({role:"model",text:reply});history=history.slice(-12);addMessage(reply,"bot")}catch(err){addMessage("صار خطأ بالاتصال: "+err.message,"bot")}finally{setBusy(false);input.focus()}});
clearBtn.addEventListener("click",()=>{history=[];messages.replaceChildren();addMessage("أهلاً فيك من جديد! 💜 شو حابب نحكي اليوم؟","bot");input.focus()});