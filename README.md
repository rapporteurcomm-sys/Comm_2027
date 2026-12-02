# تطبيق جداول التدريسيين - هندسة الاتصالات 2026-2027

## الطريقة الأسهل (بدون تثبيت أي برنامج): GitHub
1. أنشئ حساباً مجانياً على github.com ثم مستودعاً جديداً (New repository).
2. ارفع كل محتويات هذا المجلد إلى المستودع (Add file > Upload files)، مع مجلد .github.
3. افتح تبويب Actions وانتظر نحو 10 دقائق حتى ينتهي التشغيل (أو اضغط Run workflow).
4. افتح التشغيل المكتمل، وفي أسفل الصفحة (Artifacts) نزّل:
   - windows-app : يحتوي ملف التثبيت (Setup .exe) ونسخة Portable للحاسوب.
   - android-apk : يحتوي ملف app-debug.apk للأندرويد.
5. على الأندرويد: انقل الـ APK للهاتف وافتحه، وفعّل «التثبيت من مصادر غير معروفة» إذا طُلب.

## البناء على جهازك
- حاسوب ويندوز: ثبّت Node.js ثم نفّذ  npm install  ثم  npm run dist  (الناتج في مجلد dist).
- أندرويد: ثبّت Node.js وAndroid Studio ثم  npm install && npx cap add android && npx cap sync android
  وافتح مجلد android في Android Studio واختر Build > Build APK.

## تحديث البيانات
عدّل الملف www/index.html (أو أرسل لي الملف الجديد لأحدّثه) ثم أعد البناء.
