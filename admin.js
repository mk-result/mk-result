(() => {
  const $ = id => document.getElementById(id);
  const setup = $("setupMsg"), loginBox = $("loginBox"), dashboard = $("dashboard");
  const configured = () => window.supabase && window.MK_SUPABASE_URL?.startsWith("https://") && window.MK_SUPABASE_ANON_KEY && !window.MK_SUPABASE_ANON_KEY.includes("PASTE_");
  if (!configured()) { setup.classList.remove("hidden"); setup.textContent = "पहले config.js में Supabase Project URL और public anon/publishable key भरें। Service role key यहाँ कभी न डालें।"; }
  const db = configured() ? window.supabase.createClient(window.MK_SUPABASE_URL,window.MK_SUPABASE_ANON_KEY) : null;

  async function adminCheck() {
    if (!db) return;
    const {data:{user}} = await db.auth.getUser();
    if (!user) { loginBox.classList.remove("hidden"); dashboard.classList.add("hidden"); return; }
    const {data:admin,error} = await db.from("admin_users").select("user_id").eq("user_id",user.id).maybeSingle();
    if (error || !admin) { await db.auth.signOut(); $("loginMsg").textContent = "इस खाते को Admin अनुमति नहीं मिली है।"; loginBox.classList.remove("hidden"); dashboard.classList.add("hidden"); return; }
    loginBox.classList.add("hidden"); dashboard.classList.remove("hidden"); await refresh();
  }

  $("loginForm").addEventListener("submit",async e=>{e.preventDefault(); if(!db)return; $("loginMsg").textContent="लॉगिन हो रहा है…"; const {error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value}); $("loginMsg").textContent=error?error.message:""; if(!error) await adminCheck();});
  $("logoutBtn").addEventListener("click",async()=>{await db.auth.signOut();await adminCheck();});

  $("fetchRssBtn").addEventListener("click", async () => {
  const btn = $("fetchRssBtn");
  const msg = $("rssMsg");

  btn.disabled = true;
  msg.textContent = "जाँच हो रही है...";

  try {
    const { data, error } = await db.functions.invoke(
      "fetch-sarkariresult-feed",
      { body: {} }
    );

    if (error) {
      let detail = error.message || String(error);

      if (error.context) {
        try {
          detail += " | " + await error.context.text();
        } catch (_) {
          detail += " | " + String(error.context);
        }
      }

      throw new Error(detail);
    }

    msg.textContent = JSON.stringify(data);
    await refresh();

  } catch (e) {
    msg.textContent = "असली Error: " + (e.message || String(e));
  } finally {
    btn.disabled = false;
  }
});
    if (!db) return;
    const btn = $("fetchRssBtn"), msg = $("rssMsg");
    btn.disabled = true; msg.textContent = "RSS Feed जाँची जा रही है…";
    try {
      const { data, error } = await db.functions.invoke("fetch-sarkariresult-feed", { body: {} });
      if (error) throw error;
      msg.textContent = `काम पूरा: ${data?.inserted ?? 0} नई पोस्ट Pending में आईं। ${data?.skipped ?? 0} पहले से मौजूद/छोड़ी गईं।`;
      await refresh();
    } catch (e) {
      msg.textContent = "RSS Import नहीं हुआ: " + (e?.message || String(e)) + " — Supabase Function deploy और secrets जाँचें।";
    } finally { btn.disabled = false; }
  });

  $("postForm").addEventListener("submit",async e=>{e.preventDefault(); if(!db)return; $("formMsg").textContent="सेव हो रहा है…"; const {data:{user}}=await db.auth.getUser(); const {error}=await db.from("posts").insert({title:$("title").value.trim(),category:$("category").value,summary:$("summary").value.trim(),source_url:$("sourceUrl").value.trim(),status:"pending",created_by:user.id}); $("formMsg").textContent=error?error.message:"पोस्ट Pending में सेव हो गई।"; if(!error){e.target.reset();await refresh();}});

  async function listInto(target,status){const box=$(target);box.innerHTML="लोड हो रहा है…";const {data,error}=await db.from("posts").select("*").eq("status",status).order("created_at",{ascending:false});if(error){box.textContent="डेटा लोड नहीं हुआ: "+error.message;return;}box.innerHTML="";if(!data?.length){box.textContent="कोई पोस्ट नहीं है।";return;}data.forEach(p=>{const row=document.createElement("div");row.className="post-row";const h=document.createElement("strong");h.textContent=p.title;const meta=document.createElement("p");meta.textContent=(p.category||"")+" • "+(p.summary||"");const link=document.createElement("a");link.href=p.source_url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="मूल पोस्ट खोलें";row.append(h,meta,link);if(status==="pending"){const approve=document.createElement("button");approve.textContent="Approve & Publish";approve.addEventListener("click",()=>changeStatus(p.id,"published"));const reject=document.createElement("button");reject.className="danger";reject.textContent="Reject";reject.addEventListener("click",()=>changeStatus(p.id,"rejected"));row.append(approve,reject);}box.append(row);});}
  async function changeStatus(id,status){const {error}=await db.from("posts").update({status,published_at:status==="published"?new Date().toISOString():null}).eq("id",id);if(error)alert("Update failed: "+error.message);else await refresh();}
  async function refresh(){await listInto("pendingList","pending");await listInto("publishedList","published");}
  adminCheck();
})();
