window.ORAL_QUESTIONS = [
  // --- 17 ORIGINAL ORAL QUESTIONS FROM THE EXAM GUIDE ---
  {
    id: "oral-1",
    question: "إيه معنى `==`؟",
    category: "أساسيات",
    isPredicted: false,
    shortAnswer: "علامة مقارنة قيمة (Equality Operator): بتقارن بين قيمتين وترجّع True لو متساويين و False لو مختلفين.",
    deepExplain:
      "في بايثون لما تحب تسأل الكمبيوتر «هل القيمة دي بتساوي القيمة دي؟» بتستخدم ==. النتيجة دايماً Boolean (يا True يا False) وبتستخدمها غالباً جوه شروط if أو while.",
    codeExample: `x = 10
print(x == 10)   # True
print(x == 5)    # False
print(5 == 5.0)  # True (نفس القيمة)`,
    altPhrasings: [
      "إيه الناتج اللي بترجّعه علامة ==؟",
      "إزاي تقارن بين قيمتين في بايثون؟"
    ]
  },
  {
    id: "oral-2",
    question: "إيه الفرق بين `=` و `==`؟",
    category: "أساسيات",
    isPredicted: false,
    shortAnswer: "`=` علامة إسناد (Assignment) بتخزّن قيمة جوه متغير، أما `==` علامة مقارنة بتسأل هل القيمتين متساويين ولا لأ.",
    deepExplain:
      "لما تكتب x = 5 إنت بتأمر بايثون يحفظ الرقم 5 جوه الصندوق اللي اسمه x. لكن لما تكتب x == 5 إنت بتسأل سؤال وإجابته True أو False. لو كتبت if x = 5: بايثون هيديك SyntaxError لأن if مستنية مقارنة مش إسناد.",
    codeExample: `x = 5          # إسناد: خزّن 5 في x
print(x == 5)  # مقارنة: True
print(x == 3)  # مقارنة: False`,
    altPhrasings: [
      "لو كتبت if x = 5: إيه اللي هيحصل؟",
      "امتى أستخدم = واحدة وامتى اتنين ==؟"
    ]
  },
  {
    id: "oral-3",
    question: "إيه الفرق بين `==` و `is`؟",
    category: "أساسيات",
    isPredicted: false,
    shortAnswer: "`==` بتقارن القيمة (Value)، أما `is` بتقارن الهوية في الذاكرة (هل المتغيرين بيشاوروا على نفس الكائن في الـ RAM).",
    deepExplain:
      "تخيّل عربيتين نفس الموديل ونفس اللون: هما متساويين في الشكل (== True)، لكن مش نفس العربية الواحدة (is False). في بايثون ليستتين فيهم [1, 2] قيمتهم متساوية، لكن كل واحدة محجوزة في مكان مختلف في الذاكرة فـ a is b بتطلع False.",
    codeExample: `a = [1, 2]
b = [1, 2]
c = a

print(a == b)  # True  (نفس القيم)
print(a is b)  # False (مكانين مختلفين في الذاكرة)
print(a is c)  # True  (نفس الكائن بالظبط)`,
    altPhrasings: [
      "هل a == b معناها إن a و b نفس الحاجة في الذاكرة؟",
      "امتى is تديك False مع إن القيمتين متساويين؟"
    ]
  },
  {
    id: "oral-4",
    question: "إيه الفرق بين NumPy و Pandas؟",
    category: "مكتبات AI",
    isPredicted: false,
    shortAnswer: "NumPy للمصفوفات الرقمية والحسابات الرياضية السريعة (Arrays)، أما Pandas للبيانات الجدولية (DataFrames) اللي فيها صفوف وأعمدة بأسماء وفلترة وتجميع.",
    deepExplain:
      "فكّر في NumPy كآلة حاسبة جبارة للمصفوفات والأرقام (زي درجات، صور، متجهات)، وغالباً كل عناصرها نفس النوع. أما Pandas فهي زي Excel جوه بايثون: جداول فيها أسماء أعمدة (الاسم، السن، الدرجة)، أنواع بيانات مختلطة، وقراءة ملفات CSV وتنظيف بيانات.",
    codeExample: `import numpy as np
arr = np.array([45, 55, 70])
print(arr + 5)  # [50 60 75] -> حسابات سريعة

# في Pandas بيكون جدول DataFrame بصفوف وأعمدة (زي ملف Excel/CSV)`,
    altPhrasings: [
      "امتى أستخدم NumPy وامتى أستخدم Pandas؟",
      "ليه في AI بنستخدم NumPy بدل الليست العادية؟"
    ]
  },
  {
    id: "oral-5",
    question: "إيه الفرق بين `for` و `while`؟",
    category: "حلقات ودوال",
    isPredicted: false,
    shortAnswer: "`for` لما عدد التكرارات معروف أو بتمشي على عناصر مجموعة (ليستة/نص/range)، أما `while` لما التكرار مربوط بشرط ومش عارف هيتكرر كام مرة.",
    deepExplain:
      "لو عندك ليستة فيها 5 طلاب، استخدم for لأنك عارف هتلف عليهم واحد واحد. لكن لو بتطلب من المستخدم يدخل باسورد صح ويفضل يحاول لحد ما يكتبها صح، استخدم while لأنك مش عارف هيغلط كام مرة (وممكن يكتبها صح من أول مرة فالشرط ميتحققش أصلاً!).",
    codeExample: `# for: عدد اللفات معروف
for i in range(3):
    print("for:", i)

# while: شغال طول ما الشرط True
x = 0
while x < 3:
    print("while:", x)
    x += 1`,
    altPhrasings: [
      "امتى تستخدم while بدل for؟",
      "لو الشرط ممكن ميتحققش، تستخدم أنهي loop؟"
    ]
  },
  {
    id: "oral-6",
    question: "إيه الفرق بين `list` و `loop`؟",
    category: "حلقات ودوال",
    isPredicted: false,
    shortAnswer: "سؤال فخ! دول حاجتين مختلفتين تماماً: `list` نوع بيانات (Data Structure) بيخزّن عناصر، أما `loop` أداة تحكم (Control Flow) بتكرر تنفيذ أوامر.",
    deepExplain:
      "الدكتور أحياناً بيسأل السؤال ده عشان يشوف إنت فاهم ولا حافظ. الليستة هي الصندوق اللي شايل البيانات [10, 20, 30]، واللوب هي الحركة اللي بنلف بيها على الصندوق ده عشان نشتغل على كل عنصر.",
    codeExample: `grades = [50, 60, 70]   # دي list (بيانات)
for g in grades:        # ده loop (تكرار)
    print(g)`,
    altPhrasings: [
      "هل ينفع نقارن بين list و loop؟",
      "إيه العلاقة بين الليست واللوب؟"
    ]
  },
  {
    id: "oral-7",
    question: "إيه الفرق بين `list` و `tuple`؟",
    category: "أنواع بيانات",
    isPredicted: false,
    shortAnswer: "الـ `list` قابلة للتعديل (Mutable) وبتتكتب بأقواس مربعة `[1, 2]`، أما الـ `tuple` غير قابلة للتعديل (Immutable) وبتتكتب بأقواس دائرية `(1, 2)`.",
    deepExplain:
      "تستخدم list لما البيانات هتتغير (تضيف درجة، تمسح عنصر، تعدل قيمة). تستخدم tuple لما البيانات ثابتة ومينفعش تتغير بالغلط (زي إحداثيات نقطة (x, y) أو أيام الأسبوع)، وكمان الـ tuple أسرع شوية وأخف في الذاكرة.",
    codeExample: `lst = [1, 2, 3]
lst[0] = 99       # مسموح

tup = (1, 2, 3)
# tup[0] = 99     # TypeError! مينفعش يتعدل`,
    altPhrasings: [
      "ليه في نوع بيانات مبيتعدلش؟",
      "لو عايز بيانات ثابتة تخزنها إزاي؟"
    ]
  },
  {
    id: "oral-8",
    question: "إيه الفرق بين `index` و `value`؟",
    category: "أنواع بيانات",
    isPredicted: false,
    shortAnswer: "الـ `index` هو رقم الموقع/الترتيب جوه الليستة (يبدأ من 0)، أما الـ `value` فهي القيمة المخزّنة جوه الموقع ده.",
    deepExplain:
      "في الليستة grades = [45, 78, 90]: الدرجة 45 هي الـ value، ومكانها (index) هو 0. والدرجة 78 هي الـ value، ومكانها (index) هو 1. لما نعمل for grade in grades بناخد الـ value، ولما نعمل for i in range(len(grades)) بناخد الـ index.",
    codeExample: `grades = [45, 78, 90]
# index:   0   1   2
print(grades[1])  # index=1 -> value=78`,
    altPhrasings: [
      "إيه الفرق بين grades[i] و i؟",
      "أول عنصر في الليستة الـ index بتاعه كام؟"
    ]
  },
  {
    id: "oral-9",
    question: "إيه الفرق بين `mutable` و `immutable`؟",
    category: "أنواع بيانات",
    isPredicted: false,
    shortAnswer: "`mutable` يعني قابل للتعديل في مكانه بعد الإنشاء (زي list و dict و set)، و `immutable` يعني مينفعش يتعدل بعد الإنشاء (زي int و float و str و tuple).",
    deepExplain:
      "لو عندك ليستة a وعدّلت فيها جوه دالة (مثلاً a.append(5))، التغيير بيسمّع بره الدالة لأنها mutable. أما النص str فهو immutable، يعني لما تعمل s = s.upper() إنت مش بتعدّل النص القديم، بايثون بيعمل نص جديد خالص.",
    codeExample: `a = [1, 2]
a.append(3)      # اتعدّلت في مكانها (mutable)

s = "hi"
# s[0] = "H"     # TypeError! النص immutable
s = "H" + s[1:]  # ده عمل نص جديد`,
    altPhrasings: [
      "لو عدّلت ليستة جوه دالة، بتتغير بره؟",
      "ليه النص (string) مش بيتعدل في مكانه؟"
    ]
  },
  {
    id: "oral-10",
    question: "إيه وظيفة دالة `len()`؟",
    category: "أساسيات",
    isPredicted: false,
    shortAnswer: "دالة جاهزة (Built-in Function) بترجّع عدد العناصر في ليستة أو تابل أو قاموس، أو عدد الحروف في نص.",
    deepExplain:
      "بترجّع دايماً رقم صحيح (int). بنستخدمها كتير جداً مع range(len(grades)) عشان نلف على الليستة بالـ index من 0 لحد آخر عنصر، وكمان عشان نحسب المتوسط sum(lst) / len(lst).",
    codeExample: `print(len([10, 20, 30]))  # 3
print(len("AI Lab"))      # 6 (المسافة بتتعد!)
print(len({}))            # 0`,
    altPhrasings: [
      "هل المسافة بتتعد جوه len() بتاعة النص؟",
      "إزاي تعرف عدد عناصر ليستة في بايثون؟"
    ]
  },
  {
    id: "oral-11",
    question: "إيه الفرق بين `print` و `return`؟",
    category: "حلقات ودوال",
    isPredicted: false,
    shortAnswer: "`print` بتعرض الكلام للمستخدم على الشاشة بس وبترجّع None، أما `return` بترجّع القيمة من الدالة للمكان اللي ناداها عشان نقدر نستخدمها في حسابات تانية، وكمان بتوقف تنفيذ الدالة.",
    deepExplain:
      "ده من أشهر أسئلة الشفوي! لو دالة عملت print(a + b) بس من غير return، وحاولت تعمل x = add(2, 3) + 5 هيديك TypeError لأن x قيمتها None! لازم return عشان القيمة تطلع بره الدالة وتكمل بيها شغل.",
    codeExample: `def bad_add(a, b):
    print(a + b)       # بتطبع بس وترجّع None

def good_add(a, b):
    return a + b       # بترجّع القيمة

x = good_add(2, 3) * 10
print(x)               # 50`,
    altPhrasings: [
      "إيه اللي بيرجع من دالة مفيهاش return؟",
      "لو الدالة طبعت بس، ينفع أستخدم ناتجها في حساب؟"
    ]
  },
  {
    id: "oral-12",
    question: "إيه الفرق بين `append` و `extend`؟",
    category: "أنواع بيانات",
    isPredicted: false,
    shortAnswer: "`append` بتضيف عنصر واحد في آخر الليستة (حتى لو كان ليستة بتحطه كعنصر واحد جواها)، أما `extend` بتفك الليستة وتضيف عناصرها عنصر عنصر.",
    deepExplain:
      "لو عندك a = [1, 2]: لما تعمل a.append([3, 4]) بتبقى [1, 2, [3, 4]] وطولها 3. لكن لما تعمل a.extend([3, 4]) بتبقى [1, 2, 3, 4] وطولها 4.",
    codeExample: `a = [1, 2]
a.append([3, 4])
print(a)  # [1, 2, [3, 4]]

b = [1, 2]
b.extend([3, 4])
print(b)  # [1, 2, 3, 4]`,
    altPhrasings: [
      "لو عملت append لليستة جوه ليستة إيه اللي هيحصل؟",
      "إزاي أدمج عناصر ليستة تانية جوه ليستتي؟"
    ]
  },
  {
    id: "oral-13",
    question: "دالة `range()` بترجّع إيه؟",
    category: "حلقات ودوال",
    isPredicted: false,
    shortAnswer: "بترجّع كائن من نوع `range` (سلسلة أرقام بتتولد عند الطلب) مش ليستة، وبتتستخدم غالباً في الـ for loop، والرقم الأخير (stop) مش محسوب.",
    deepExplain:
      "range(5) معناها 0, 1, 2, 3, 4 (الـ 5 نفسها بره!). و range(1, 6, 2) معناها ابدأ من 1، اقف قبل 6، ونط خطوتين (1, 3, 5). لو عايز تشوفها كليستة لازم تحولها بـ list(range(5)).",
    codeExample: `r = range(5)
print(type(r))    # <class 'range'>
print(list(r))    # [0, 1, 2, 3, 4]
print(list(range(2, 10, 2)))  # [2, 4, 6, 8]`,
    altPhrasings: [
      "هل range(5) فيها الرقم 5؟",
      "هل range() بترجّع list؟"
    ]
  },
  {
    id: "oral-14",
    question: "يعني إيه Slicing (التقطيع)؟",
    category: "أنواع بيانات",
    isPredicted: false,
    shortAnswer: "استخراج جزء من ليستة أو نص أو array بالصيغة `arr[start:stop:step]`، بيبدأ من start ويقف قبل stop.",
    deepExplain:
      "مثال: arr[1:4] بيجيب العناصر في الـ index رقم 1 و 2 و 3 (الـ 4 مش معانا!). ولو سيبت start فاضية [:3] بيبدأ من الأول، ولو سيبت stop فاضية [2:] بيكمل للآخر، و [::-1] بيعكس الليستة!",
    codeExample: `arr = [10, 20, 30, 40, 50]
print(arr[1:4])   # [20, 30, 40]
print(arr[:2])    # [10, 20]
print(arr[::-1])  # [50, 40, 30, 20, 10]`,
    altPhrasings: [
      "إيه ناتج arr[1:4] على ليستة؟",
      "إزاي تعكس ليستة في سطر واحد بـ slicing؟"
    ]
  },
  {
    id: "oral-15",
    question: "إزاي تحسب المجموع والمتوسط من غير مكتبة؟",
    category: "أساسيات",
    isPredicted: false,
    shortAnswer: "المجموع بدالة `sum(lst)`، والمتوسط بقسمة المجموع على العدد: `sum(lst) / len(lst)`.",
    deepExplain:
      "ولو الدكتور قالك من غير حتى sum()؟ اعمل متغير total = 0 ولف بـ for n in lst: total += n، وبعدين المتوسط هو total / len(lst) (وطبعاً تأكد إن الليستة مش فاضية عشان متقسمش على صفر).",
    codeExample: `nums = [10, 20, 30, 40]
total = sum(nums)
avg = total / len(nums)
print(total, avg)  # 100 25.0`,
    altPhrasings: [
      "إزاي تحسب المتوسط الحسابي ببايثون خام بدون NumPy؟",
      "إيه اللي يحصل لو حسبت المتوسط لليستة فاضية؟ (ZeroDivisionError)"
    ]
  },
  {
    id: "oral-16",
    question: "إيه الفرق بين `function` و `method`؟",
    category: "حلقات ودوال",
    isPredicted: false,
    shortAnswer: "الـ `function` دالة مستقلة بناديها باسمها مباشرة زي `len(x)` أو `print(x)`، أما الـ `method` فهي دالة تابعة لكائن (object) وبناديها بنقطة بعده زي `x.append(1)`.",
    deepExplain:
      "كل method هي في الأصل function مكتوبة جوه class معين، فبتشتغل على الكائن اللي قبل النقطة. عشان كده بنكتب lst.append(5) (method خاصة بالـ list)، لكن len(lst) (function عامة بتشتغل على list و str و dict وغيرها).",
    codeExample: `nums = [3, 1, 2]
print(len(nums))   # function مستقلة
nums.append(4)     # method تابعة لـ nums
nums.sort()        # method تابعة لـ nums`,
    altPhrasings: [
      "ليه بنكتب len(x) مش x.len()، وبنكتب x.append(1) مش append(x, 1)؟"
    ]
  },
  {
    id: "oral-17",
    question: "إيه اللي بيحصل لو جمعت رقم + نص في بايثون (`5 + \"a\"`)؟",
    category: "أساسيات",
    isPredicted: false,
    shortAnswer: "بيرمي `TypeError` فوراً! لأن بايثون لغة Strongly Typed ومبتعملش تحويل تلقائي بين رقم ونص؛ لازم تحوّل الرقم الأول بـ `str(5) + \"a\"`.",
    deepExplain:
      "عكس لغات تانية زي JavaScript اللي ممكن تحول 5 لنص لوحدها، بايثون بترفض وتقولك unsupported operand type(s) for +: 'int' and 'str'. الحل يا إما str(5) + 'a' أو تستخدم f-string زي f'{5}a'.",
    codeExample: `# print(5 + "a")     # TypeError!
print(str(5) + "a")  # "5a"
print(f"{5}a")       # "5a"`,
    altPhrasings: [
      "إزاي تطبع رقم جنب نص من غير error؟",
      "إيه نوع الـ Error اللي بيطلع من 5 + '5'؟"
    ]
  },

  // --- 10 PREDICTED FOLLOW-UP ORAL QUESTIONS (3rd, 4th, 5th+ STYLE QUESTIONS) ---
  {
    id: "pred-1",
    question: "إيه الفرق بين `break` و `continue` جوه الـ loop؟",
    category: "حلقات ودوال",
    isPredicted: true,
    shortAnswer: "`break` بتكسر اللوب وتخرج منه تماماً، أما `continue` بتفوّت اللفة الحالية بس وتكمل على اللفة اللي بعدها.",
    deepExplain:
      "سؤال متوقع جداً بعد سؤال for vs while! لو بتدور على طالب معين وأول ما تلاقيه مش محتاج تكمل بحث استخدم break. أما لو عايز تطبع الدرجات بس تتجاهل الدرجات السالبة وتكمل باقي الطلبة استخدم continue.",
    codeExample: `for i in range(1, 6):
    if i == 3:
        continue    # هيفوّت 3 ويكمل 4 و 5
    if i == 5:
        break       # هيخرج من اللوب عند 5
    print(i)        # يطبع: 1, 2, 4`,
    altPhrasings: [
      "إزاي توقف loop بدري لو شرط معين اتحقق؟",
      "إزاي تتخطى عنصر واحد في اللوب من غير ما توقف اللوب كله؟"
    ]
  },
  {
    id: "pred-2",
    question: "إيه الفرق بين `/` و `//` و `%` في بايثون؟",
    category: "أساسيات",
    isPredicted: true,
    shortAnswer: "`/` قسمة عادية بترجّع float، و `//` قسمة صحيحة (بترمي الكسر)، و `%` باقي القسمة (Modulo).",
    deepExplain:
      "شبه جداً سؤال الفرق بين = و ==! مثلاً مع 7 و 2: 7 / 2 = 3.5، و 7 // 2 = 3، و 7 % 2 = 1. وبنستخدم % كتير جداً عشان نعرف الرقم زوجي ولا فردي (n % 2 == 0).",
    codeExample: `print(7 / 2)   # 3.5 (قسمة عادية)
print(7 // 2)  # 3   (قسمة صحيحة)
print(7 % 2)   # 1   (باقي القسمة)`,
    altPhrasings: [
      "إزاي تعرف إذا كان الرقم زوجي ولا فردي في بايثون؟",
      "إيه ناتج 10 / 2؟ (الإجابة 5.0 مش 5 لأن / دايماً بترجّع float!)"
    ]
  },
  {
    id: "pred-3",
    question: "إيه الفرق بين `list` و `dict` و `set`؟",
    category: "أنواع بيانات",
    isPredicted: true,
    shortAnswer: "`list` مرتّبة وتسمح بالتكرار `[1, 1]`، `set` غير مرتبة ومبتسمحش بالتكرار `{1, 2}`، و `dict` بتخزّن أزواج مفتاح وقيمة `{'Ali': 90}`.",
    deepExplain:
      "امتداد طبيعي لسؤال list vs tuple! لو عايز تشيل التكرار من ليستة بسرعة، حولها لـ set(lst). ولو عايز تربط اسم كل طالب بدرجته عشان تجيبها بالاسم مش بالـ index، استخدم dict.",
    codeExample: `lst = [1, 2, 2]           # مسموح بالتكرار
st  = {1, 2, 2}           # {1, 2} بيشيل التكرار
dct = {"Ali": 90, "Mona": 85}
print(dct["Ali"])         # 90`,
    altPhrasings: [
      "إزاي تشيل العناصر المكررة من ليستة؟",
      "امتى تستخدم dictionary بدل list؟"
    ]
  },
  {
    id: "pred-4",
    question: "إيه الفرق بين `remove()` و `pop()` في الـ list؟",
    category: "أنواع بيانات",
    isPredicted: true,
    shortAnswer: "`remove(value)` بتمسح أول عنصر بالقيمة بتاعته ومبترجّعش حاجة، أما `pop(index)` بتمسح بالـ index (أو آخر عنصر لو فاضية) وبترجّع العنصر اللي اتمسح.",
    deepExplain:
      "شبه جداً سؤال append vs extend! لو معاك قيمة العنصر وعايز تمسحه استخدم remove(50). لو معاك مكانه أو عايز تسحب آخر عنصر وتستخدمه في متغير استخدم x = lst.pop().",
    codeExample: `nums = [10, 20, 30, 20]
nums.remove(20)       # بيمسح أول 20 -> [10, 30, 20]
last = nums.pop()     # بيمسح آخر عنصر ويرجّعه (20)
print(nums, last)     # [10, 30] 20`,
    altPhrasings: [
      "إزاي تمسح عنصر من ليستة بقيمته وإزاي تمسحه بمكانه؟"
    ]
  },
  {
    id: "pred-5",
    question: "يعني إيه Negative Indexing (`arr[-1]`)؟",
    category: "أنواع بيانات",
    isPredicted: true,
    shortAnswer: "العدّ من آخر الليستة! `-1` هو آخر عنصر، `-2` اللي قبله، وهكذا، من غير ما تحتاج تحسب `len(arr) - 1`.",
    deepExplain:
      "امتداد مباشر لسؤال index vs value وسؤال slicing! ميزة حلوة جداً في بايثون بتخليك تجيب آخر عنصر بسهولة arr[-1] بدل ما تكتب arr[len(arr) - 1].",
    codeExample: `arr = [10, 20, 30, 40]
print(arr[-1])  # 40 (آخر عنصر)
print(arr[-2])  # 30 (قبل الأخير)`,
    altPhrasings: [
      "إزاي تجيب آخر عنصر في ليستة في بايثون؟",
      "هل ينفع الـ index يكون بالسالب في بايثون؟"
    ]
  },
  {
    id: "pred-6",
    question: "إيه الفرق بين `sort()` و `sorted()`؟",
    category: "أنواع بيانات",
    isPredicted: true,
    shortAnswer: "`lst.sort()` ميثود بتعدّل الليستة الأصلية في مكانها وبترجّع None، أما `sorted(lst)` دالة بتعمل ليستة جديدة مرتبة وبتسيب الأصلية زي ما هي.",
    deepExplain:
      "فخ مشهور جداً في بايثون! لو كتبت x = nums.sort() قيمة x هتكون None (زي print vs return و function vs method). لو عايز تحافظ على الليستة الأصلية استخدم new_nums = sorted(nums).",
    codeExample: `a = [3, 1, 2]
b = sorted(a)   # a لسه [3, 1, 2]، و b بقت [1, 2, 3]
res = a.sort()  # a بقت [1, 2, 3]، و res = None!`,
    altPhrasings: [
      "إيه اللي بيرجع من nums.sort()؟",
      "إزاي ترتب ليستة من غير ما تعدّل الأصلية؟"
    ]
  },
  {
    id: "pred-7",
    question: "إيه اللي بيحصل لما تكتب `b = a` على ليستة وتعدّل في `b`؟",
    category: "أنواع بيانات",
    isPredicted: true,
    shortAnswer: "الليستة `a` كمان هتتغير! لأن `b = a` مش بتعمل نسخة، دي بتخلي المتغيرين يشاوروا على نفس الليستة في الذاكرة. عشان تعمل نسخة مستقلة اكتب `b = a.copy()` أو `a[:]`.",
    deepExplain:
      "بيربط بين سؤال (== vs is) وسؤال (mutable vs immutable)! في المسألة الأولى قلنا أوعى تعدل grades الأصلية. لو عملت b = grades وعدلت b، الأصلية هتبوظ لأن a is b هتكون True.",
    codeExample: `a = [1, 2, 3]
b = a           # نفس المرجع في الذاكرة!
b.append(4)
print(a)        # [1, 2, 3, 4] اتعدلت هي كمان!

c = a.copy()    # نسخة مستقلة
c.append(99)
print(a)        # [1, 2, 3, 4] متأثرتش`,
    altPhrasings: [
      "إزاي تنسخ ليستة في بايثون من غير ما التعديل يسمّع في الأصلية؟"
    ]
  },
  {
    id: "pred-8",
    question: "إيه الفرق بين `if / elif / else` وبين كذا `if` ورا بعض؟",
    category: "حلقات ودوال",
    isPredicted: true,
    shortAnswer: "في `if / elif / else` أول شرط يتحقق بيتنفذ والباقي بيتجاهل تماماً. أما كذا `if` ورا بعض فبايثون بيختبرهم كلهم وممكن أكتر من واحد يتنفذ.",
    deepExplain:
      "لو بتعمل تقديرات (ممتاز / جيد جداً / جيد / مقبول) لازم elif، لأن لو عملت if w >= 85 وبعدها if w >= 75 فالطالب اللي جايب 90 هيطبعله التقديرين مع بعض!",
    codeExample: `score = 90
if score >= 85:
    print("A")
elif score >= 75:
    print("B")   # مش هتتنفذ لأن الأولى اتحققت`,
    altPhrasings: [
      "إيه اللي هيحصل لو استخدمت if بدل elif في نظام التقديرات؟"
    ]
  },
  {
    id: "pred-9",
    question: "إيه الفرق بين `np.array` والـ Python `list` العادية؟",
    category: "مكتبات AI",
    isPredicted: true,
    shortAnswer: "الـ `np.array` أسرع بكتير وأقل في الذاكرة، وبتدعم العمليات المتجهة (`arr + 6` من غير loop)، وغالباً كل عناصرها من نوع واحد، عكس الليست العادية.",
    deepExplain:
      "بما إن في مسألة NumPy في الورقة، السؤال ده شبه مضمون في الشفوي! لو جمعت + 6 على list عادية بيديك TypeError، ولو ضربت list * 2 بيكرر الليستة ([1, 2, 1, 2]) مش بيضرب الأرقام في 2 زي NumPy!",
    codeExample: `import numpy as np
lst = [1, 2, 3]
arr = np.array([1, 2, 3])

print(lst * 2)  # [1, 2, 3, 1, 2, 3] (تكرار!)
print(arr * 2)  # [2 4 6]            (ضرب رياضي!)`,
    altPhrasings: [
      "إيه ناتج [1, 2] * 2 مقارنة بـ np.array([1, 2]) * 2؟",
      "ليه NumPy أسرع من الليست العادية؟"
    ]
  },
  {
    id: "pred-10",
    question: "إيه معنى `axis=0` و `axis=1` في NumPy؟",
    category: "مكتبات AI",
    isPredicted: true,
    shortAnswer: "في مصفوفة 2D: `axis=0` معناه اشتغل على كل عمود لوحده (رأسياً لتحت)، و `axis=1` معناه اشتغل على كل صف لوحده (أفقياً بالعرض).",
    deepExplain:
      "احفظها كده: 0 عامل زي العمود الواقف (بتجمع الصفوف نازل لتحت لكل عمود)، و 1 عامل زي السطر الأفقي (بتجمع الأعمدة ماشي بالعرض لكل صف). مثلاً لو الصفوف هي الطلاب والأعمدة هي المواد: axis=1 بيديك مجموع كل طالب، و axis=0 بيديك مجموع كل مادة.",
    codeExample: `import numpy as np
m = np.array([[10, 20],
              [30, 40]])
print(m.sum(axis=0))  # [40 60] -> مجموع كل عمود
print(m.sum(axis=1))  # [30 70] -> مجموع كل صف`,
    altPhrasings: [
      "لو عندك جدول درجات (صفوف = طلاب، أعمدة = مواد)، تستخدم أنهي axis عشان تجيب مجموع كل طالب؟ (axis=1)"
    ]
  }
];

