(() => {
  const $ = id => document.getElementById(id);
  const grid = $('postsGrid'), status = $('statusText'), search = $('searchInput');
  if ($('year')) $('year').textContent = new Date().getFullYear();
  $('menuToggle')?.addEventListener('click', () => $('mainNav')?.classList.toggle('open'));
  let posts = [], active = 'All';
  const categoryNames = {'Latest Jobs':'Latest Jobs','Results':'Results','Admit Cards':'Admit Card','Answer Keys':'Answer Key','Admissions':'Admission'};
  function render(){
    if(!grid)return;
    const q=(search?.value||'').trim().toLocaleLowerCase('hi');
    const list=posts.filter(p=>(active==='All'||p.category===active)&&[p.title,p.category,p.summary].join(' ').toLocaleLowerCase('hi').includes(q));
    grid.replaceChildren();
    if(!list.length){const empty=document.createElement('div');empty.className='loading-card';empty.textContent=posts.length?'आपकी खोज से मेल खाता कोई अपडेट नहीं मिला।':'अभी कोई प्रकाशित अपडेट उपलब्ध नहीं है। कृपया बाद में देखें।';grid.append(empty);return;}
    list.forEach(p=>{
      const card=document.createElement('article');card.className='post-card';
      const tag=document.createElement('span');tag.className='tag';tag.textContent=categoryNames[p.category]||p.category||'Update';
      const title=document.createElement('h3');title.textContent=p.title;
      const desc=document.createElement('p');desc.textContent=p.summary||'आधिकारिक सूचना देखने के लिए नीचे दिए गए लिंक पर जाएँ।';
      const link=document.createElement('a');link.href=p.source_url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Official Notification / Website ↗';
      const date=document.createElement('div');date.className='post-date';date.textContent=p.published_at?new Date(p.published_at).toLocaleDateString('hi-IN'):'नवीनतम अपडेट';
      card.append(tag,title,desc,link,date);grid.append(card);
    });
  }
  document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));render();}));
  document.querySelectorAll('[data-category],[data-nav]').forEach(a=>a.addEventListener('click',()=>{const c=a.dataset.category||a.dataset.nav;if(c){active=c;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter===c));render();}}));
  search?.addEventListener('input',render);$('searchBtn')?.addEventListener('click',render);
  async function load(){
    if(!window.supabase||!window.MK_SUPABASE_URL?.startsWith('https://')||!window.MK_SUPABASE_ANON_KEY||window.MK_SUPABASE_ANON_KEY.includes('PASTE_')){status.textContent='Supabase कनेक्शन सेटअप बाकी है';return;}
    const db=window.supabase.createClient(window.MK_SUPABASE_URL,window.MK_SUPABASE_ANON_KEY);
    const {data,error}=await db.from('posts').select('id,title,category,summary,source_url,published_at,created_at').eq('status','published').order('created_at',{ascending:false});
    if(error){status.textContent='अपडेट लोड नहीं हुए। कृपया बाद में प्रयास करें।';return;}
    posts=data||[];status.textContent=`${posts.length} प्रकाशित अपडेट`;render();
  }
  load();
})();
