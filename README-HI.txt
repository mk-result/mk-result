MK RESULT – UPDATED WEBSITE + ADMIN DASHBOARD

इस पैकेज में नया Public Website और नया Admin Dashboard है।

महत्वपूर्ण:
1. GitHub repository में index.html, style.css, app.js, admin.html और admin.js को नए files से replace करें।
2. अपना मौजूदा config.js जस का तस रखें, क्योंकि उसमें आपके Supabase Project URL और public anon/publishable key हैं। इस ZIP का config.js केवल उदाहरण है; इसे अपने configured config.js के ऊपर upload न करें।
3. about.html, contact.html, privacy.html, disclaimer.html, sources.html और supabase/schema.sql को भी repository में रखें।
4. Supabase में posts table का schema इस project के schema.sql से मेल खाना चाहिए। Admin login और admin_users table पहले से काम कर रहे हों तो उन्हें दोबारा बनाने की जरूरत नहीं।
5. GitHub Pages पर push के बाद कुछ मिनट प्रतीक्षा करें और साइट refresh करें।

नए फीचर:
- Public home page पर category shortcuts, search और category filters.
- Latest published posts cards.
- Responsive mobile navigation.
- Admin dashboard में Total, Pending, Published, Rejected counters.
- Content overview bar chart.
- Add, Edit, Delete, Approve & Publish, Reject, Unpublish और Pending tabs.
- नई पोस्ट हमेशा Pending में सेव होती है; public site पर केवल Published पोस्ट दिखती है।

सुरक्षा:
- config.js में केवल Project URL और publishable/anon key रखें।
- service_role / secret key या database password कभी भी HTML/JS/GitHub में न रखें।
- SQL policies/RLS Supabase में चालू रखें।
- यह package अपने आप सरकारी वेबसाइटों से खबरें scrape या import नहीं करता। पोस्ट अभी Admin Dashboard से manually add की जाती हैं।
