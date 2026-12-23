MK RESULT – REAL PROJECT STARTER
================================

महत्वपूर्ण: यह प्रोजेक्ट GitHub Pages + Supabase के लिए बनाया गया है।
GitHub Pages केवल frontend host करता है। Login/Database के लिए Supabase project जरूरी है।
यह ZIP अपने-आप किसी खाते/डेटाबेस को नहीं बनाती और न ही वेबसाइट को बिना setup के real automation देती है।

1) GitHub पर पुरानी फाइलों का backup रखें।
2) इस ZIP को extract करें और इसकी सभी फाइलें repository के ROOT में upload करके Commit करें।
   पुराने index.html, style.css, app.js, admin-demo.html को नए संस्करण से replace करें।
   admin-demo.html अब उपयोग में नहीं है; नया admin.html है।
3) Supabase project बनाते समय अपने parent/guardian की मदद लें और सेवा की वर्तमान आयु/शर्तें मानें।
4) Supabase SQL Editor में supabase/schema.sql की पूरी सामग्री चलाएँ।
5) Authentication में Email provider चालू रखें। Dashboard से admin user invite/create करें।
6) SQL Editor में नीचे दिए command में अपना Auth user UUID डालकर चलाएँ:
   insert into public.admin_users(user_id) values ('YOUR-AUTH-USER-UUID');
7) Project Settings > API से Project URL और anon/publishable key लें।
   config.js में SUPABASE_URL और SUPABASE_ANON_KEY भरें।
   कभी भी service_role/secret key config.js या GitHub में न डालें।
8) GitHub Pages कुछ मिनट में नई फाइलें प्रकाशित करेगा:
   https://mk-result.github.io/mk-result/
   Admin: https://mk-result.github.io/mk-result/admin.html

ADMIN WORKFLOW
- Admin login करें।
- Title, category, short summary और official source URL भरें।
- पोस्ट Pending में जाएगी।
- स्रोत जाँचकर Approve करें। तभी सार्वजनिक पेज पर दिखेगी।
- Reject की गई पोस्ट सार्वजनिक पेज पर नहीं दिखेगी।

AUTOMATION
- अभी इस starter में सुरक्षित manual admin approval workflow है।
- RSS/feed ingestion या official APIs का scheduled collector अलग से configure करना होगा।
- किसी स्रोत की अनुमति/शर्तें जाँचे बिना scraping न करें। SarkariResult या किसी दूसरे publisher का लेख/डेटाबेस कॉपी न करें।
- Collector को केवल allowed RSS/API metadata + original source URL लेकर pending queue में डालना चाहिए। Admin approval अनिवार्य रखें।

PRIVACY & SAFETY
- service_role key कभी browser/GitHub में न रखें।
- public repository में password, OTP, personal data या private keys न डालें।
- वास्तविक संपर्क ईमेल डालें; placeholders प्रकाशित न छोड़ें।
- Privacy/Disclaimer सामान्य starter text है; अपने वास्तविक संचालन के अनुसार जाँचें/अपडेट करें।
- कम उम्र में बाहरी सेवाओं के account/contract के लिए parent/guardian की मदद लें।

TROUBLESHOOTING
- Public page पर setup message आए तो config.js जाँचें।
- Admin login के बाद permission error आए तो admin_users में सही Auth UUID जोड़ा है या नहीं जाँचें।
- कोई post publish न हो तो उसका status 'published' होना चाहिए।
