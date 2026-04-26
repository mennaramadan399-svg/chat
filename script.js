// عقل البوت - يجاوب على أي سؤال عن HTML
function getSmartHTMLAnswer(question) {
    let q = question.toLowerCase();
    
    // الروابط
    if (q.includes('رابط') || q.includes('لينك') || q.includes('href') || q.includes('link')) {
        return "🔗 **إنشاء رابط في HTML:**\n\n`<a href=\"https://example.com\">نص الرابط</a>`\n\n• `href` = الرابط اللي هتودي له\n• `target=\"_blank\"` عشان يفتح في تبويب جديد\n• تقدر تحط صورة بدل النص: `<a href=\"link\"><img src=\"img.jpg\"></a>`";
    }
    
    // الصور
    if (q.includes('صور') || q.includes('صورة') || q.includes('img') || q.includes('image')) {
        return "🖼️ **إضافة صورة:**\n\n`<img src=\"photo.jpg\" alt=\"وصف الصورة\">`\n\n• `src` = مسار الصورة\n• `alt` = نص بديل مهم للوصولية\n• `width=\"300\"` عشان تحدد العرض";
    }
    
    // الفرق بين div و span
    if ((q.includes('span') && q.includes('div')) || (q.includes('الفرق') && (q.includes('span') || q.includes('div')))) {
        return "🎯 **الفرق بين `<div>` و `<span>`:**\n\n• `<div>`: عنصر **block** - بياخد عرض كامل الصفحة ويبدأ في سطر جديد (للأقسام الكبيرة)\n• `<span>`: عنصر **inline** - بياخد حجم المحتوى فقط (للتنسيق داخل النص)\n\nمثال:\n```\n<div>هذا قسم كبير</div>\n<p>نص فيه <span style=\"color:orange\">كلمة برتقالية</span></p>\n```";
    }
    
    // الجداول
    if (q.includes('جدول') || q.includes('table')) {
        return "📊 **إنشاء جدول:**\n\n`<table border=\"1\">\n  <tr><th>اسم</th><th>عمر</th></tr>\n  <tr><td>سارة</td><td>25</td><tr>\n</table>`\n\n• `<tr>` = صف\n• `<th>` = رأس الجدول (عريض)\n• `<td>` = خلية عادية";
    }
    
    // النماذج
    if (q.includes('نموذج') || q.includes('form') || q.includes('input')) {
        return "📝 **نموذج HTML بسيط:**\n\n`<form>\n  <label>الاسم:</label>\n  <input type=\"text\" placeholder=\"اكتب اسمك\">\n  <button>إرسال</button>\n</form>`\n\nأنواع input: text, email, password, number, date, checkbox, radio";
    }
    
    // CSS
    if (q.includes('css') || q.includes('تنسيق') || q.includes('لون') || q.includes('style')) {
        return "🎨 **إضافة CSS:**\n\n1️⃣ داخل الصفحة: `<style> body { background: orange; } </style>`\n2️⃣ ملف خارجي: `<link rel=\"stylesheet\" href=\"style.css\">`\n3️⃣ مباشر: `<p style=\"color:orange;\">نص</p>`";
    }
    
    // القوائم
    if (q.includes('قائمة') || q.includes('list') || q.includes('ul') || q.includes('ol')) {
        return "📌 **القوائم:**\n\n• غير مرتبة (نقاط): `<ul><li>عنصر</li></ul>`\n• مرتبة (أرقام): `<ol><li>عنصر</li></ol>`";
    }
    
    // فيديو
    if (q.includes('فيديو') || q.includes('video')) {
        return "🎬 **إضافة فيديو:**\n\n`<video controls width=\"400\">\n  <source src=\"video.mp4\" type=\"video/mp4\">\n</video>`\n\n• `controls` عشان يظهر أزرار التحكم\n• تقدر تدمج من يوتيوب باستخدام iframe";
    }
    
    // class vs id
    if ((q.includes('class') && q.includes('id')) || (q.includes('كلاس') && q.includes('id'))) {
        return "🏷️ **الفرق بين class و id:**\n\n• `id`: فريد - يُستخدم مرة واحدة في الصفحة (مثال: `<div id=\"header\">`)\n• `class`: قابل للتكرار - يستخدم لأكثر من عنصر (مثال: `<p class=\"text-orange\">`)\n\nفي CSS:\n• `#header` للمعرف\n• `.text-orange` للكلاس";
    }
    
    // أي سؤال عن HTML
    if (q.includes('html') || q.includes('وسوم') || q.includes('tag')) {
        return "🌐 **HTML هي لغة بناء المواقع**\n\nالوسوم الأساسية:\n• `<html>` - جذر الصفحة\n• `<head>` - معلومات خلفية\n• `<body>` - المحتوى المرئي\n• `<h1>` إلى `<h6>` - العناوين\n• `<p>` - الفقرات\n\nاسأليني عن حاجة معينة وهافصلك أكتر 🧡";
    }
    
    // إجابة عامة
    return "🤖 **أنا هنا أساعدك في HTML!** 🧡\n\nأقدر أشرحلك:\n• إزاي تعملي رابط أو صورة\n• الفرق بين div و span\n• إزاي تعملي جدول أو نموذج\n• إضافة CSS للتنسيق\n• القوائم والفيديو\n• class و id\n\n**اسألي بأي طريقة** - مثلاً: \"شرح وسم a\" أو \"إزاي أوسط صورة\"\n\nهرد عليك بالتفصيل وبأمثلة كود ✨";
}

// تشغيل الشات
const messagesContainer = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    messageDiv.innerHTML = text.replace(/\n/g, '<br>').replace(/`(.*?)`/g, '<code>$1</code>');
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function handleSend() {
    const question = userInput.value.trim();
    if (question === "") return;
    
    addMessage(question, 'user');
    userInput.value = "";
    
    setTimeout(() => {
        const answer = getSmartHTMLAnswer(question);
        addMessage(answer, 'bot');
    }, 300);
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});