window.ORAL_SURVIVAL_RULES = [
  {
    num: "1",
    title: "أعد السؤال بصيغتك",
    body: "قول للدكتور «قصد حضرتك الفرق بين X و Y؟» — ده بيديك ثانيتين تفكر وبيأكد إنك فاهم المطلوب."
  },
  {
    num: "2",
    title: "قول اللي فاهمه بصراحة",
    body: "«أنا فاهم إن السؤال عن كذا، واللي أعرفه عنه إن…» — جزء صح من الإجابة بيجيب درجة أفضل من السكوت."
  },
  {
    num: "3",
    title: "قول الافتراض اللي ماشي عليه",
    body: "«لو المقصود في حالة الليستات، فالإجابة كذا…» — ده بيبين إنك بتفكر بشكل منطقي."
  },
  {
    num: "4",
    title: "متخترعش إجابة!",
    body: "قول «مش متأكد من النقطة دي بالظبط» وسيب الباب مفتوح؛ الهبد بيخسر درجات أكتر بكتير من «مش متأكد»."
  }
];

window.ORAL_QUIZ_BANK = [
  {
    id: "qz-1",
    source: "original",
    question: "لو عندك a = [1, 2] و b = [1, 2]، إيه ناتج (a == b) و (a is b)؟",
    options: [
      "True و True",
      "True و False",
      "False و True",
      "False و False"
    ],
    correctIndex: 1,
    explanation: "`==` بتقارن القيم (متساوية → True)، أما `is` بتقارن هل هما نفس الكائن في الذاكرة (كل ليستة في مكان مختلف → False)."
  },
  {
    id: "qz-2",
    source: "original",
    question: "إيه اللي بيرجع من دالة في بايثون لو مكتبتش جواها return (وعملت print بس)؟",
    options: [
      "القيمة اللي اتطبعت",
      "0",
      "None",
      "بترمي SyntaxError"
    ],
    correctIndex: 2,
    explanation: "أي دالة في بايثون مفيهاش return بترجّع None تلقائياً، و print بتطبع على الشاشة فقط."
  },
  {
    id: "qz-3",
    source: "original",
    question: "لو عملت a = [1, 2] ثم a.append([3, 4])، إيه هيكون ناتج len(a)؟",
    options: [
      "4",
      "3",
      "2",
      "Error"
    ],
    correctIndex: 1,
    explanation: "`append` بتضيف الليستة `[3, 4]` كعنصر واحد جوه `a` فبتبقى `[1, 2, [3, 4]]` وطولها 3. (عكس `extend` اللي كانت هتخلي الطول 4)."
  },
  {
    id: "qz-4",
    source: "original",
    question: "إيه ناتج الكود `5 + \"a\"` في بايثون؟",
    options: [
      "\"5a\"",
      "TypeError",
      "5",
      "\"a5\""
    ],
    correctIndex: 1,
    explanation: "بايثون مبتحولش الرقم لنص تلقائياً عند الجمع، فبترمي `TypeError`. لازم تكتب `str(5) + \"a\"`."
  },
  {
    id: "qz-5",
    source: "original",
    question: "أنهي جملة بتوصف الفرق بين `list` و `loop` صح؟",
    options: [
      "الـ list أسرع من الـ loop",
      "الـ list نوع بيانات لتخزين عناصر، والـ loop أداة تحكم لتكرار أوامر (مقارنة غلط أصلاً)",
      "الـ list ثابتة والـ loop متغيرة",
      "الـ loop بتخزن أرقام بس والـ list بتخزن نصوص"
    ],
    correctIndex: 1,
    explanation: "ده سؤال فخ مشهور: الـ list هي Data Structure (بيانات)، والـ loop هي Control Flow (تكرار)."
  },
  {
    id: "qz-6",
    source: "original",
    question: "لو الشرط ممكن ميتحققش ومش عارف عدد اللفات مسبقاً، تستخدم أنهي loop؟",
    options: [
      "for loop",
      "while loop",
      "list comprehension",
      "range()"
    ],
    correctIndex: 1,
    explanation: "`while` مخصصة للتكرار المربوط بشرط لما عدد اللفات ميكونش معروف مسبقاً."
  },
  {
    id: "qz-7",
    source: "original",
    question: "أنهي نوع بيانات من دول Immutable (مينفعش يتعدّل في مكانه بعد الإنشاء)؟",
    options: [
      "list",
      "dict",
      "tuple و str",
      "set"
    ],
    correctIndex: 2,
    explanation: "الـ `tuple` والـ `str` والـ `int` كلها immutable، أما `list` و `dict` و `set` فهي mutable."
  },
  {
    id: "qz-8",
    source: "original",
    question: "إيه ناتج `arr[1:4]` على الليستة `arr = [10, 20, 30, 40, 50]`؟",
    options: [
      "[10, 20, 30, 40]",
      "[20, 30, 40]",
      "[20, 30, 40, 50]",
      "[10, 20, 30]"
    ],
    correctIndex: 1,
    explanation: "الـ slicing بيبدأ من index 1 (القيمة 20) ويقف قبل index 4 (يعني بياخد 1 و 2 و 3 بس)."
  },
  {
    id: "qz-9",
    source: "original",
    question: "إيه الفرق بين `len(x)` و `x.append(1)`؟",
    options: [
      "len هي function مستقلة، و append هي method تابعة لكائن list",
      "الاتنين methods",
      "الاتنين functions مستقلة",
      "append أسرع من len"
    ],
    correctIndex: 0,
    explanation: "الدالة المستقلة بتتكتب `len(x)`، أما الميثود فتابعة للكائن وبتتنادى بنقطة `x.append(1)`."
  },
  {
    id: "qz-10",
    source: "original",
    question: "امتى تختار Pandas بدل NumPy؟",
    options: [
      "لما يكون عندك عمليات رياضية بحتة على مصفوفات أرقام فقط",
      "لما يكون عندك بيانات جدولية (DataFrame) بأسماء أعمدة وصفوف وملفات CSV",
      "لما تكون مش عايز تستخدم Python",
      "Pandas للصور فقط و NumPy للنصوص"
    ],
    correctIndex: 1,
    explanation: "NumPy للمصفوفات الرقمية والحسابات السريعة، و Pandas للبيانات الجدولية (صفوف وأعمدة وفلترة وتجميع)."
  },
  // Predicted follow-up questions
  {
    id: "qz-11",
    source: "predicted",
    question: "[سؤال مقترح] إيه ناتج `np.array([1, 2, 3]) * 2` مقارنة بـ `[1, 2, 3] * 2`؟",
    options: [
      "الاتنين بيطلعوا [2, 4, 6]",
      "NumPy بتطلع [2 4 6] (ضرب)، والليست بتطلع [1, 2, 3, 1, 2, 3] (تكرار)",
      "الاتنين بيكرروا العناصر",
      "الليست بترمي TypeError"
    ],
    correctIndex: 1,
    explanation: "في NumPy الضرب عملية رياضية متجهة على كل عنصر، أما في Python list فالضرب في رقم بيكرر الليستة!"
  },
  {
    id: "qz-12",
    source: "predicted",
    question: "[سؤال مقترح] لو عايز تفوّت اللفة الحالية في الـ loop وتكمل باقي اللفات، بتستخدم إيه؟",
    options: [
      "break",
      "continue",
      "return",
      "stop"
    ],
    correctIndex: 1,
    explanation: "`continue` بتفوّت اللفة الحالية بس وتكمل اللوب، أما `break` بتكسر اللوب وتخرج منه تماماً."
  },
  {
    id: "qz-13",
    source: "predicted",
    question: "[سؤال مقترح] في مصفوفة NumPy ثنائية الأبعاد (2D)، إيه معنى `arr.sum(axis=0)`؟",
    options: [
      "بيجمع كل صف لوحده (أفقياً)",
      "بيجمع كل عمود لوحده (رأسياً)",
      "بيجمع العنصر الأول بس",
      "بيرجّع عدد العناصر"
    ],
    correctIndex: 1,
    explanation: "`axis=0` بيشتغل على الأعمدة (نازل لتحت)، و `axis=1` بيشتغل على الصفوف (ماشي بالعرض)."
  },
  {
    id: "qz-14",
    source: "predicted",
    question: "[سؤال مقترح] إيه ناتج `7 // 2` و `7 % 2` على الترتيب؟",
    options: [
      "3.5 و 1",
      "3 و 1",
      "3 و 0",
      "4 و 1"
    ],
    correctIndex: 1,
    explanation: "`//` قسمة صحيحة بدون كسر (3)، و `%` باقي القسمة (1)."
  },
  {
    id: "qz-15",
    source: "predicted",
    question: "[سؤال مقترح] إيه اللي بيحصل لو كتبت `a = [1, 2]; b = a; b.append(3); print(a)`؟",
    options: [
      "بيطبع [1, 2]",
      "بيطبع [1, 2, 3]",
      "بيرمي Error",
      "بيطبع None"
    ],
    correctIndex: 1,
    explanation: "`b = a` مش بتعمل نسخة جديدة، دي بتخلي الاتنين يشاوروا على نفس الليستة في الذاكرة. عشان تنسخها استخدم `a.copy()`."
  },
  {
    id: "qz-16",
    source: "predicted",
    question: "[سؤال مقترح] إيه الفرق بين `nums.sort()` و `sorted(nums)`؟",
    options: [
      "sort() بتعدّل الأصلية وترجّع None، أما sorted() بترجّع ليستة جديدة وتسيب الأصلية",
      "الاتنين بيرجّعوا ليستة جديدة",
      "sorted() بتشتغل على الأرقام بس",
      "مفيش أي فرق"
    ],
    correctIndex: 0,
    explanation: "`nums.sort()` ميثود بتعدّل في المكان وترجّع `None`، أما `sorted(nums)` دالة بترجّع نسخة جديدة مرتبة."
  },
  {
    id: "qz-17",
    source: "predicted",
    question: "[سؤال مقترح] إزاي تجيب آخر عنصر في أي ليستة `arr` بأقصر طريقة في بايثون؟",
    options: [
      "arr[last]",
      "arr[-1]",
      "arr[0]",
      "arr[len(arr)]"
    ],
    correctIndex: 1,
    explanation: "بايثون بتدعم الـ Negative Indexing: `arr[-1]` دايماً آخر عنصر. (أما `arr[len(arr)]` فبترمي IndexError!)."
  },
  {
    id: "qz-18",
    source: "predicted",
    question: "[سؤال مقترح] إيه الفرق بين `lst.remove(x)` و `lst.pop(i)`؟",
    options: [
      "remove بتمسح بالقيمة ومبترجّعش حاجة، pop بتمسح بالـ index وبترجّع العنصر الممسوح",
      "remove بتمسح بالـ index و pop بتمسح بالقيمة",
      "الاتنين بيمسحوا آخر عنصر بس",
      "pop بتمسح الليستة كلها"
    ],
    correctIndex: 0,
    explanation: "`remove(value)` بتدور على أول ظهور للقيمة وتمسحه، أما `pop(index)` بتمسح بالموقع وترجّع القيمة."
  }
];
