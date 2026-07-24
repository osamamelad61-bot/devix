// DevTools Arabic - Educational guide sections per tool (ar + en)
(function () {
  const G = {
    "json-formatter": {
      ar: {
        what: "JSON هي طريقة لكتابة البيانات بشكل منظم يسهل على البرامج قراءته وتبادله. أداة التنسيق تعيد ترتيب النص وتضيف مسافات وفواصل أسطر لتصبح البنية واضحة للعين.",
        does: "تقوم الأداة بتحويل نص JSON المضغوط أو غير المرتب إلى شكل جميل ومنسّق مع مسافات بادئة ومحاذاة صحيحة، أو ضغطه إلى سطر واحد لتقليل حجمه.",
        when: "عند قراءة استجابة API صعبة الفهم، عند مراجعة ملفات إعدادات، عند تنظيف بيانات قبل حفظها، أو قبل رفع ملف JSON إلى مستودع git.",
        beforeCode: '{"name":"Ahmed","age":25,"skills":["JS","CSS"]}',
        afterCode: '{\n  "name": "Ahmed",\n  "age": 25,\n  "skills": ["JS", "CSS"]\n}',
        result: "أصبح النص مقروءًا وسهل التصفح ويظهر بنية البيانات بوضوح.",
        steps: ["ألصق نص JSON في مربع المدخل.", "اضغط زر «تنسيق» أو «ضغط».", "انسخ النتيجة أو نزّلها كملف."],
        faq: [
          {q: "ما الفرق بين JSON وJavaScript Object؟", a: "JSON هو نص فقط، بينما Object هو بنية داخل الكود. JSON يستخدم علامات تنصيص مزدوجة دائمًا."},
          {q: "هل ترفع الأداة بياناتي إلى خادم؟", a: "لا. كل شيء يتم داخل متصفحك ولا تغادر البيانات جهازك."},
          {q: "لماذا يظهر لي خطأ عند التنسيق؟", a: "غالبًا بسبب فاصلة زائدة أو علامة اقتباس مفردة بدل المزدوجة. استخدم JSON Validator لمعرفة موقع الخطأ."},
          {q: "ما فائدة الضغط (Minify)؟", a: "يقلل حجم الملف قبل إرساله عبر الشبكة أو تخزينه."}
        ]
      },
      en: {
        what: "JSON is a way to write data in a structured format that programs can easily read and exchange. The formatter re-indents the text so the structure becomes visually clear.",
        does: "Turns compressed or messy JSON into a pretty, indented form — or minifies it into a single line to save bytes.",
        when: "When reading a hard-to-scan API response, reviewing config files, cleaning data before saving, or committing JSON files to git.",
        beforeCode: '{"name":"Ahmed","age":25,"skills":["JS","CSS"]}',
        afterCode: '{\n  "name": "Ahmed",\n  "age": 25,\n  "skills": ["JS", "CSS"]\n}',
        result: "The text is now readable and clearly shows the data structure.",
        steps: ["Paste your JSON in the input box.", "Click Format or Minify.", "Copy the result or download it as a file."],
        faq: [
          {q: "What's the difference between JSON and a JS object?", a: "JSON is plain text; an object is a runtime structure. JSON always uses double quotes."},
          {q: "Is my data uploaded anywhere?", a: "No. Everything runs in your browser."},
          {q: "Why do I get an error while formatting?", a: "Usually a trailing comma or single quotes. Use the JSON Validator to locate it."},
          {q: "Why minify?", a: "It reduces file size for network transfer or storage."}
        ]
      }
    },
    "json-validator": {
      ar: {
        what: "أداة تفحص نص JSON وتخبرك ما إذا كان صحيحًا، وإن لم يكن كذلك تحدد موقع الخطأ بالضبط (رقم السطر والعمود).",
        does: "تكتشف الأخطاء الشائعة مثل: فاصلة زائدة، علامة اقتباس ناقصة، قوس غير مغلق، مفتاح بدون قيمة، أو استخدام علامات اقتباس مفردة.",
        when: "عند بناء استجابة API يدويًا، عند تحرير ملف إعدادات، أو عندما ترفض مكتبة قراءة JSON دون رسالة واضحة.",
        beforeCode: '{ "name": "Sara", "age": 22, }',
        afterCode: '{ "name": "Sara", "age": 22 }',
        result: "الأداة أشارت إلى الفاصلة الزائدة قبل القوس، وبعد إزالتها أصبح JSON صحيحًا.",
        steps: ["ألصق نص JSON للفحص.", "اضغط «تحقق» أو دع الفحص التلقائي يعمل.", "اقرأ رقم السطر والعمود لتصحيح الخطأ."],
        faq: [
          {q: "لماذا لا يقبل JSON التعليقات؟", a: "معيار JSON لا يدعم التعليقات (// أو /* */)، استخدم JSON5 أو JSONC لذلك."},
          {q: "هل يجب أن تكون المفاتيح بين علامتي اقتباس؟", a: "نعم دائمًا، ويجب أن تكون علامات اقتباس مزدوجة."},
          {q: "هل يمكن أن يبدأ JSON بمصفوفة؟", a: "نعم، JSON يمكن أن يكون كائنًا {} أو مصفوفة [] أو حتى قيمة بسيطة."},
          {q: "ما الفرق بين null و undefined؟", a: "JSON يدعم null فقط، لا يوجد undefined في JSON."}
        ]
      },
      en: {
        what: "A tool that checks JSON text and tells you whether it's valid — and if not, pinpoints the error's line and column.",
        does: "Detects common errors: trailing commas, missing quotes, unclosed braces, missing values, single quotes instead of double.",
        when: "When crafting an API response by hand, editing a config file, or when a library refuses your JSON without a clear message.",
        beforeCode: '{ "name": "Sara", "age": 22, }',
        afterCode: '{ "name": "Sara", "age": 22 }',
        result: "The trailing comma was flagged; removing it made the JSON valid.",
        steps: ["Paste your JSON.", "Click Validate (or wait for live check).", "Read the line/column to fix the error."],
        faq: [
          {q: "Why aren't comments allowed?", a: "The JSON spec disallows comments. Use JSON5 or JSONC if you need them."},
          {q: "Must keys be quoted?", a: "Yes, always with double quotes."},
          {q: "Can JSON start with an array?", a: "Yes, JSON can be an object, array, or a bare value."},
          {q: "null vs undefined?", a: "Only null is valid in JSON."}
        ]
      }
    },
    "base64": {
      ar: {
        what: "Base64 هو نظام لتحويل أي بيانات (نص أو صور أو ملفات) إلى نص مكوّن من حروف وأرقام آمنة للنقل عبر الأنظمة التي تدعم النص فقط.",
        does: "يشفّر النص أو الملف إلى صيغة Base64 قابلة للنسخ في أي مكان، ويفك التشفير ليعيد البيانات الأصلية.",
        when: "لتضمين صور صغيرة داخل CSS أو HTML، عند إرسال بيانات ثنائية في JSON، أو في رؤوس Authorization Basic، أو في Data URLs.",
        beforeCode: 'مرحبا بالعالم',
        afterCode: '2YXYsdit2KjYpyDYqNin2YTYudin2YTZhQ==',
        result: "تحوّل النص العربي إلى سلسلة Base64 يمكن نقلها بأمان في أي بروتوكول نصي.",
        steps: ["اكتب أو ألصق النص.", "اضغط «تشفير» أو «فك تشفير».", "انسخ النتيجة لاستخدامها."],
        faq: [
          {q: "هل Base64 نوع من التشفير الأمني؟", a: "لا، هو تحويل تمثيلي فقط ويمكن فك تشفيره بسهولة. لا تستخدمه لإخفاء أسرار."},
          {q: "لماذا يزداد حجم النص بعد التشفير؟", a: "لأن كل 3 بايتات أصلية تصبح 4 حروف، أي زيادة ~33٪."},
          {q: "لماذا تظهر علامة = في النهاية؟", a: "علامات = هي حشو (padding) لجعل الطول مضاعف 4."},
          {q: "هل يدعم العربية؟", a: "نعم، الأداة تستخدم UTF-8 لدعم كامل للحروف العربية."}
        ]
      },
      en: {
        what: "Base64 converts any data (text, images, files) into safe ASCII characters that can travel through text-only systems.",
        does: "Encodes text/files into a Base64 string safe to paste anywhere, and decodes it back to the original data.",
        when: "Embedding small images in CSS/HTML, sending binary data in JSON, Basic Authorization headers, or Data URLs.",
        beforeCode: 'Hello, World!',
        afterCode: 'SGVsbG8sIFdvcmxkIQ==',
        result: "The text becomes a Base64 string safe to send over any text protocol.",
        steps: ["Type or paste your text.", "Click Encode or Decode.", "Copy the result."],
        faq: [
          {q: "Is Base64 encryption?", a: "No — it's a reversible encoding. Don't use it to hide secrets."},
          {q: "Why does the text grow?", a: "Every 3 bytes become 4 characters — about 33% larger."},
          {q: "Why the = at the end?", a: "Padding to keep the length a multiple of 4."},
          {q: "Does it support Unicode?", a: "Yes, UTF-8 is used so Arabic and emoji work."}
        ]
      }
    },
    "uuid": {
      ar: {
        what: "UUID (Universally Unique Identifier) هو معرّف طويل عشوائي فريد عالميًا بطول 128 بت، احتمال تكراره شبه معدوم.",
        does: "يولّد معرّفات UUID v4 عشوائية آمنة تستخدم في قواعد البيانات والملفات والمستخدمين والجلسات.",
        when: "لإنشاء IDs لسجلات قاعدة البيانات دون الاعتماد على AUTO_INCREMENT، لتسمية ملفات فريدة، أو لتوليد رموز جلسات.",
        beforeCode: 'id = 1, 2, 3, 4 ...',
        afterCode: 'a3f1c9d4-8b2e-4a7f-9c1d-6f2b8e3a1d5c\n7e2b4d3f-1a9c-4e8b-b2f6-3c9d1a5e8f2b',
        result: "بدل الاعتماد على أرقام متسلسلة قابلة للتخمين، لديك معرّفات فريدة عالميًا وآمنة.",
        steps: ["اختر عدد المعرّفات المطلوبة.", "اضغط «توليد».", "انسخ أو نزّل النتيجة."],
        faq: [
          {q: "هل يمكن أن يتكرر UUID؟", a: "الاحتمال ضئيل جدًا لدرجة أنه يُعتبر مستحيلًا عمليًا."},
          {q: "ما الفرق بين UUID v4 وv1؟", a: "v1 يعتمد على الوقت وعنوان MAC، بينما v4 عشوائي بالكامل وأكثر خصوصية."},
          {q: "هل هو آمن للاستخدام كرمز جلسة؟", a: "UUID v4 هنا يستخدم crypto.getRandomValues لذا آمن تشفيريًا."},
          {q: "لماذا لا أستخدم أرقام تسلسلية؟", a: "الأرقام التسلسلية تكشف عدد السجلات وقابلة للتخمين، UUID لا."}
        ]
      },
      en: {
        what: "A UUID is a 128-bit universally unique identifier; the chance of collision is essentially zero.",
        does: "Generates cryptographically random UUID v4 values for records, files, users, sessions and more.",
        when: "Primary keys without AUTO_INCREMENT, unique file names, session tokens, distributed system IDs.",
        beforeCode: 'id = 1, 2, 3, 4 ...',
        afterCode: 'a3f1c9d4-8b2e-4a7f-9c1d-6f2b8e3a1d5c\n7e2b4d3f-1a9c-4e8b-b2f6-3c9d1a5e8f2b',
        result: "Instead of guessable sequential numbers, you get globally unique, unpredictable IDs.",
        steps: ["Choose how many you want.", "Click Generate.", "Copy or download the list."],
        faq: [
          {q: "Can UUIDs collide?", a: "The probability is practically zero for v4."},
          {q: "v4 vs v1?", a: "v1 encodes time and MAC address; v4 is fully random and more private."},
          {q: "Safe for session tokens?", a: "Yes — our v4 uses crypto.getRandomValues."},
          {q: "Why not sequential IDs?", a: "They leak record counts and are guessable."}
        ]
      }
    },
    "password": {
      ar: {
        what: "أداة تولّد كلمات مرور عشوائية قوية تحمي حساباتك من هجمات التخمين والقواميس.",
        does: "تنشئ كلمة مرور بطول وأنواع أحرف تختارها (كبيرة، صغيرة، أرقام، رموز)، وتعرض مؤشر قوة تفاعلي.",
        when: "عند إنشاء حساب جديد، عند تدوير كلمات المرور دوريًا، أو عند الحاجة إلى مفتاح API أو رمز مؤقت آمن.",
        beforeCode: '123456\npassword\nAhmed2024',
        afterCode: 'K@9v#Lq2!pR8xZ7m',
        result: "كلمة مرور من 16 حرفًا تخلط الأحرف والأرقام والرموز يصعب جدًا تخمينها أو كسرها.",
        steps: ["اختر الطول ونوع الأحرف.", "اضغط «توليد».", "انسخها واحفظها في مدير كلمات مرور."],
        faq: [
          {q: "ما الطول المناسب لكلمة المرور؟", a: "16 حرفًا فأكثر يعتبر ممتازًا للحسابات المهمة."},
          {q: "هل تحفظ الأداة كلمات المرور؟", a: "لا، كل شيء يبقى في متصفحك فقط."},
          {q: "هل الرموز ضرورية؟", a: "تزيد القوة كثيرًا، لكن بعض المواقع لا تقبلها؛ اضبط حسب الحاجة."},
          {q: "كيف أحفظها؟", a: "استخدم مدير كلمات مرور مثل Bitwarden أو 1Password، لا تحفظها في ملف نصي."}
        ]
      },
      en: {
        what: "Generates strong random passwords that resist guessing and dictionary attacks.",
        does: "Creates a password with the length and character sets you choose (upper, lower, numbers, symbols) with a live strength meter.",
        when: "New accounts, periodic password rotation, API keys, or one-time tokens.",
        beforeCode: '123456\npassword\nAhmed2024',
        afterCode: 'K@9v#Lq2!pR8xZ7m',
        result: "A 16-char mix of letters, digits and symbols that's extremely hard to crack.",
        steps: ["Pick length and character sets.", "Click Generate.", "Copy and store it in a password manager."],
        faq: [
          {q: "Recommended length?", a: "16+ characters is excellent for important accounts."},
          {q: "Are passwords saved?", a: "No — everything stays in your browser."},
          {q: "Are symbols required?", a: "They add strength, but some sites reject them — adjust as needed."},
          {q: "How should I store them?", a: "Use a password manager like Bitwarden or 1Password."}
        ]
      }
    },
    "hash": {
      ar: {
        what: "الـ Hash هو بصمة رقمية ذات طول ثابت تُحسب من أي نص أو ملف. أي تغيير بسيط في المدخل يغير البصمة تمامًا.",
        does: "يحسب بصمات MD5 وSHA-1 وSHA-256 وSHA-512 لأي نص. يستخدم في التحقق من سلامة الملفات وتخزين كلمات المرور (مع Salt).",
        when: "للتحقق أن ملفًا نزّلته لم يتلف، مقارنة سلامة نسختين من ملف، أو لفهم آلية تخزين كلمات المرور في قواعد البيانات.",
        beforeCode: 'hello',
        afterCode: 'MD5:    5d41402abc4b2a76b9719d911017c592\nSHA256: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824',
        result: "نفس النص يعطي دائمًا نفس البصمة، لكن يستحيل عكس العملية لاستعادة النص الأصلي.",
        steps: ["اكتب النص في الأداة.", "اضغط «احسب البصمات».", "انسخ البصمة المطلوبة."],
        faq: [
          {q: "هل يمكن فك التشفير من البصمة؟", a: "لا، Hash عملية باتجاه واحد فقط."},
          {q: "أيهما أفضل MD5 أم SHA-256؟", a: "SHA-256 أكثر أمانًا. MD5 مكسور تشفيريًا ولا يُستخدم للأمان بعد الآن."},
          {q: "لماذا كلمات المرور تُخزّن كـ Hash؟", a: "حتى لو سُرّبت قاعدة البيانات، لا يمكن قراءة كلمات المرور الأصلية."},
          {q: "ما هو الـ Salt؟", a: "قيمة عشوائية تُضاف قبل الـ Hash لمنع هجمات جدول قوس قزح."}
        ]
      },
      en: {
        what: "A hash is a fixed-length fingerprint computed from any input. A tiny change in the input completely changes the hash.",
        does: "Computes MD5, SHA-1, SHA-256 and SHA-512 hashes of your text. Used for integrity checks and (with salt) password storage.",
        when: "Verifying a downloaded file, comparing two file versions, or learning how passwords are stored.",
        beforeCode: 'hello',
        afterCode: 'MD5:    5d41402abc4b2a76b9719d911017c592\nSHA256: 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824',
        result: "Same input → same hash always, but you can't reverse the process to recover the input.",
        steps: ["Enter your text.", "Click Compute.", "Copy the hash you need."],
        faq: [
          {q: "Can I reverse a hash?", a: "No, hashing is one-way."},
          {q: "MD5 or SHA-256?", a: "SHA-256 is safer. MD5 is cryptographically broken."},
          {q: "Why hash passwords?", a: "So a database leak doesn't reveal the plaintext passwords."},
          {q: "What is a salt?", a: "A random value added before hashing to defeat rainbow tables."}
        ]
      }
    },
    "timestamp": {
      ar: {
        what: "Unix Timestamp هو عدد الثواني منذ 1 يناير 1970 (UTC). طريقة موحّدة لتمثيل الوقت بغض النظر عن المنطقة الزمنية.",
        does: "يحوّل من Timestamp إلى تاريخ مقروء، ومن تاريخ إلى Timestamp، ويعرض الوقت الحالي بالثواني والملّي ثانية.",
        when: "عند العمل مع APIs تُرجع أوقاتًا كأرقام، عند تسجيل logs، أو عند مقارنة أوقاح بشكل موثوق.",
        beforeCode: '1735689600',
        afterCode: '2025-01-01T00:00:00.000Z\nمحلي: 1/1/2025 3:00:00 ص',
        result: "تحوّل الرقم إلى تاريخ مقروء بالتوقيت العالمي والمحلي، وفهمت أنه بداية عام 2025.",
        steps: ["ألصق Timestamp أو اختر تاريخًا.", "اضغط «تحويل».", "اقرأ النتيجة بالصيغة التي تناسبك."],
        faq: [
          {q: "ثواني أم ملّي ثانية؟", a: "Unix الأصلي بالثواني (10 خانات)، JavaScript يستخدم ملّي ثانية (13 خانة)."},
          {q: "لماذا 1970؟", a: "هو تاريخ اعتمده مطورو Unix كنقطة صفرية للوقت."},
          {q: "هل يتأثر بالمنطقة الزمنية؟", a: "لا، Timestamp دائمًا بـ UTC — العرض فقط قد يتغير حسب منطقتك."},
          {q: "ما مشكلة عام 2038؟", a: "أنظمة 32-bit ستفيض في 2038، لذا يُنصح باستخدام 64-bit."}
        ]
      },
      en: {
        what: "A Unix timestamp is the number of seconds since Jan 1, 1970 UTC — a timezone-independent way to represent time.",
        does: "Converts timestamps to readable dates and back, and shows the current time in seconds and milliseconds.",
        when: "Working with APIs that return numeric time, reading logs, or reliably comparing moments in time.",
        beforeCode: '1735689600',
        afterCode: '2025-01-01T00:00:00.000Z\nLocal: 1/1/2025, 3:00:00 AM',
        result: "The number becomes a readable UTC/local date — you can see it's the start of 2025.",
        steps: ["Paste a timestamp or pick a date.", "Click Convert.", "Read the format you need."],
        faq: [
          {q: "Seconds or milliseconds?", a: "Classic Unix is seconds (10 digits); JavaScript uses milliseconds (13 digits)."},
          {q: "Why 1970?", a: "Unix developers picked it as the epoch."},
          {q: "Timezone-dependent?", a: "No — the number is UTC; only the display changes with your timezone."},
          {q: "The Year 2038 problem?", a: "32-bit systems overflow in 2038; use 64-bit timestamps."}
        ]
      }
    },
    "regex": {
      ar: {
        what: "التعبيرات النمطية (Regex) هي لغة صغيرة للبحث عن أنماط داخل النصوص — مثل: كل الأرقام، كل الإيميلات، كلمة تبدأ بحرف معين.",
        does: "تختبر تعبيرك النمطي على نص وتُظلّل كل التطابقات مباشرة، وتعرض عددها.",
        when: "للبحث والاستبدال في محررات النصوص، للتحقق من صحة الإيميل ورقم الهاتف، أو لاستخراج بيانات من نصوص كبيرة.",
        beforeCode: 'اتصل بي على 0501234567 أو 0559876543',
        afterCode: 'النمط: \\d{10}\nالتطابقات: 0501234567 ، 0559876543',
        result: "استخرجت جميع أرقام الهاتف من النص بضربة واحدة.",
        steps: ["اكتب التعبير النمطي.", "اختر الأعلام (flags) مثل g وi.", "ألصق النص وشاهد التطابقات مظلّلة."],
        faq: [
          {q: "ما الفرق بين g وi؟", a: "g تبحث عن جميع التطابقات، i تتجاهل حالة الأحرف."},
          {q: "ما معنى \\d؟", a: "أي رقم من 0 إلى 9. \\w = حرف/رقم، \\s = مسافة."},
          {q: "هل Regex هو الحل الأمثل لكل شيء؟", a: "لا، لتحليل HTML أو JSON استخدم مكتبات مخصصة."},
          {q: "أين أتعلم Regex؟", a: "جرّب على regex101.com واقرأ توثيق MDN."}
        ]
      },
      en: {
        what: "Regex is a mini-language for finding patterns in text — all numbers, all emails, words starting with a letter, etc.",
        does: "Runs your regex against a text and highlights every match, showing the count.",
        when: "Editor search & replace, validating emails/phones, extracting data from large text.",
        beforeCode: 'Call me at 0501234567 or 0559876543',
        afterCode: 'Pattern: \\d{10}\nMatches: 0501234567, 0559876543',
        result: "You extracted all phone numbers in one shot.",
        steps: ["Type the regex pattern.", "Choose flags like g and i.", "Paste text and watch matches highlight."],
        faq: [
          {q: "g vs i?", a: "g = find all matches; i = case-insensitive."},
          {q: "What is \\d?", a: "Any digit 0-9. \\w = word char, \\s = whitespace."},
          {q: "Should I use regex for everything?", a: "No — use dedicated parsers for HTML or JSON."},
          {q: "Where to learn?", a: "Practice at regex101.com and read MDN docs."}
        ]
      }
    },
    "color-converter": {
      ar: {
        what: "أداة لتحويل الألوان بين الصيغ الثلاث الأشهر: HEX (مثل #6366f1)، RGB (أحمر/أخضر/أزرق)، وHSL (درجة/تشبع/إضاءة).",
        does: "تحوّل من صيغة إلى أخرى وتعرض معاينة حية للون، لتختار بسهولة اللون المناسب لتصميمك.",
        when: "عند تحويل ألوان تصميم Figma إلى CSS، عند مطابقة لون شعار، أو عند التبديل بين HSL للتحكم بالتشبع والإضاءة.",
        beforeCode: '#6366f1',
        afterCode: 'rgb(99, 102, 241)\nhsl(239, 84%, 67%)',
        result: "نفس اللون الأزرق البنفسجي معروض بثلاث صيغ يمكن استخدامها في CSS مباشرة.",
        steps: ["أدخل اللون بأي صيغة (HEX أو RGB).", "اضغط زر التحويل المناسب.", "انسخ الصيغة التي تحتاجها."],
        faq: [
          {q: "ما الفرق بين HEX وRGB؟", a: "نفس اللون، لكن HEX ست خانات ست عشرية وRGB ثلاث قيم عشرية 0-255."},
          {q: "متى أستخدم HSL؟", a: "عندما تريد تعديل الإضاءة أو التشبع بسهولة — أفضل من RGB لهذا الغرض."},
          {q: "هل HEX يدعم الشفافية؟", a: "نعم بصيغة #RRGGBBAA، أو استخدم rgba()."},
          {q: "لماذا يبدو اللون مختلفًا على شاشتي؟", a: "شاشات مختلفة تعرض الألوان بشكل مختلف؛ استخدم شاشة معايرة لتصميم دقيق."}
        ]
      },
      en: {
        what: "Converts colors between the three common formats: HEX (#6366f1), RGB (red/green/blue), and HSL (hue/saturation/lightness).",
        does: "Converts between formats and shows a live color preview so you can pick the right value for your design.",
        when: "Turning Figma colors into CSS, matching a brand color, or switching to HSL to tweak saturation and lightness.",
        beforeCode: '#6366f1',
        afterCode: 'rgb(99, 102, 241)\nhsl(239, 84%, 67%)',
        result: "The same indigo shown in three formats ready to drop into CSS.",
        steps: ["Enter a color in any format.", "Click the appropriate convert button.", "Copy the format you need."],
        faq: [
          {q: "HEX vs RGB?", a: "Same color; HEX is six hex digits, RGB is three 0-255 values."},
          {q: "When to use HSL?", a: "When you want to tweak lightness or saturation easily."},
          {q: "Does HEX support alpha?", a: "Yes via #RRGGBBAA, or use rgba()."},
          {q: "Why do colors look different on my screen?", a: "Displays vary — use a calibrated screen for critical design."}
        ]
      }
    }
  };

  function esc(s) {
    return String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  }

  function render(tool, lang) {
    const data = G[tool] && G[tool][lang];
    if (!data) return "";
    const t = window.DTA_I18N ? window.DTA_I18N.t : (k) => k;
    const faq = data.faq.map(f =>
      `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
    ).join("");
    const steps = data.steps.map(s => `<li>${esc(s)}</li>`).join("");
    return `
      <section class="guide">
        <div class="guide-block">
          <h2 class="guide-title">💡 ${esc(t("guide.what", lang))}</h2>
          <p>${esc(data.what)}</p>
        </div>
        <div class="guide-block">
          <h2 class="guide-title">⚙ ${esc(t("guide.does", lang))}</h2>
          <p>${esc(data.does)}</p>
        </div>
        <div class="guide-block">
          <h2 class="guide-title">📌 ${esc(t("guide.when", lang))}</h2>
          <p>${esc(data.when)}</p>
        </div>
        <div class="guide-block">
          <h2 class="guide-title">🧪 ${esc(t("guide.example", lang))}</h2>
          <div class="guide-grid">
            <div class="guide-card">
              <div class="guide-card-title">${esc(t("guide.before", lang))}</div>
              <pre class="guide-code">${esc(data.beforeCode)}</pre>
            </div>
            <div class="guide-card">
              <div class="guide-card-title">${esc(t("guide.after", lang))}</div>
              <pre class="guide-code">${esc(data.afterCode)}</pre>
            </div>
          </div>
          <p style="margin-top:12px;color:var(--text-muted)">${esc(data.result)}</p>
        </div>
        <div class="guide-block">
          <h2 class="guide-title">🚀 ${esc(t("guide.how", lang))}</h2>
          <ol class="guide-steps">${steps}</ol>
        </div>
        <div class="guide-block">
          <h2 class="guide-title">❓ ${esc(t("guide.faq", lang))}</h2>
          <div class="faq-list">${faq}</div>
        </div>
      </section>`;
  }

  function mount() {
    const host = document.getElementById("toolGuide");
    if (!host) return;
    const tool = host.getAttribute("data-tool");
    const lang = window.DTA_I18N ? window.DTA_I18N.getLang() : "ar";
    host.innerHTML = render(tool, lang);
  }

  document.addEventListener("DOMContentLoaded", mount);
  document.addEventListener("dta:langchange", mount);
})();
