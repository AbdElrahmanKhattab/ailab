window.PRACTICAL_QUESTIONS = [
  {
    id: "q1-grades",
    number: "السؤال العملي 1 (+ السؤال التاني في الورقة)",
    shortTitle: "الدرجات + البونص + Pass/Fail",
    tag: "مضمون بطريقتين مختلفتين",
    needsNumpy: false,
    summary:
      "عندك ليستة درجات طلاب، مطلوب تزوّد لكل طالب بونص، تحسب الإجمالي، وتطبع جدول فيه رقم الطالب، درجته الأصلية، الإجمالي بعد البونص، والنتيجة (Pass لو 50 أو أكتر، وFail لو أقل). والأهم: تحلها بطريقتين مختلفتين!",
    requirements: [
      "تضيف لكل طالب بونص ثابت (مثلاً 6 أو 8 درجات حسب ورقة الامتحان).",
      "تحسب الإجمالي لكل طالب بعد البونص قبل ما تقرر هو ناجح ولا راسب.",
      "تطبع جدول منظم فيه: رقم الطالب (يبدأ من 1 مش 0)، الدرجة الأصلية، الدرجة بعد البونص، والنتيجة.",
      "الشرط: لو الإجمالي >= 50 يبقى Pass، غير كده Fail.",
      "السؤال التاني في الورقة هو نفس الفكرة بالظبط بس بطريقة حل تانية (مثلاً List Comprehension بدل for loop). لو كررت نفس الطريقة مش هتاخد درجة السؤال التاني!"
    ],
    sampleInput: `grades = [45, 12, 78, 30, 55]
bonus = 6`,
    sampleOutput: `Student  Grade   After   Result
---------------------------------
1        45      51      Pass
2        12      18      Fail
3        78      84      Pass
4        30      36      Fail
5        55      61      Pass
[51, 18, 84, 36, 61]`,
    traps: [
      "الطالب الأول درجته 45: قبل البونص راسب، لكن بعد +6 بقت 51 فبقى Pass! لازم تجمع البونص الأول قبل الـ if.",
      "أوعى تعدّل على ليستة grades الأصلية نفسها لأنك محتاج تطبع الدرجة الأصلية والدرجة بعد البونص في الجدول.",
      "العدّ في Python بيبدأ من 0، لكن رقم الطالب للناس بيبدأ من 1، عشان كده بنطبع i + 1.",
      "لازم تحفظ الطريقتين (for loop + list comprehension) عشان السؤال التاني في الورقة."
    ],
    thinkingSteps: [
      "الخطوة 1: جهّز ليستة الدرجات grades ومتغير bonus.",
      "الخطوة 2: اعمل دالة add_bonus(grades, bonus) تعمل ليستة فاضية result، وتلف بـ for على كل درجة وتعمل append(grade + bonus) وترجع result.",
      "الخطوة 3: اعمل دالة print_report(grades, bonus) تطبع عنوان الجدول، وبعدين تلف بـ for i in range(len(grades)).",
      "الخطوة 4: جوه اللوب احسب total = grades[i] + bonus، وحدد status = 'Pass' if total >= 50 else 'Fail'، واطبع السطر.",
      "الخطوة 5 (للسؤال التاني): اكتب نفس الفكرة بـ List Comprehension: totals = [g + bonus for g in grades] و results = ['Pass' if t >= 50 else 'Fail' for t in totals]."
    ],
    hints: [
      "تلميح 1: عشان تطبع رقم الطالب والدرجة الأصلية سوا، استخدم for i in range(len(grades)): واطبع i + 1 و grades[i].",
      "تلميح 2: الشرط في سطر واحد بيتكتب كده: status = 'Pass' if total >= 50 else 'Fail'.",
      "تلميح 3: عشان الأعمدة تبقى متساوية تحت بعض استخدم f-string مع محاذاة لليسار زي f\"{i + 1:<9}{grades[i]:<8}\"."
    ],
    starterCode: `def add_bonus(grades, bonus):
    # اكتب الكود هنا عشان يرجّع ليستة جديدة فيها كل درجة + bonus
    pass

def print_report(grades, bonus):
    # اطبع عنوان الجدول ولف على الدرجات واطبع رقم الطالب، الدرجة، الإجمالي، Pass/Fail
    pass

grades = [45, 12, 78, 30, 55]
bonus = 6

print_report(grades, bonus)
print(add_bonus(grades, bonus))
`,
    checkCode: `
assert "add_bonus" in globals(), "لازم تعرّف الدالة add_bonus(grades, bonus)"
res = add_bonus([45, 12, 78, 30, 55], 6)
assert res == [51, 18, 84, 36, 61], f"دالة add_bonus رجّعت {res} والمفروض [51, 18, 84, 36, 61]"
res2 = add_bonus([40, 50], 8)
assert res2 == [48, 58], "تأكد إن add_bonus بتشتغل مع أي بونص مش بس 6"
assert "Pass" in __captured_stdout__ and "Fail" in __captured_stdout__, "المفروض تطبع Pass و Fail في الجدول"
assert "51" in __captured_stdout__ and "18" in __captured_stdout__, "المفروض تطبع الدرجات بعد البونص في الجدول"
`,
    solutions: [
      {
        id: "method-loop",
        title: "حل 1: for loop (بجدول منسّق)",
        badge: "السؤال الأول · تنسيق جدول",
        expectedOutput: `Student  Grade   After   Result
---------------------------------
1        45      51      Pass
2        12      18      Fail
3        78      84      Pass
4        30      36      Fail
5        55      61      Pass
[51, 18, 84, 36, 61]`,
        lines: [
          {
            code: "def add_bonus(grades, bonus):",
            title: "تعريف دالة إضافة البونص",
            explain: "بنعرّف دالة بتستقبل ليستة الدرجات وقيمة البونص كـ parameters، عشان تشتغل مع أي أرقام مش قيم ثابتة.",
            state: "الدالة جاهزة للاستدعاء بأي ليستة وأي بونص."
          },
          {
            code: "    result = []",
            title: "إنشاء ليستة فاضية للنواتج",
            explain: "بنعمل ليستة جديدة فاضية نجمع فيها الدرجات الجديدة. لو عدّلت على grades الأصلية هتبوّظ البيانات الأصلية.",
            state: "result = []"
          },
          {
            code: "    for grade in grades:",
            title: "اللف على كل درجة في الليستة",
            explain: "اللوب بيلف عنصر عنصر. المتغير grade بياخد قيمة الدرجة نفسها (45 ثم 12 ثم 78...) مش الـ index.",
            state: "أول لفة: grade = 45"
          },
          {
            code: "        result.append(grade + bonus)",
            title: "جمع البونص وإضافته في آخر الليستة",
            explain: "append بتضيف الناتج في نهاية result. أول لفة بتضيف 45 + 6 = 51.",
            state: "أول لفة: result = [51] ... وآخر لفة: [51, 18, 84, 36, 61]"
          },
          {
            code: "    return result",
            title: "إرجاع الليستة الجديدة",
            explain: "return بترجّع الليستة للمكان اللي نادى الدالة عشان نقدر نطبعها أو نخزنها في متغير (عكس print اللي بترجّع None).",
            state: "القيمة الراجعة: [51, 18, 84, 36, 61]"
          },
          {
            code: "def print_report(grades, bonus):",
            title: "تعريف دالة طباعة الجدول",
            explain: "دالة منفصلة مهمتها تطبع التقرير بشكل منسّق على الشاشة.",
            state: "تستقبل grades و bonus."
          },
          {
            code: "    print(f\"{'Student':<9}{'Grade':<8}{'After':<8}{'Result':<8}\")",
            title: "طباعة عناوين الأعمدة",
            explain: "الرمز :<9 جوه f-string معناه احجز 9 خانات ومحاذاة لليسار، وده اللي بيخلي الجدول متساوي ومرتب.",
            state: "يطبع: Student  Grade   After   Result"
          },
          {
            code: "    print(\"-\" * 33)",
            title: "طباعة خط فاصل",
            explain: "في بايثون لما تضرب نص في رقم، النص بيتكرر. هنا بيكرر الشرطة 33 مرة تحت العناوين.",
            state: "يطبع: ---------------------------------"
          },
          {
            code: "    for i in range(len(grades)):",
            title: "اللف باستخدام الـ index",
            explain: "range(len(grades)) بتديك الأرقام 0, 1, 2, 3, 4. استخدمنا الـ index هنا عشان محتاجين نطبع رقم الطالب (i + 1) وكمان نجيب grades[i].",
            state: "i بتاخد القيم: 0 ثم 1 ثم 2 ثم 3 ثم 4"
          },
          {
            code: "        total = grades[i] + bonus",
            title: "حساب الإجمالي بعد البونص",
            explain: "مهم جداً: البونص بيتجمع الأول قبل ما نعمل شرط النجاح والرسوب.",
            state: "عند i = 0: total = 45 + 6 = 51"
          },
          {
            code: "        status = \"Pass\" if total >= 50 else \"Fail\"",
            title: "تحديد ناجح أم راسب (Ternary Operator)",
            explain: "شرط مختصر في سطر واحد: لو total أكبر من أو يساوي 50 خزّن 'Pass'، غير كده خزّن 'Fail'.",
            state: "عند total = 51 ← status = 'Pass'"
          },
          {
            code: "        print(f\"{i + 1:<9}{grades[i]:<8}{total:<8}{status:<8}\")",
            title: "طباعة صف الطالب في الجدول",
            explain: "بنطبع i + 1 عشان الترقيم يبدأ من 1، ثم الدرجة الأصلية، ثم الإجمالي، ثم النتيجة بنفس مسافات الأعمدة.",
            state: "يطبع: 1        45      51      Pass"
          },
          {
            code: "grades = [45, 12, 78, 30, 55]",
            title: "بيانات درجات الطلاب",
            explain: "ليستة عادية فيها 5 درجات لتجربة الكود.",
            state: "len(grades) == 5"
          },
          {
            code: "bonus = 6",
            title: "قيمة البونص",
            explain: "متغير فيه قيمة الزيادة، سهل تغيّره لـ 8 لو الامتحان طلب 8.",
            state: "bonus = 6"
          },
          {
            code: "print_report(grades, bonus)",
            title: "تشغيل دالة الجدول",
            explain: "بنستدعي الدالة عشان تطبع الجدول الكامل على الشاشة.",
            state: "يطبع الـ 5 صفوف."
          },
          {
            code: "print(add_bonus(grades, bonus))",
            title: "طباعة الليستة الجديدة",
            explain: "بنستدعي add_bonus وبنطبع الليستة اللي رجعت منها.",
            state: "يطبع: [51, 18, 84, 36, 61]"
          }
        ]
      },
      {
        id: "method-loop-simple",
        title: "حل 2: for loop (طباعة بسيطة بدون جدول)",
        badge: "أسهل في الحفظ · بدون f-string جدول",
        expectedOutput: `Student 1 - Grade: 45 - After: 51 - Result: Pass
Student 2 - Grade: 12 - After: 18 - Result: Fail
Student 3 - Grade: 78 - After: 84 - Result: Pass
Student 4 - Grade: 30 - After: 36 - Result: Fail
Student 5 - Grade: 55 - After: 61 - Result: Pass
After bonus list: [51, 18, 84, 36, 61]`,
        lines: [
          {
            code: "grades = [45, 12, 78, 30, 55]",
            title: "ليستة الدرجات الأصلية",
            explain: "نفس البيانات اللي في السؤال بدون أي تعقيد.",
            state: "grades = [45, 12, 78, 30, 55]"
          },
          {
            code: "bonus = 6",
            title: "قيمة البونص",
            explain: "الرقم اللي هنضيفه لكل طالب (6 أو 8 حسب الورقة).",
            state: "bonus = 6"
          },
          {
            code: "after_bonus = []",
            title: "ليستة فاضية للدرجات الجديدة",
            explain: "هنجمع فيها الدرجات بعد البونص عشان منعدلش grades الأصلية.",
            state: "after_bonus = []"
          },
          {
            code: "for i in range(len(grades)):",
            title: "اللف على كل الطلاب بالـ index",
            explain: "i بتلف من 0 لـ 4 عشان نقدر نطبع Student 1, 2, 3... ونجيب الدرجة grades[i].",
            state: "أول لفة: i = 0 (يعني Student 1)"
          },
          {
            code: "    total = grades[i] + bonus",
            title: "جمع البونص قبل قرار النجاح",
            explain: "بنجمع البونص الأول عشان 45 + 6 = 51 ويبقى ناجح.",
            state: "total = 51"
          },
          {
            code: "    after_bonus.append(total)",
            title: "حفظ الدرجة الجديدة في الليستة",
            explain: "بنضيف الإجمالي في ليستة after_bonus.",
            state: "أول لفة: after_bonus = [51]"
          },
          {
            code: "    if total >= 50:",
            title: "شرط النجاح العادي",
            explain: "بدل الشرط المختصر في سطر واحد، ممكن تكتب if / else عادية جداً وسهلة القراءة.",
            state: "51 >= 50 → True"
          },
          {
            code: "        status = \"Pass\"",
            title: "حالة النجاح",
            explain: "لو الشرط اتحقق بنخزن Pass.",
            state: "status = 'Pass'"
          },
          {
            code: "    else:",
            title: "حالة الرسوب",
            explain: "لو أقل من 50 يدخل هنا.",
            state: "تتنفذ لما total < 50"
          },
          {
            code: "        status = \"Fail\"",
            title: "تخزين Fail",
            explain: "بنخزن Fail في المتغير status.",
            state: "status = 'Fail'"
          },
          {
            code: "    print(\"Student\", i + 1, \"- Grade:\", grades[i], \"- After:\", total, \"- Result:\", status)",
            title: "طباعة بسيطة بدون جدول منسّق",
            explain: "مفيش لا :<9 ولا سطر شرطات! print بتاخد القيم بينهم فواصل وبتطبعهم في سطر واضح ومنظم لوحدها.",
            state: "Student 1 - Grade: 45 - After: 51 - Result: Pass"
          },
          {
            code: "print(\"After bonus list:\", after_bonus)",
            title: "طباعة ليستة الدرجات بعد البونص",
            explain: "في الآخر بنطبع الليستة الجديدة كلها.",
            state: "After bonus list: [51, 18, 84, 36, 61]"
          }
        ]
      },
      {
        id: "method-comp",
        title: "حل 3: List Comprehension (السؤال التاني)",
        badge: "الطريقة التانية في الورقة",
        expectedOutput: `1 | 45 | 51 | Pass
2 | 12 | 18 | Fail
3 | 78 | 84 | Pass
4 | 30 | 36 | Fail
5 | 55 | 61 | Pass
Passed: 3`,
        lines: [
          {
            code: "grades = [45, 12, 78, 30, 55]",
            title: "ليستة الدرجات الأصلية",
            explain: "نفس بيانات الدرجات بدون تغيير.",
            state: "grades = [45, 12, 78, 30, 55]"
          },
          {
            code: "bonus = 6",
            title: "متغير البونص",
            explain: "الدرجات اللي هتتضاف لكل طالب.",
            state: "bonus = 6"
          },
          {
            code: "totals = [g + bonus for g in grades]",
            title: "حساب الإجمالي بـ List Comprehension",
            explain: "بدل ما نعمل ليستة فاضية و for loop و append في 4 سطور، بنعملها في سطر واحد! لكل g في grades احسب g + bonus وحطه في ليستة جديدة.",
            state: "totals = [51, 18, 84, 36, 61]"
          },
          {
            code: "results = [\"Pass\" if t >= 50 else \"Fail\" for t in totals]",
            title: "تحديد Pass/Fail بـ List Comprehension",
            explain: "لكل درجة t في totals، لو t >= 50 حط 'Pass' غير كده 'Fail'. وبكده بقى عندنا ليستة النتايج في سطر واحد.",
            state: "results = ['Pass', 'Fail', 'Pass', 'Fail', 'Pass']"
          },
          {
            code: "for i in range(len(grades)):",
            title: "اللف للطباعة",
            explain: "بنلف بالـ index عشان نطبع العناصر المتقابلة من التلات ليستات (grades و totals و results) في نفس السطر.",
            state: "i من 0 إلى 4"
          },
          {
            code: "    print(i + 1, \"|\", grades[i], \"|\", totals[i], \"|\", results[i])",
            title: "طباعة الصف",
            explain: "الـ print لما تديها كذا قيمة بينهم فاصلة بتحط مسافة تلقائياً بينهم.",
            state: "يطبع: 1 | 45 | 51 | Pass"
          },
          {
            code: "print(\"Passed:\", results.count(\"Pass\"))",
            title: "عدّ الناجحين بـ .count()",
            explain: "ميثود .count('Pass') بتعد كام مرة كلمة 'Pass' ظهرت في ليستة results. حركة شيك وممكن تتطلب!",
            state: "يطبع: Passed: 3"
          }
        ]
      }
    ],
    practices: [
      {
        id: "p1-products",
        title: "تمرين 1A — خصم 15% على أسعار المنتجات",
        description:
          "عندك ليستة منتجات فيها (اسم المنتج، السعر). مطلوب تخصم 15% من كل سعر، وتطبع جدول بالاسم والسعر الأصلي والسعر بعد الخصم، وتقول كل منتج سعره بعد الخصم 'Above 100' ولا '100 or less'.",
        hints: [
          "الخصم 15% يعني السعر بعد الخصم = price * (1 - 0.15) أو price * 0.85.",
          "تقدر تلف على ليستة من الـ tuples مباشرة كده: for name, price in products:",
          "الشرط: label = 'Above 100' if after > 100 else '100 or less'"
        ],
        starterCode: `products = [("Laptop", 800), ("Mouse", 25), ("Monitor", 150), ("Cable", 12)]
discount = 0.15

# اكتب الكود هنا لطباعة كل منتج وسعره بعد الخصم وهل هو Above 100 ولا 100 or less
`,
        checkCode: `
out = __captured_stdout__
assert "Laptop" in out and "Monitor" in out and "Mouse" in out, "تأكد إنك طبعت أسماء كل المنتجات"
assert "680" in out and "127.5" in out, "تأكد من معادلة الخصم: price * (1 - discount)"
assert "Above 100" in out and "100 or less" in out, "لازم تطبع 'Above 100' و '100 or less'"
`,
        solutionCode: `# --- الحل 1: طباعة بسيطة بدون جدول منسّق ---
products = [("Laptop", 800), ("Mouse", 25), ("Monitor", 150), ("Cable", 12)]
discount = 0.15

for name, price in products:
    after = price * (1 - discount)
    label = "Above 100" if after > 100 else "100 or less"
    print(name, "- Price:", price, "- After:", round(after, 2), "-", label)

# --- الحل 2: لو عايز تطبعها كجدول منسّق ---
# print(f"{'Product':<10}{'Price':<8}{'After':<10}{'Status'}")
# print("-" * 40)
# for name, price in products:
#     after = price * (1 - discount)
#     label = "Above 100" if after > 100 else "100 or less"
#     print(f"{name:<10}{price:<8}{after:<10.2f}{label}")`
      },
      {
        id: "p1-salaries",
        title: "تمرين 1B — زيادة المرتبات بالطريقتين (Loop + Comprehension)",
        description:
          "عندك مرتبات الموظفين salaries = [4200, 5800, 6100, 3900, 7200]. ضيف لكل موظف زيادة 500، واحسب كام موظف بقى مرتبه فوق 6000 — وحلها بالطريقتين: مرة بـ for loop (خزّن العدد في count_loop) ومرة بـ list comprehension (خزّن العدد في count_comp).",
        hints: [
          "الطريقة الأولى: اعمل new_salaries_loop فاضية، لف بـ for وأضف s + 500، وبعدين عدّ اللي > 6000.",
          "الطريقة التانية: new_salaries_comp = [s + raise_amount for s in salaries]، و count_comp = len([s for s in new_salaries_comp if s > 6000])."
        ],
        starterCode: `salaries = [4200, 5800, 6100, 3900, 7200]
raise_amount = 500

# الطريقة الأولى: for loop
new_salaries_loop = []
count_loop = 0
# أكمل الكود هنا...

# الطريقة التانية: list comprehension
new_salaries_comp = []
count_comp = 0
# أكمل الكود هنا...

print("Loop:", new_salaries_loop, "Count:", count_loop)
print("Comp:", new_salaries_comp, "Count:", count_comp)
`,
        checkCode: `
expected = [4700, 6300, 6600, 4400, 7700]
assert new_salaries_loop == expected, f"new_salaries_loop المفروض تكون {expected}"
assert new_salaries_comp == expected, f"new_salaries_comp المفروض تكون {expected}"
assert count_loop == 3, f"count_loop المفروض 3 (مش {count_loop})"
assert count_comp == 3, f"count_comp المفروض 3 (مش {count_comp})"
`,
        solutionCode: `salaries = [4200, 5800, 6100, 3900, 7200]
raise_amount = 500

# الطريقة الأولى: for loop
new_salaries_loop = []
for s in salaries:
    new_salaries_loop.append(s + raise_amount)

count_loop = 0
for s in new_salaries_loop:
    if s > 6000:
        count_loop += 1

# الطريقة التانية: list comprehension
new_salaries_comp = [s + raise_amount for s in salaries]
count_comp = len([s for s in new_salaries_comp if s > 6000])

print("Loop:", new_salaries_loop, "Count:", count_loop)
print("Comp:", new_salaries_comp, "Count:", count_comp)`
      }
    ]
  },
  {
    id: "q2-for-filter",
    number: "السؤال العملي 2",
    shortTitle: "for loop: زوّد رقم وفلتر < 100",
    tag: "زيادة ثم فلترة",
    needsNumpy: false,
    summary:
      "عندك ليستة أرقام. المطلوب باستخدام for loop تضيف رقم زيادة (extra) لكل عنصر، وبعد الزيادة تطبع بس الأرقام اللي أقل من 100.",
    requirements: [
      "تبدأ بليستة أرقام numbers ورقم زيادة extra (مثلاً 15).",
      "تلف بـ for loop وتضيف extra لكل عنصر وتخزنهم في ليستة جديدة (مثلاً bumped).",
      "تفلتر الليستة الجديدة عشان تاخد بس الأرقام اللي أقل من 100 (n < 100).",
      "تطبع الليستة بعد الزيادة، وتطبع الليستة المفلترة."
    ],
    sampleInput: `numbers = [12, 45, 88, 130, 7, 99, 100]
extra = 15`,
    sampleOutput: `after: [27, 60, 103, 145, 22, 114, 115]
less than 100: [27, 60, 22]`,
    traps: [
      "الفلترة بتحصل بعد الزيادة مش قبلها! مثلاً الرقم 88 كان أقل من 100، بس بعد +15 بقى 103 فمش هيطبع.",
      "الشرط هو n < 100 مش n <= 100؛ يعني لو رقم بعد الزيادة بقى 100 بالظبط مش أقل من 100 فمش بيطبع.",
      "الأفضل متغيرش ليستة numbers الأصلية، خزّن النتيجة في ليستة جديدة اسمها bumped."
    ],
    thinkingSteps: [
      "الخطوة 1: عرّف numbers و extra.",
      "الخطوة 2: اعمل ليستة فاضية bumped = [].",
      "الخطوة 3: اعمل for n in numbers: وجواها bumped.append(n + extra).",
      "الخطوة 4: اعمل فلترة بـ list comprehension: less_than_100 = [n for n in bumped if n < 100].",
      "الخطوة 5: اطبع bumped و less_than_100."
    ],
    hints: [
      "تلميح 1: استخدم for n in numbers: و bumped.append(n + extra).",
      "تلميح 2: الفلترة في سطر واحد: [n for n in bumped if n < 100] — أو بـ for loop تاني جواه if n < 100:."
    ],
    starterCode: `numbers = [12, 45, 88, 130, 7, 99, 100]
extra = 15

bumped = []
# 1) استخدم for loop لإضافة extra لكل رقم داخل bumped

# 2) فلتر bumped وهات الأرقام الأقل من 100 في less_than_100
less_than_100 = []

print("after:", bumped)
print("less than 100:", less_than_100)
`,
    checkCode: `
assert bumped == [27, 60, 103, 145, 22, 114, 115], f"ليستة bumped طلعت {bumped} والمفروض [27, 60, 103, 145, 22, 114, 115]"
assert less_than_100 == [27, 60, 22], f"ليستة less_than_100 طلعت {less_than_100} والمفروض [27, 60, 22]"
`,
    solutions: [
      {
        id: "q2-sol",
        title: "حل 1: for loop + List Comprehension",
        badge: "سريع ومختصر",
        expectedOutput: `after: [27, 60, 103, 145, 22, 114, 115]
less than 100: [27, 60, 22]`,
        lines: [
          {
            code: "numbers = [12, 45, 88, 130, 7, 99, 100]",
            title: "الليستة الأصلية",
            explain: "أرقام متنوعة فيها الصغير والقريب من 100 والأكبر من 100 عشان نختبر كل الحالات.",
            state: "7 أرقام في الليستة."
          },
          {
            code: "extra = 15",
            title: "قيمة الزيادة",
            explain: "الرقم اللي هيتجمع على كل عنصر.",
            state: "extra = 15"
          },
          {
            code: "bumped = []",
            title: "ليستة فاضية للناتج بعد الزيادة",
            explain: "بنجهز ليستة فاضية نضيف فيها الأرقام الجديدة بدون ما نبوّظ numbers.",
            state: "bumped = []"
          },
          {
            code: "for n in numbers:",
            title: "بداية الـ for loop",
            explain: "المتغير n بياخد كل رقم في numbers واحد ورا التاني.",
            state: "أول لفة: n = 12"
          },
          {
            code: "    bumped.append(n + extra)",
            title: "إضافة الرقم + الزيادة",
            explain: "بنجمع 15 على الرقم ونضيفه في آخر bumped.",
            state: "بعد انتهاء اللوب: [27, 60, 103, 145, 22, 114, 115]"
          },
          {
            code: "less_than_100 = [n for n in bumped if n < 100]",
            title: "الفلترة بـ List Comprehension",
            explain: "بتلف على bumped وتاخد بس العنصر n اللي بيحقق الشرط n < 100. لاحظ إن 88+15=103 اترفضت.",
            state: "less_than_100 = [27, 60, 22]"
          },
          {
            code: "print(\"after:\", bumped)",
            title: "طباعة الأرقام بعد الزيادة",
            explain: "بنطبع الليستة كلها بعد ما زوّدنا 15.",
            state: "after: [27, 60, 103, 145, 22, 114, 115]"
          },
          {
            code: "print(\"less than 100:\", less_than_100)",
            title: "طباعة الأرقام الأقل من 100",
            explain: "بنطبع الأرقام اللي عدّت الفلتر بس.",
            state: "less than 100: [27, 60, 22]"
          }
        ]
      },
      {
        id: "q2-sol-simple",
        title: "حل 2: for loop عادي + طباعة بسيطة سطر بسطر",
        badge: "بدون Comprehension",
        expectedOutput: `All after +15: [27, 60, 103, 145, 22, 114, 115]
Less than 100:
27
60
22`,
        lines: [
          {
            code: "numbers = [12, 45, 88, 130, 7, 99, 100]",
            title: "الليستة الأصلية",
            explain: "الأرقام قبل الإضافة.",
            state: "7 عناصر"
          },
          {
            code: "extra = 15",
            title: "الزيادة",
            explain: "القيمة اللي هنجمعها على كل رقم.",
            state: "extra = 15"
          },
          {
            code: "bumped = []",
            title: "ليستة النواتج بعد الزيادة",
            explain: "بنجهز ليستة فاضية نخزن فيها الأرقام الجديدة.",
            state: "bumped = []"
          },
          {
            code: "for n in numbers:",
            title: "أول for loop للزيادة",
            explain: "بنلف على كل رقم n في numbers.",
            state: "نجمع 15 لكل رقم"
          },
          {
            code: "    bumped.append(n + extra)",
            title: "تخزين الرقم بعد الزيادة",
            explain: "بنضيف n + 15 في bumped.",
            state: "bumped = [27, 60, 103, 145, 22, 114, 115]"
          },
          {
            code: "print(\"All after +15:\", bumped)",
            title: "طباعة الليستة كاملة بعد الزيادة",
            explain: "بنعرض كل العناصر بعد +15.",
            state: "All after +15: [27, 60, 103, 145, 22, 114, 115]"
          },
          {
            code: "print(\"Less than 100:\")",
            title: "عنوان الطباعة",
            explain: "سطر توضيحي قبل ما نطبع الأرقام الأقل من 100.",
            state: "Less than 100:"
          },
          {
            code: "for x in bumped:",
            title: "تاني for loop للفلترة والطباعة",
            explain: "لو مش عايز تستخدم list comprehension، اعمل for loop عادي على bumped.",
            state: "يلف على كل رقم في bumped"
          },
          {
            code: "    if x < 100:",
            title: "الشرط أقل من 100",
            explain: "بنتأكد إن الرقم أقل من 100 بالظبط (مش <= 100).",
            state: "True فقط عند 27 و 60 و 22"
          },
          {
            code: "        print(x)",
            title: "طباعة الرقم مباشرة",
            explain: "بيطبع كل رقم محقق الشرط في سطر لوحده ببساطة.",
            state: "يطبع: 27 ثم 60 ثم 22"
          }
        ]
      }
    ],
    practices: [
      {
        id: "p2-temps",
        title: "تمرين 2A — درجات الحرارة (زوّد 5 واطبع اللي فوق 30)",
        description:
          "عندك درجات حرارة temps = [22, 26, 31, 18, 25, 29]. باستخدام for loop زوّد 5 درجات على كل درجة وخزنهم في hot_temps، وبعدين فلترها في above_30 عشان تجيب بس الدرجات الأكبر من 30 (مش 30 نفسها!).",
        hints: [
          "الرقم 25 بعد +5 بيبقى 30 — الشرط فوق 30 يعني t > 30، فـ 30 مش هتدخل!",
          "above_30 = [t for t in hot_temps if t > 30]"
        ],
        starterCode: `temps = [22, 26, 31, 18, 25, 29]
increase = 5

hot_temps = []
# زوّد increase لكل درجة بـ for loop

above_30 = []
# هات الدرجات اللي أكبر من 30 بس

print("After +5:", hot_temps)
print("Above 30:", above_30)
`,
        checkCode: `
assert hot_temps == [27, 31, 36, 23, 30, 34], f"hot_temps المفروض [27, 31, 36, 23, 30, 34]"
assert above_30 == [31, 36, 34], f"above_30 المفروض [31, 36, 34] (لاحظ إن 30 مش أكبر من 30)"
`,
        solutionCode: `temps = [22, 26, 31, 18, 25, 29]
increase = 5

hot_temps = []
for t in temps:
    hot_temps.append(t + increase)

above_30 = [t for t in hot_temps if t > 30]

print("After +5:", hot_temps)
print("Above 30:", above_30)`
      },
      {
        id: "p2-even-count",
        title: "تمرين 2B — دالة عدّ الأرقام الزوجية بطريقتين",
        description:
          "اكتب دالتين: even_count_loop(nums) باستخدام for loop، و even_count_comp(nums) باستخدام list comprehension. كل دالة بتاخد ليستة أرقام وترجّع عدد الأرقام الزوجية فيها.",
        hints: [
          "الرقم بيكون زوجي لما باقي القسمة على 2 يساوي صفر: n % 2 == 0.",
          "في comprehension تقدر تعمل: return len([n for n in nums if n % 2 == 0])."
        ],
        starterCode: `def even_count_loop(nums):
    # اكتب الحل بـ for loop
    pass

def even_count_comp(nums):
    # اكتب الحل بـ list comprehension
    pass

sample = [3, 8, 11, 14, 20, 7, 2]
print("Loop:", even_count_loop(sample))
print("Comp:", even_count_comp(sample))
`,
        checkCode: `
assert even_count_loop([3, 8, 11, 14, 20, 7, 2]) == 4, "even_count_loop المفروض ترجّع 4"
assert even_count_comp([3, 8, 11, 14, 20, 7, 2]) == 4, "even_count_comp المفروض ترجّع 4"
assert even_count_loop([1, 3, 5]) == 0 and even_count_comp([2, 4]) == 2, "تأكد إن الدالتين شغالين على أي ليستة"
`,
        solutionCode: `def even_count_loop(nums):
    c = 0
    for n in nums:
        if n % 2 == 0:
            c += 1
    return c

def even_count_comp(nums):
    return len([n for n in nums if n % 2 == 0])

sample = [3, 8, 11, 14, 20, 7, 2]
print("Loop:", even_count_loop(sample))
print("Comp:", even_count_comp(sample))`
      }
    ]
  },
  {
    id: "q3-numpy",
    number: "السؤال العملي 3 — قسم NumPy",
    shortTitle: "NumPy: Vectorization & Masking",
    tag: "مكتبة NumPy",
    needsNumpy: true,
    summary:
      "إزاي تحل مسائل الدرجات والمصفوفات باستخدام NumPy من غير ما تكتب ولا for loop واحد: تحويل لـ np.array، الجمع المتجه، الفلترة بـ Boolean Mask، التصنيف بـ np.where، وحساب المتوسط والأكبر والأصغر والمجموع.",
    requirements: [
      "استيراد المكتبة بالاسم القياسي: import numpy as np.",
      "تحويل الليستة لـ NumPy array باستخدام np.array([...]).",
      "جمع البونص على كل العناصر مرة واحدة (Vectorized): totals = grades + bonus.",
      "عمل Boolean Mask (totals >= 50) وفلترة الناجحين بـ totals[totals >= 50].",
      "تصنيف كل طالب بـ np.where(totals >= 50, 'Pass', 'Fail').",
      "حساب الإحصائيات: .mean() و .max() و .min() و .sum() (ومعرفة axis=0 للأعمدة و axis=1 للصفوف في 2D)."
    ],
    sampleInput: `import numpy as np
grades = np.array([45, 12, 78, 30, 55])
bonus = 6`,
    sampleOutput: `totals: [51 18 84 36 61]
pass mask: [ True False  True False  True]
passing: [51 84 61]
labels: ['Pass' 'Fail' 'Pass' 'Fail' 'Pass']
mean/max/min/sum: 50.0 84 18 250`,
    traps: [
      "لو جمعت + 6 على ليستة Python عادية ([45, 12] + 6) هيرمي TypeError! لازم تحولها الأول لـ np.array.",
      "في Boolean Masking، القوسين المربعين جواهم الشرط: totals[totals >= 50] مش totals(totals >= 50).",
      "في مصفوفة 2D: axis=0 يعني بتجمع كل عمود (رأسياً لتحت)، و axis=1 يعني بتجمع كل صف (أفقياً بالعرض)."
    ],
    thinkingSteps: [
      "الخطوة 1: اكتب import numpy as np.",
      "الخطوة 2: حوّل الليستة لـ array: grades = np.array([45, 12, 78, 30, 55]).",
      "الخطوة 3: اجمع البونص مباشرة: totals = grades + bonus (بدون loop!).",
      "الخطوة 4: فلتر الناجحين: passing = totals[totals >= 50].",
      "الخطوة 5: اعمل التصنيف بـ np.where(totals >= 50, 'Pass', 'Fail') واحسب mean/max/min/sum."
    ],
    hints: [
      "تلميح 1: أول تشغيل لـ NumPy في المتصفح بياخد ثانيتين تحميل للمكتبة وبعدها بيشتغل فوراً.",
      "تلميح 2: np.where(الشرط, القيمة_لو_صح, القيمة_لو_غلط).",
      "تلميح 3: الدوال الإحصائية هي methods على الـ array: totals.mean(), totals.max(), totals.min(), totals.sum()."
    ],
    starterCode: `import numpy as np

grades = np.array([45, 12, 78, 30, 55])
bonus = 6

# 1) احسب totals بجمع bonus على grades مباشرة
totals = None

# 2) استخرج الدرجات الناجحة (>= 50) باستخدام boolean mask
passing = None

# 3) اعمل labels فيها "Pass" و "Fail" باستخدام np.where
labels = None

print("totals:", totals)
print("passing:", passing)
print("labels:", labels)
if totals is not None:
    print("mean/max/min/sum:", totals.mean(), totals.max(), totals.min(), totals.sum())
`,
    checkCode: `
import numpy as np
assert isinstance(totals, np.ndarray), "totals لازم تكون NumPy array"
assert np.array_equal(totals, np.array([51, 18, 84, 36, 61])), f"totals طلعت {totals} والمفروض [51 18 84 36 61]"
assert np.array_equal(passing, np.array([51, 84, 61])), f"passing طلعت {passing} والمفروض [51 84 61]"
assert np.array_equal(labels, np.array(["Pass", "Fail", "Pass", "Fail", "Pass"])), f"labels طلعت {labels}"
`,
    solutions: [
      {
        id: "q3-sol",
        title: "حل 1: NumPy كامل (Mask + np.where + إحصائيات)",
        badge: "Vectorized · بدون Loops",
        expectedOutput: `totals: [51 18 84 36 61]
pass mask: [ True False  True False  True]
passing: [51 84 61]
labels: ['Pass' 'Fail' 'Pass' 'Fail' 'Pass']
mean/max/min/sum: 50.0 84 18 250`,
        lines: [
          {
            code: "import numpy as np",
            title: "استيراد مكتبة NumPy",
            explain: "بنستورد المكتبة وبنديها اختصار np عشان نكتب np.array بدل numpy.array في كل سطر.",
            state: "المكتبة جاهزة باسم np."
          },
          {
            code: "grades = np.array([45, 12, 78, 30, 55])",
            title: "تحويل الليستة لـ NumPy Array",
            explain: "np.array بتحول الليستة العادية لمصفوفة رقمية سريعة بتدعم العمليات على كل العناصر مرة واحدة.",
            state: "grades = array([45, 12, 78, 30, 55])"
          },
          {
            code: "bonus = 6",
            title: "قيمة البونص",
            explain: "رقم عادي هنجمعه على المصفوفة كلها.",
            state: "bonus = 6"
          },
          {
            code: "totals = grades + bonus",
            title: "الجمع المتجه (Vectorized Addition)",
            explain: "دي قوة NumPy: بتجمع 6 على كل عنصر في المصفوفة دفعة واحدة من غير أي for loop!",
            state: "totals = array([51, 18, 84, 36, 61])"
          },
          {
            code: "print(\"totals:\", totals)",
            title: "طباعة الإجمالي",
            explain: "لاحظ إن مخرجات NumPy array بتتطبع بدون فواصل بين الأرقام.",
            state: "totals: [51 18 84 36 61]"
          },
          {
            code: "print(\"pass mask:\", totals >= 50)",
            title: "قناع المقارنة (Boolean Mask)",
            explain: "totals >= 50 بتقارن كل عنصر بـ 50 وترجّع array من True و False.",
            state: "[ True False  True False  True]"
          },
          {
            code: "print(\"passing:\", totals[totals >= 50])",
            title: "الفلترة بالقناع (Boolean Indexing)",
            explain: "لما تحط الـ mask جوه totals[...]، NumPy بترجّع بس العناصر اللي قصادها True.",
            state: "passing: [51 84 61]"
          },
          {
            code: "print(\"labels:\", np.where(totals >= 50, \"Pass\", \"Fail\"))",
            title: "التصنيف بـ np.where",
            explain: "زي الـ ternary if/else بس على المصفوفة كلها: لو الشرط True حط 'Pass'، لو False حط 'Fail'.",
            state: "['Pass' 'Fail' 'Pass' 'Fail' 'Pass']"
          },
          {
            code: "print(\"mean/max/min/sum:\", totals.mean(), totals.max(), totals.min(), totals.sum())",
            title: "دوال التجميع والإحصاء",
            explain: ".mean() المتوسط، .max() أكبر درجة، .min() أصغر درجة، .sum() المجموع الكلي — كلها أسرع وأقصر من أي loop.",
            state: "50.0 84 18 250"
          }
        ]
      },
      {
        id: "q3-sol-simple",
        title: "حل 2: NumPy + طباعة بسيطة لكل طالب (بدون جدول)",
        badge: "Student 1, 2, 3...",
        expectedOutput: `Student 1 | Grade: 45 | After: 51 | Result: Pass
Student 2 | Grade: 12 | After: 18 | Result: Fail
Student 3 | Grade: 78 | After: 84 | Result: Pass
Student 4 | Grade: 30 | After: 36 | Result: Fail
Student 5 | Grade: 55 | After: 61 | Result: Pass
Average: 50.0`,
        lines: [
          {
            code: "import numpy as np",
            title: "استيراد NumPy",
            explain: "بداية أي كود بيستخدم NumPy.",
            state: "المكتبة جاهزة باسم np"
          },
          {
            code: "grades = np.array([45, 12, 78, 30, 55])",
            title: "مصفوفة الدرجات",
            explain: "تحويل الليستة لمصفوفة NumPy.",
            state: "grades = array([45, 12, 78, 30, 55])"
          },
          {
            code: "totals = grades + 6",
            title: "إضافة البونص بسطر واحد",
            explain: "الجمع المتجه بيضيف 6 لكل العناصر مرة واحدة.",
            state: "totals = array([51, 18, 84, 36, 61])"
          },
          {
            code: "results = np.where(totals >= 50, \"Pass\", \"Fail\")",
            title: "تحديد Pass/Fail لكل المصفوفة",
            explain: "np.where بتطلع array جاهز بالنتايج لكل طالب.",
            state: "['Pass' 'Fail' 'Pass' 'Fail' 'Pass']"
          },
          {
            code: "for i in range(len(grades)):",
            title: "طباعة بسيطة لكل طالب بدون جدول",
            explain: "لو الدكتور طلب تطبع كل طالب لوحده بس من غير تنسيق جدول معقد، لف بـ for واطبع بالـ print العادية.",
            state: "i من 0 إلى 4"
          },
          {
            code: "    print(\"Student\", i + 1, \"| Grade:\", grades[i], \"| After:\", totals[i], \"| Result:\", results[i])",
            title: "سطر الطباعة البسيط",
            explain: "واضح ومباشر بدون :<9 أو سطور فاصلة.",
            state: "Student 1 | Grade: 45 | After: 51 | Result: Pass"
          },
          {
            code: "print(\"Average:\", totals.mean())",
            title: "طباعة المتوسط",
            explain: "بنستخدم ميثود .mean() الجاهزة في NumPy.",
            state: "Average: 50.0"
          }
        ]
      }
    ],
    practices: [
      {
        id: "p3-grades6",
        title: "تمرين 3A — 6 درجات + 10 + الناجحين + المتوسط",
        description:
          "باستخدام NumPy: اعمل array اسمه grades فيه [40, 55, 72, 33, 90, 61]، ضيف 10 لكل درجة في after، استخرج الناجحين (>= 50) في passing، واحسب المتوسط في avg واطبعهم.",
        hints: [
          "after = grades + 10",
          "passing = after[after >= 50]",
          "avg = after.mean()"
        ],
        starterCode: `import numpy as np

grades = np.array([40, 55, 72, 33, 90, 61])
# أكمل الكود هنا
after = None
passing = None
avg = None

print("after:", after)
print("passing:", passing)
print("average:", avg)
`,
        checkCode: `
import numpy as np
assert np.array_equal(after, np.array([50, 65, 82, 43, 100, 71])), f"after طلعت {after}"
assert np.array_equal(passing, np.array([50, 65, 82, 100, 71])), f"passing طلعت {passing} (لاحظ إن 50 ناجح)"
assert abs(float(avg) - 68.5) < 0.01, f"avg المفروض 68.5 وطلعت {avg}"
`,
        solutionCode: `import numpy as np

grades = np.array([40, 55, 72, 33, 90, 61])
after = grades + 10
passing = after[after >= 50]
avg = after.mean()

print("after:", after)
print("passing:", passing)
print("average:", avg)`
      },
      {
        id: "p3-prices-where",
        title: "تمرين 3B — خصم 20% + Boolean Mask + np.where",
        description:
          "عندك مصفوفة أسعار prices = np.array([100, 300, 250, 150, 500]). اعمل خصم 20% بـ vectorization في discounted، وهات الأسعار اللي أقل من 200 في cheap_prices، واستخدم np.where عشان تعمل tags فيها 'Cheap' لو أقل من 200 و 'Expensive' غير كده.",
        hints: [
          "خصم 20% يعني discounted = prices * 0.8",
          "cheap_prices = discounted[discounted < 200]",
          "tags = np.where(discounted < 200, 'Cheap', 'Expensive')"
        ],
        starterCode: `import numpy as np

prices = np.array([100, 300, 250, 150, 500])

discounted = None
cheap_prices = None
tags = None

print("discounted:", discounted)
print("cheap:", cheap_prices)
print("tags:", tags)
`,
        checkCode: `
import numpy as np
assert np.allclose(discounted, np.array([80, 240, 200, 120, 400])), f"discounted طلعت {discounted}"
assert np.allclose(cheap_prices, np.array([80, 120])), f"cheap_prices المفروض [80 120] لأن 200 مش أقل من 200"
assert np.array_equal(tags, np.array(["Cheap", "Expensive", "Expensive", "Cheap", "Expensive"])), f"tags طلعت {tags}"
`,
        solutionCode: `import numpy as np

prices = np.array([100, 300, 250, 150, 500])

discounted = prices * 0.8
cheap_prices = discounted[discounted < 200]
tags = np.where(discounted < 200, "Cheap", "Expensive")

print("discounted:", discounted)
print("cheap:", cheap_prices)
print("tags:", tags)`
      }
    ]
  }
];
