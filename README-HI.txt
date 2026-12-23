# MK Result — Starter Project

## इसमें क्या है
- `index.html`: मोबाइल-फ्रेंडली सार्वजनिक वेबसाइट
- `data.json`: प्रकाशित पोस्टों की खाली सूची
- `admin-demo.html`: स्थानीय approval queue का केवल demo
- `style.css`, `app.js`: डिजाइन और वेबसाइट लॉजिक
- `privacy.html`, `disclaimer.html`, `sources.html`: शुरुआती पेज

## Windows 10 पर चलाएँ
1. ZIP extract करें।
2. `index.html` पर double-click करें।
3. Admin demo के लिए `admin-demo.html` खोलें।

## बहुत जरूरी
Admin demo में असली authentication/database नहीं है। यह केवल उसी ब्राउज़र के localStorage में डेमो पोस्ट रखता है। इसे इंटरनेट पर सुरक्षित Admin Panel न समझें। वास्तविक multi-device approval के लिए सुरक्षित backend, authentication, database और server-side source collector जोड़ना होगा। किसी भी API key या password को public HTML/JS में न रखें।

## डेटा/ऑटोमेशन योजना
1. आधिकारिक भर्ती बोर्ड/सरकारी स्रोतों से RSS/API या अनुमति-प्राप्त feed लें।
2. Collector केवल title, category, date, short summary और original source URL सेव करे।
3. हर नई item `pending` बने।
4. Admin review के बाद ही `published` बने।
5. वेबसाइट केवल `published` records दिखाए।
6. SarkariResult की सामग्री/डिजाइन/डेटाबेस को अनुमति के बिना scrape या copy न करें।

GitHub Pages static files होस्ट करता है; server-side PHP/Python या सुरक्षित admin backend नहीं चलाता। इसलिए automation और admin backend अलग free-tier service पर बनाना होगा, जिसकी free limits बदल सकती हैं।
