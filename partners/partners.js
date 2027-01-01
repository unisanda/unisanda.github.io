/*
  التعاونات: هذا الملف هو المكان الوحيد للتعديل.
  يغذي قسم الرئيسية وصفحة /partners/ مع بعض.
  أي حقل تتركه فاضي '' يختفي من الموقع.

  ============ الجهات (partners) ============
  id        اسم قصير بالإنجليزي بدون مسافات، وهو عنوان البطاقة في الرابط:
            unisanda.com/partners/#ubisoft  (لا تغيّره بعد النشر)
  name      اسم الجهة
  logo      ملف الشعار داخل مجلد partners/logos مثل 'logos/ubisoft.svg'
            (SVG أو PNG بخلفية شفافة). إذا تركته فاضي يظهر الاسم مكانه.
  logoBg    الخلفية ورا الشعار: 'light' للشعار الغامق (الأساسي)،
            أو 'dark' للشعار الأبيض. تبقى نفسها في كل الثيمات عشان يبان.
  type      'publisher' ناشر ألعاب | 'studio' استوديو تطوير |
            'agency' وكالة علاقات عامة | أو أي نص تكتبه
  note_ar   سطر قصير عن طبيعة التعامل
  note      نفس السطر بالإنجليزي
  status    'ongoing' مستمر | 'past' سابق | '' مخفية
  order     ترتيب العرض في المكانين: 1 أول واحد
  home      true يظهر في الرئيسية (أول 6 حسب الترتيب) | false ما يظهر

  ============ الأعمال والتغطيات (works) ============
  partners  الجهات المرتبطة بالعمل. تقدر تربطه بأكثر من جهة:
            ['ubisoft', 'pirate-pr'] فيظهر في بطاقة كل وحدة
  kind      'review' مراجعة اللعبة | 'early' تغطية مبكرة |
            'launch' بث الإطلاق | 'giveaway' سحب للمجتمع
  label_ar  اسم ثاني للعمل بدل kind (و label بالإنجليزي)، اختياري
  game      اسم اللعبة
  url       الرابط المباشر
  via       الوكالة المنسقة: id من الجهات فوق، أو اسم تكتبه. يظهر سطر
            «تغطية [اللعبة] بالتنسيق مع [الوكالة]»، والوكالة اللي لها id
            يظهر العمل في بطاقتها تلقائيًا

  مثال لعمل (انسخه داخل works وعبّه):
    { partners: ['ubisoft'], kind: 'review', game: '', url: '', via: 'pirate-pr' },

  لو اللغتين مو معبّاة كلها، يظهر النص الموجود في اللغتين.

  (Single data file for the home page block and /partners/. Empty fields are
  hidden from visitors. Used by widget.js and page.js.)
*/
window.PARTNERS = {
  partners: [
    {
      id: 'ubisoft', name: 'Ubisoft', logo: '', logoBg: 'light', type: 'publisher',
      note_ar: '', note: '', status: '', order: 1, home: true
    },
    {
      id: 'bandai-namco', name: 'Bandai Namco', logo: '', logoBg: 'light', type: 'publisher',
      note_ar: '', note: '', status: '', order: 2, home: true
    },
    {
      id: 'pirate-pr', name: 'Pirate PR', logo: '', logoBg: 'light', type: 'agency',
      note_ar: '', note: '', status: '', order: 3, home: true
    }
  ],

  works: [
  ]
};
