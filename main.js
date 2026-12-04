// ===== الخطوة 2: كلاس Student مع الكبسلة وحارس الأمان =====
class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // دالة مساعدة خاصة للتحقق من أي رقم بين 0 و 100
  static #validate(value, label) {
    if (value === null || value === undefined || String(value).trim() === "") {
      throw new Error(`حقل "${label}" فارغ، يرجى إدخال قيمة.`);
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
      throw new Error(`حقل "${label}" يجب أن يكون رقماً صحيحاً.`);
    }
    if (num < 0 || num > 100) {
      throw new Error(`قيمة "${label}" يجب أن تكون بين 0 و 100.`);
    }
    return num;
  }

  get name() { return this.#name; }
  set name(value) {
    if (value === null || value === undefined || String(value).trim() === "") {
      throw new Error("اسم الطالب فارغ، يرجى إدخاله.");
    }
    this.#name = String(value).trim();
  }

  get grade1() { return this.#grade1; }
  set grade1(value) { this.#grade1 = Student.#validate(value, "درجة المادة الأولى"); }

  get grade2() { return this.#grade2; }
  set grade2(value) { this.#grade2 = Student.#validate(value, "درجة المادة الثانية"); }

  get grade3() { return this.#grade3; }
  set grade3(value) { this.#grade3 = Student.#validate(value, "درجة المادة الثالثة"); }

  get attendance() { return this.#attendance; }
  set attendance(value) { this.#attendance = Student.#validate(value, "نسبة الحضور"); }

  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

// ===== الخطوة 3: التفاعل مع الشاشة =====
const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

// حماية من حقن HTML في الأسماء
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderStudents() {
  studentsBox.innerHTML = studentsList
    .map((s, i) => `<div class="student-item">${i + 1}. ${escapeHTML(s.name)}</div>`)
    .join("");
}

addBtn.onclick = function () {
  try {
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    errorBox.textContent = "";
    renderStudents();

    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

// ===== الخطوة 4: لجنة الرأفة =====
mercyBtn.onclick = function () {
  // Filter: المتوسط بين 40 و 49 (أقل من 50)
  const struggling = studentsList.filter((s) => {
    const avg = s.getAverage();
    return avg >= 40 && avg < 50;
  });

  // Map: إضافة 5 درجات رأفة
  const adjusted = struggling.map((s) => ({
    name: s.name,
    average: s.getAverage() + 5,
  }));

  // Reduce: مجموع المتوسطات الجديدة، مع منع القسمة على صفر
  const total = adjusted.reduce((sum, s) => sum + s.average, 0);
  const overall = adjusted.length > 0 ? total / adjusted.length : 0;

  if (adjusted.length === 0) {
    reportBox.innerHTML = `
      <div class="alert alert-info mb-0">لا يوجد طلاب متعثرون يستحقون الرأفة حالياً.</div>
    `;
    return;
  }

  reportBox.innerHTML = `
    <h5>📋 التقرير النهائي</h5>
    <p><strong>عدد الطلاب المتعثرين:</strong> ${adjusted.length}</p>
    <p><strong>الأسماء:</strong></p>
    <ul>
      ${adjusted
        .map((s) => `<li>${escapeHTML(s.name)} — المتوسط بعد الرأفة: ${s.average.toFixed(2)}</li>`)
        .join("")}
    </ul>
    <p class="mb-0"><strong>المتوسط العام بعد الرأفة:</strong> ${overall.toFixed(2)}</p>
  `;
};
