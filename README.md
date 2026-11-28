# صفحة هبوط React (محمصة الندى — نموذج)

صفحة واحدة Responsive بالعربي (RTL) مبنية بـ React + Vite.

## التشغيل
```bash
npm install
npm run dev      # للتجربة على جهازك
npm run build    # لإنتاج النسخة النهائية في فولدر dist
```

## التعديل
كل المحتوى (الاسم، الأصناف، الأسعار، رقم واتساب) في أول ملف `src/App.jsx`.
الألوان في أول ملف `src/styles.css` (المتغيرات تحت `:root`).

## تفعيل الفورم
1. اعمل فورم على موقع formspree.io وانسخ الرابط.
2. حطه في `FORM_ENDPOINT` داخل `src/App.jsx`.

## الرفع
ارفع فولدر `dist` على Netlify أو Vercel (سحب وإفلات).
