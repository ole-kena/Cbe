const DEMO_PIN = "123456";
const DEMO_ACCOUNT = "1000629293071";
const SENDER = {name:"Alex Demo", account:"1********3071"};
const RECIPIENT = {name:"Taylor Demo", account:"1*******0615"};
let amount = 0, remark = "", lastReceipt = "", history = [];
const screens = ["loginScreen","homeScreen","transferScreen","confirmScreen","pinScreen","successScreen","historyScreen"];
const titles = {loginScreen:"Welcome",homeScreen:"Home",transferScreen:"Sample Transfer",confirmScreen:"Confirmation",pinScreen:"PIN Confirmation",successScreen:"Demo Result",historyScreen:"Transactions"};
const $ = id => document.getElementById(id);
function show(id){screens.forEach(s=>$(s).classList.toggle("active",s===id));$("pageTitle").textContent=titles[id]||"SamplePay";$("topbar").classList.toggle("visible",!["loginScreen","homeScreen"].includes(id));$("backBtn").style.visibility=["homeScreen","loginScreen"].includes(id)?"hidden":"visible";}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300);}
function fmt(n){return Number(n).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});}
$("loginBtn").onclick=()=>{if($("loginPin").value!==DEMO_PIN)return toast("Demo PIN is 123456");show("homeScreen");};
$("loginPin").addEventListener("keydown",e=>{if(e.key==="Enter")$("loginBtn").click();});
$("homeBtn").onclick=()=>show("homeScreen");
$("backBtn").onclick=()=>{const current=screens.find(s=>$(s).classList.contains("active"));const prev={transferScreen:"homeScreen",confirmScreen:"transferScreen",pinScreen:"confirmScreen",successScreen:"homeScreen",historyScreen:"homeScreen"}[current]||"homeScreen";show(prev);};
$("transferShortcut").onclick=()=>{ $("accountInput").value="";$("amountInput").value="";$("remarkInput").value="";$("recipientLine").innerHTML='Recipient: <strong>Not selected</strong>';show("transferScreen");};
$("accountInput").addEventListener("input",()=>{const v=$("accountInput").value.trim();$("recipientLine").innerHTML=v===DEMO_ACCOUNT?`Recipient: <strong>${RECIPIENT.name} · DEMO ACCOUNT</strong>`:'Recipient: <strong>Not selected</strong>';});
$("continueTransfer").onclick=()=>{const acc=$("accountInput").value.trim();const n=Number($("amountInput").value);if(acc!==DEMO_ACCOUNT)return toast("Demo account not found");if(!Number.isFinite(n)||n<=0)return toast("Enter a valid amount");if(n>1000000)return toast("Demo amount is too large");amount=n;remark=$("remarkInput").value.trim();$("confirmAmount").innerHTML=`${fmt(amount)} <small>ETB</small>`;show("confirmScreen");};
$("cancelConfirm").onclick=()=>show("transferScreen");
$("confirmContinue").onclick=()=>show("pinScreen");
$("cancelPin").onclick=()=>show("confirmScreen");
$("finishBtn").onclick=()=>{if($("confirmPin").value!==DEMO_PIN)return toast("Incorrect demo PIN. Use 123456");$("confirmPin").value="";const now=new Date();const date=now.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"});const time=now.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"});const id="DEMO-"+Math.random().toString(36).slice(2,10).toUpperCase();const fee=0;const total=amount+fee;lastReceipt=`DEMO SIMULATION — NOT A REAL BANK TRANSACTION\nAmount: ETB ${fmt(amount)}\nFrom: ${SENDER.name} (${SENDER.account})\nTo: ${RECIPIENT.name} (${RECIPIENT.account})\nDate: ${date} ${time}\nDemo reference: ${id}\nRemark: ${remark||"None"}\nNo funds were sent.`;$("receiptText").textContent=`ETB ${fmt(amount)} is shown in this demo as being transferred from ${SENDER.name} (${SENDER.account}) to ${RECIPIENT.name} (${RECIPIENT.account}) on ${date} at ${time}. Demo reference: ${id}. Remark: ${remark||"None"}. No real transfer occurred and no funds moved.`;history.unshift({date,time,id,amount});renderHistory();show("successScreen");};
function renderHistory(){const el=$("historyList");if(!history.length){el.innerHTML='<p class="empty">No demo transactions yet.</p>';return;}el.innerHTML=history.map(x=>`<div class="history-item"><div><strong>Demo transfer to ${RECIPIENT.name}</strong><small>${x.date} · ${x.time} · ${x.id}</small></div><strong>ETB ${fmt(x.amount)}</strong></div>`).join("");}
$("closeReceipt").onclick=()=>show("homeScreen");
$("printBtn").onclick=()=>window.print();
$("shareBtn").onclick=async()=>{try{if(navigator.share)await navigator.share({title:"Demo transaction",text:lastReceipt});else{await navigator.clipboard.writeText(lastReceipt);toast("Demo receipt text copied");}}catch(e){toast("Share cancelled");}};
$("historyNav").onclick=()=>{renderHistory();show("historyScreen");};
$("historyHome").onclick=()=>show("homeScreen");
document.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>toast("This service is a visual demo and is not connected."));
