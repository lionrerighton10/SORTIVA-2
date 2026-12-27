const emails = [
 {id:1,sender:"Amelia Carter",initials:"AC",color:"#e8edff",email:"amelia@northstar.co",subject:"Updated proposal for the Q1 partnership",snippet:"Hi Lionel, I've attached the revised proposal with the changes we discussed…",time:"9:42 AM",category:"Work",unread:true,starred:true,reply:true,attachment:true,body:"Hi Lionel,\n\nI've attached the revised proposal with the changes we discussed on our call. The updated timeline is included on page three. Could you review the final section and let me know if we're good to move ahead?\n\nBest,\nAmelia",attachmentName:"Q1-partnership-proposal.pdf"},
 {id:2,sender:"Daniel Kim",initials:"DK",color:"#e8f6f1",email:"daniel@studioform.io",subject:"Quick feedback on the project timeline",snippet:"Just checking whether you've had a chance to look at the milestones…",time:"9:18 AM",category:"Work",unread:true,starred:false,reply:true,attachment:false,body:"Hi Lionel,\n\nJust checking whether you've had a chance to look at the milestones. We can adjust the delivery dates if needed. Let me know what works for your team.\n\nThanks,\nDaniel"},
 {id:3,sender:"Maya Patel",initials:"MP",color:"#fff0e5",email:"maya.patel@gmail.com",subject:"Dinner this weekend?",snippet:"Hey! A few of us are getting together on Saturday. Would love to see you…",time:"8:56 AM",category:"Personal",unread:true,starred:false,reply:false,attachment:false,body:"Hey Lionel!\n\nA few of us are getting together on Saturday. Would love to see you if you're free. Let me know!\n\nMaya"},
 {id:4,sender:"Nairobi Office Supplies",initials:"NO",color:"#fff5df",email:"billing@nairobisupplies.co.ke",subject:"Your invoice #INV-2048 is ready",snippet:"Your latest invoice is attached. Payment is due by 5 January 2027…",time:"Yesterday",category:"Finance",unread:true,starred:false,reply:false,attachment:true,body:"Hello,\n\nYour latest invoice is attached. Payment is due by 5 January 2027.\n\nThank you,\nNairobi Office Supplies",attachmentName:"INV-2048.pdf"},
 {id:5,sender:"Product Weekly",initials:"PW",color:"#f2eafd",email:"digest@productweekly.com",subject:"This week in product: 7 ideas worth saving",snippet:"The latest product thinking, tools and trends — curated for your week…",time:"Yesterday",category:"Newsletters",unread:false,starred:false,reply:false,attachment:false,body:"Your weekly product digest is ready. This issue covers product strategy, useful tools and ideas worth exploring."},
 {id:6,sender:"Olivia Bennett",initials:"OB",color:"#eaf1fb",email:"olivia@brightpath.org",subject:"Meeting notes and next steps",snippet:"Thanks for the productive conversation. Here are the notes and actions…",time:"Mon",category:"Work",unread:false,starred:true,reply:true,attachment:true,body:"Hi Lionel,\n\nThanks for the productive conversation. Here are the notes and next steps. Please confirm the owner for each action item before Friday.\n\nBest,\nOlivia",attachmentName:"Meeting-notes.docx"},
 {id:7,sender:"The Daily Edit",initials:"DE",color:"#f9eaf0",email:"hello@thedailyedit.com",subject:"A little inspiration for your Monday",snippet:"Fresh reads, thoughtful finds and a few things we think you'll love…",time:"Mon",category:"Newsletters",unread:true,starred:false,reply:false,attachment:false,body:"A curated collection of reads and ideas for your week."},
 {id:8,sender:"Shopline",initials:"S",color:"#eaf6f3",email:"orders@shopline.example",subject:"Your order confirmation",snippet:"We've received your order. We'll send tracking information when it ships…",time:"Sun",category:"Shopping",unread:false,starred:false,reply:false,attachment:false,body:"We've received your order. We'll send tracking information when it ships."}
];
let activeView="inbox", activeFilter="all", activeCategory=null, selected=new Set(), archived=new Set(), currentEmail=null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function titleFor(view){return ({inbox:"Smart inbox",important:"Important",followups:"Follow-ups",snoozed:"Snoozed",sent:"Sent",drafts:"Drafts",archive:"Archive",settings:"Settings"})[view]||view}
function visibleEmails(){
 let list=emails.filter(e=>activeView==="archive"?archived.has(e.id):!archived.has(e.id));
 if(activeView==="important")list=list.filter(e=>e.starred);
 if(activeView==="followups")list=list.filter(e=>e.reply);
 if(activeView==="snoozed"||activeView==="sent"||activeView==="drafts")list=[];
 if(activeCategory)list=list.filter(e=>e.category===activeCategory);
 if(activeFilter==="unread")list=list.filter(e=>e.unread);
 if(activeFilter==="needs-reply")list=list.filter(e=>e.reply);
 if(activeFilter==="attachments")list=list.filter(e=>e.attachment);
 const q=$("#searchInput").value.toLowerCase().trim();
 if(q)list=list.filter(e=>[e.sender,e.subject,e.snippet,e.email,e.category].join(" ").toLowerCase().includes(q));
 return list;
}
function render(){
 const list=visibleEmails();$("#emailList").innerHTML="";
 list.forEach(e=>{
  const row=document.createElement("div");row.className="email-row"+(e.unread?" unread":"");row.dataset.id=e.id;
  const tag=e.category==="Work"?"work":e.category==="Finance"?"finance":e.category==="Personal"?"personal":e.category==="Newsletters"?"news":"";
  row.innerHTML=`<input class="email-check" type="checkbox" aria-label="Select email" ${selected.has(e.id)?"checked":""}><button class="star-btn ${e.starred?"starred":""}" aria-label="Star email">★</button><div class="sender-cell"><div class="sender-avatar" style="background:${e.color}">${e.initials}</div><span class="sender">${e.sender}</span></div><div class="email-detail"><div class="subject-line"><span class="subject">${e.subject}</span><span class="email-tag ${tag}">${e.category}</span>${e.reply?'<span class="email-tag reply">Reply</span>':""}</div><div class="snippet">${e.snippet}</div></div><div class="email-meta">${e.attachment?"⌁ ":""}${e.time}</div>`;
  row.querySelector(".email-check").addEventListener("click",ev=>{ev.stopPropagation();e.unread=e.unread; if(ev.target.checked)selected.add(e.id);else selected.delete(e.id);updateBulk()});
  row.querySelector(".star-btn").addEventListener("click",ev=>{ev.stopPropagation();e.starred=!e.starred;render();toast(e.starred?"Added to Important":"Removed from Important")});
  row.addEventListener("click",()=>openEmail(e));$("#emailList").appendChild(row);
 });
 $("#emptyState").classList.toggle("hidden",list.length!==0);$("#listCount").textContent=`Showing ${list.length} message${list.length===1?"":"s"}`;$("#inboxCount").textContent=emails.filter(e=>e.unread&&!archived.has(e.id)).length;$("#unreadStat").textContent=emails.filter(e=>e.unread&&!archived.has(e.id)).length;$("#replyStat").textContent=emails.filter(e=>e.reply&&!archived.has(e.id)).length;
 $("#viewTitle").textContent=activeCategory||titleFor(activeView);$("#listHeading").textContent=activeCategory|| (activeView==="inbox"?"Your messages":titleFor(activeView));$("#pageTitle").innerHTML=activeView==="inbox"&&!activeCategory?'Good morning, Lionel<span class="wave">.</span>':titleFor(activeView);$("#pageSubtitle").textContent=activeView==="inbox"&&!activeCategory?"Here's what deserves your attention today.":`A focused view of your ${activeCategory||titleFor(activeView).toLowerCase()}.`;
 $$(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===activeView&&!activeCategory));$$(".category-item").forEach(b=>b.classList.toggle("active",b.dataset.category===activeCategory));
 updateBulk();
}
function updateBulk(){$("#bulkBar").classList.toggle("visible",selected.size>0);$("#selectedCount").textContent=`${selected.size} selected`}
function openEmail(e){currentEmail=e;e.unread=false;$("#modalTitle").textContent=e.subject;$("#modalBody").innerHTML=`<div class="message-preview"><div><strong>${e.sender}</strong> <span style="color:#9aa4b3">&lt;${e.email}&gt;</span></div><div style="color:#9aa4b3;font-size:10px;margin-top:4px">${e.time} · ${e.category}</div><p>${e.body.replace(/\n/g,"<br>")}</p>${e.attachment?`<div class="email-tag">${e.attachmentName}</div>`:""}<div class="preview-actions"><button class="primary-btn" id="replyAction">↩ Reply</button><button class="secondary-btn" id="archiveAction">Archive</button><button class="secondary-btn" id="snoozeAction">Snooze</button></div></div>`;$("#modalBackdrop").classList.remove("hidden");render();$("#replyAction").onclick=()=>{closeModal();toast("Reply drafting will be available when an email account is connected.")};$("#archiveAction").onclick=()=>{archived.add(e.id);closeModal();render();toast("Email archived")};$("#snoozeAction").onclick=()=>{closeModal();toast("Snooze scheduling will be available with connected accounts.")}}
function closeModal(){$("#modalBackdrop").classList.add("hidden")}
function setView(view){activeView=view;activeCategory=null;activeFilter="all";$$(".filter-chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter==="all"));$("#searchInput").value="";$("#sidebar").classList.remove("open");render()}
$$(".nav-item[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
$$(".category-item").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;activeView="inbox";render()}));
$$(".filter-chip").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;$$(".filter-chip").forEach(x=>x.classList.toggle("selected",x===b));render()}));
$("#searchInput").addEventListener("input",render);
$("#filterBtn").addEventListener("click",()=>{$("#filterStrip").classList.toggle("hidden");toast("Choose a filter to narrow your inbox.")});
$("#briefBtn").addEventListener("click",showBrief);$("#readBrief").addEventListener("click",showBrief);
function showBrief(){$("#modalTitle").textContent="Your daily briefing";$("#modalBody").innerHTML=`<p>Here's a quick summary of your sample inbox:</p><ul><li><strong>3 conversations</strong> may need a reply.</li><li><strong>1 invoice</strong> has a payment due on 5 January 2027.</li><li><strong>2 work conversations</strong> include requested next steps.</li><li><strong>2 newsletters</strong> are grouped away from your priority messages.</li></ul><p>Sortiva can generate briefings from your real inbox after you connect an email provider.</p>`;$("#modalBackdrop").classList.remove("hidden")}
$("#modalClose").addEventListener("click",closeModal);$("#modalDone").addEventListener("click",closeModal);$("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal()});
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#composeBtn").addEventListener("click",()=>toast("Connect an email account to compose and send messages."));
$("#helpBtn").addEventListener("click",()=>{ $("#modalTitle").textContent="Welcome to SORTIVA";$("#modalBody").innerHTML="<p>This is an interactive product preview using sample messages. Connectors, AI processing and live email actions will be added in the next development phase.</p>";$("#modalBackdrop").classList.remove("hidden")});
$$("[data-bulk]").forEach(b=>b.addEventListener("click",()=>{const action=b.dataset.bulk;if(action==="read")emails.forEach(e=>{if(selected.has(e.id))e.unread=false});if(action==="archive")selected.forEach(id=>archived.add(id));selected.clear();render();toast(action==="archive"?"Selected emails archived":"Selected emails marked as read")}));
render();
