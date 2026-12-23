const cfg=window.MK_CONFIG||{};let sb=null;
if(window.supabase&&cfg.SUPABASE_URL&&cfg.SUPABASE_ANON_KEY) sb=window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY);
const postsEl=document.getElementById('posts'), searchEl=document.getElementById('search');
document.getElementById('year').textContent=new Date().getFullYear();
function card(p){return `<article class="card"><span class="tag">${esc(p.category||'Update')}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary||'आधिकारिक सूचना पढ़ने के लिए नीचे दिए गए स्रोत लिंक पर जाएँ।')}</p><p class="muted">${p.published_at?'अपडेट: '+new Date(p.published_at).toLocaleDateString('hi-IN'):''}</p><a href="${safeUrl(p.source_url)}" target="_blank" rel="noopener">Official Source देखें ↗</a></article>`}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function safeUrl(u=''){try{let x=new URL(u);return ['https:','http:'].includes(x.protocol)?esc(x.href):'#'}catch{return '#'}}
async function load(){if(!sb){postsEl.innerHTML='<div class="panel"><b>वेबसाइट सेटअप बाकी है।</b><p>Admin और लाइव डेटा चालू करने के लिए README-HI.txt में Supabase सेटअप पूरा करें।</p></div>';return}
let {data,error}=await sb.from('posts').select('id,title,category,summary,source_url,published_at').eq('status','published').order('published_at',{ascending:false}).limit(100);
if(error){postsEl.textContent='डेटा लोड नहीं हो पाया। सेटअप निर्देश जाँचें।';return}
render(data||[])}
function render(items){let q=(searchEl?.value||'').toLowerCase();let list=items.filter(p=>(p.title+' '+p.category+' '+(p.summary||'')).toLowerCase().includes(q));document.getElementById('count').textContent=list.length+' पोस्ट';postsEl.innerHTML=list.length?list.map(card).join(''):'<p class="panel">अभी कोई प्रकाशित अपडेट उपलब्ध नहीं है।</p>'}
if(searchEl)searchEl.addEventListener('input',()=>load().then(()=>{}));load();