const modules=["HTML","CSS","JavaScript","Scratch","Adobe Animate","MIT App Inventor"];
const levels=["Beginner","Developing","Confident","Advanced"];
let state={module:"HTML",level:"Beginner",last:""};
const modulesEl=document.getElementById("modules"), levelsEl=document.getElementById("levels");
modules.forEach((m,i)=>{let b=document.createElement("button");b.className="module"+(i===0?" active":"");b.textContent=["🌐 ","🎨 ","⚡ ","🧩 ","🎬 ","📱 "][i]+m;b.onclick=()=>{state.module=m;document.querySelectorAll(".module").forEach(x=>x.classList.remove("active"));b.classList.add("active");bot(`Great! We are working on <b>${m}</b>. What would you like help with?`)};modulesEl.appendChild(b)});
levels.forEach((l,i)=>{let b=document.createElement("button");b.textContent=l;b.className=i===0?"active":"";b.onclick=()=>{state.level=l;document.querySelectorAll(".level button").forEach(x=>x.classList.remove("active"));b.classList.add("active");bot(`Level set to <b>${l}</b>. I'll adjust the amount of support I give you.`)};levelsEl.appendChild(b)});

function add(text,who="bot"){let c=document.getElementById("chat"),d=document.createElement("div");d.className="msg "+who;d.innerHTML=`<div class="bubble">${text}</div>`;c.appendChild(d);c.scrollTop=c.scrollHeight;if(who==="bot")state.last=text.replace(/<[^>]+>/g,"")}

function bot(t){add(t,"bot")} function user(t){add(t,"user")}
function quick(t){document.getElementById("input").value=t;send()}
function send(){let x=document.getElementById("input").value.trim();if(!x)return;user(x);document.getElementById("input").value="";respond(x.toLowerCase())}

function respond(x){
 let m=state.module,l=state.level;
 if(x.includes("where")||x.includes("find")||x.includes("show me")) showWhere();
 else if(x.includes("easy")||x.includes("simple")||x.includes("simplify")) simplify();
 else if(x.includes("hint")||x.includes("stuck")) giveHint();
 else if(x.includes("practice")) bot(`<b>🧩 Practice — ${m}</b><br>Try this: Create a small example using the skill you are learning. Don't worry about getting it perfect. When you're done, tell me what you tried and I'll give you feedback.`);
 else if(x.includes("exit ticket")) bot(`<b>🎫 Exit Ticket</b><br>1. What did you learn today?<br>2. What part was difficult?<br>3. What would you try differently next time?`);
 else if(x.includes("answer")||x.includes("do my")||x.includes("complete")) bot(`🛡️ I won't complete assessed work for you. But I <b>can coach you</b>.<br><br>Tell me what you have tried so far, and I'll give you the next hint.`);
 else if(x.includes("button")) bot(`Let's troubleshoot your <b>${m}</b> button.<br><br>💡 First, check whether the button/component exists and has the correct name. Then check what event or action is attached to it.<br><br>Want me to <b>Show Me Where</b>?`);
 else bot(`I can help with <b>${m}</b> at the <b>${l}</b> level.<br><br>Try asking:<br>• “Explain this simply.”<br>• “Show me where.”<br>• “I'm stuck.”<br>• “Give me a practice question.”`);
}

function showWhere(){
 let m=state.module, steps={
 "HTML":["👀 Look at your HTML file in the editor.","🔎 Find the element you want to change, such as <code>&lt;button&gt;</code> or <code>&lt;h1&gt;</code>.","🖱️ Click inside that element.","✏️ Change one thing at a time.","✅ Save and preview the page."],
 "CSS":["👀 Look for your CSS file or <code>&lt;style&gt;</code> section.","🔎 Find the selector for the element.","✏️ Find the property you want to change, such as <code>color</code> or <code>background</code>.","✅ Save and refresh the page."],
 "JavaScript":["👀 Find your JavaScript file or <code>&lt;script&gt;</code> section.","🔎 Find the event or function.","🖱️ Look for the button/event you are trying to control.","✏️ Check the function connected to it.","✅ Test it in the browser."],
 "Scratch":["👀 Look at the Blocks palette on the left.","🔎 Find the block category you need.","🖱️ Drag the block into the coding area.","🧩 Snap it onto your other blocks.","▶️ Click the green flag to test."],
 "Adobe Animate":["👀 Look at the Timeline and Properties panels.","🔎 Select the object or frame you want to edit.","🖱️ Click the relevant frame/object.","✏️ Change the property or animation.","▶️ Preview your animation."],
 "MIT App Inventor":["👀 Look at the left panel.","🔎 In Designer, find <b>Components</b> and select your component.","➡️ For behaviour, switch to <b>Blocks</b>.","🧩 Find the component block or event.","▶️ Test the app."]};
 bot(`<b>👀 SHOW ME WHERE — ${m}</b><br><br>${steps[m].join("<br><br>")}<br><br><b>Try one step first.</b> Tell me what you can see if you get stuck.`);
}
function simplify(){bot(`<b>♿ Simpler explanation</b><br><br>Instead of doing everything at once, we will do <b>one small step</b>.<br><br>👉 Find the thing you want to change.<br>👉 Click it.<br>👉 Change one thing.<br>👉 Test it.<br><br>Tell me what you see on your screen and I'll guide you from there.`)}
function giveHint(){bot(`<b>💡 Hint 1</b><br><br>Don't try to solve the whole problem at once. Find the <b>smallest part</b> that is not working.<br><br>What is the one thing you expected to happen?`)}
function readLast(){if(!state.last)return;speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(state.last))}
function voiceInput(){
 if(!('webkitSpeechRecognition' in window)&&!('SpeechRecognition' in window)){bot("🎤 Voice recognition isn't supported in this browser. Try Chrome or Edge, or type your question instead.");return}
 const R=window.SpeechRecognition||window.webkitSpeechRecognition,r=new R();r.lang="en-SG";r.interimResults=false;r.onstart=()=>bot("🎤 Listening… Tell me what you need help with.");r.onresult=e=>{document.getElementById("input").value=e.results[0][0].transcript;send()};r.onerror=()=>bot("I couldn't hear that clearly. Please try again or type your question.");r.start();
}
bot(`<b>👋 Hi! I'm MWA Buddy.</b><br><br>I can help you learn <b>HTML, CSS, JavaScript, Scratch, Adobe Animate and MIT App Inventor</b>.<br><br>🎤 You can speak to me.<br>👀 Ask me to <b>Show Me Where</b>.<br>💡 Ask for a hint.<br>♿ Ask me to make instructions easier.<br><br><b>What are you working on today?</b>`);