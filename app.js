// 1) Create a Supabase project, then paste your Project URL and anon/public key below.
// Never put a service_role key or OpenAI API key in this file.
const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_PUBLIC_KEY";
let supabaseClient = null;
if (window.supabase && SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("YOUR_") && !SUPABASE_ANON_KEY.includes("YOUR_")) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
const $ = (id) => document.getElementById(id);
$("year").textContent = new Date().getFullYear();
let authMode = "login";
function openAuth(mode){authMode=mode;$("authTitle").textContent=mode==="login"?"Login":"Create account";$("authSubmit").textContent=mode==="login"?"Login":"Sign up";$("authStatus").textContent="";$("authModal").classList.remove("hidden")}
$("loginOpen").onclick=()=>openAuth("login");$("signupOpen").onclick=()=>openAuth("signup");$("modalClose").onclick=()=>$("authModal").classList.add("hidden");
$("authForm").addEventListener("submit",async e=>{e.preventDefault();if(!supabaseClient){$("authStatus").textContent="Setup needed: add your Supabase URL and anon key in app.js, then redeploy.";return}
 const email=$("authEmail").value,password=$("authPassword").value;
 const result=authMode==="signup"?await supabaseClient.auth.signUp({email,password}):await supabaseClient.auth.signInWithPassword({email,password});
 $("authStatus").textContent=result.error?result.error.message:(authMode==="signup"?"Account created. Check your email to confirm.":"Login successful.");
});
$("contactForm").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);const subject=encodeURIComponent("Website enquiry from "+d.get("name"));const body=encodeURIComponent("Name: "+d.get("name")+"\nEmail: "+d.get("email")+"\n\n"+d.get("message"));window.location.href="mailto:YOUR_BUSINESS_EMAIL@example.com?subject="+subject+"&body="+body;$("contactStatus").textContent="Your email app should open. Set your business email in app.js.";});
$("chatForm").addEventListener("submit",async e=>{e.preventDefault();const q=$("chatInput").value.trim();if(!q)return;const log=$("chatLog");log.insertAdjacentHTML("beforeend",'<p class="user-msg"></p>');log.lastElementChild.textContent=q;$("chatInput").value="";const waiting=document.createElement("p");waiting.className="bot-msg";waiting.textContent="Thinking...";log.appendChild(waiting);log.scrollTop=log.scrollHeight;
 try{const r=await fetch("/.netlify/functions/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:q})});const data=await r.json();waiting.textContent=data.reply||data.error||"Assistant is not configured yet."}catch(err){waiting.textContent="AI service is not deployed yet. Deploy this project to Netlify and add OPENAI_API_KEY in environment variables."}log.scrollTop=log.scrollHeight;
});