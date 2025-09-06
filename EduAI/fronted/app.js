const API_URL = "http://localhost:5000/api";

// تسجيل الطالب
document.getElementById("registerForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        school_type: document.getElementById("school_type").value,
        has_lessons: document.getElementById("has_lessons").value,
        lessons_subjects: document.getElementById("lessons_subjects").value,
        exam_schedule: document.getElementById("exam_schedule").value
    };

    const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const result = await res.json();
    localStorage.setItem("student_id", result.student_id);
    alert("تم التسجيل بنجاح ✅");
    window.location.href = "dashboard.html";
});

// تحميل الفيديوهات في Dashboard
async function loadVideos() {
    const student_id = localStorage.getItem("student_id");
    if (!student_id) return;

    const res = await fetch(`${API_URL}/videos/${student_id}`);
    const data = await res.json();

    const list = document.getElementById("videoList");
    if (list) {
        list.innerHTML = "";
        data.videos.forEach(v => {
            const li = document.createElement("li");
            li.innerHTML = `<b>${v.subject}:</b> <a href="${v.url}" target="_blank">${v.title}</a>`;
            list.appendChild(li);
        });
    }
}
loadVideos();

// بدء امتحان
async function startExam(subject_id) {
    localStorage.setItem("subject_id", subject_id);
    window.location.href = "exam.html";
}

// تحميل أسئلة الامتحان
async function loadExam() {
    const subject_id = localStorage.getItem("subject_id");
    if (!subject_id) return;

    const res = await fetch(`${API_URL}/exam/${subject_id}`);
    const data = await res.json();

    const form = document.getElementById("examForm");
    if (form) {
        form.innerHTML = "";
        data.questions.forEach(q => {
            const div = document.createElement("div");
            div.innerHTML = `
        <p>${q.question_text}</p>
        <label><input type="radio" name="q${q.id}" value="A"> ${q.option_a}</label><br>
        <label><input type="radio" name="q${q.id}" value="B"> ${q.option_b}</label><br>
        <label><input type="radio" name="q${q.id}" value="C"> ${q.option_c}</label><br>
        <label><input type="radio" name="q${q.id}" value="D"> ${q.option_d}</label><br>
      `;
            form.appendChild(div);
        });
    }
}
loadExam();

// تسليم الامتحان
async function submitExam() {
    const student_id = localStorage.getItem("student_id");
    const subject_id = localStorage.getItem("subject_id");
    if (!student_id || !subject_id) return;

    const resExam = await fetch(`${API_URL}/exam/${subject_id}`);
    const examData = await resExam.json();
    const exam_id = examData.exam.id;

    const answers = {};
    examData.questions.forEach(q => {
        const selected = document.querySelector(`input[name="q${q.id}"]:checked`);
        if (selected) {
            answers[q.id] = selected.value;
        }
    });

    const res = await fetch(`${API_URL}/exam/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ student_id, exam_id, answers })
    });

    const result = await res.json();
    alert(`تم تسليم الامتحان ✅ النتيجة: ${result.score}`);
    window.location.href = "dashboard.html";
}

// تحميل التقرير
async function loadReport() {
    const student_id = localStorage.getItem("student_id");
    if (!student_id) return;

    const res = await fetch(`${API_URL}/report/${student_id}`);
    const data = await res.json();

    const tbody = document.querySelector("#reportTable tbody");
    if (tbody) {
        tbody.innerHTML = "";
        data.results.forEach(r => {
            const tr = document.createElement("tr");
            tr.innerHTML = `<td>${r.exam_title}</td><td>${r.score}</td><td>${r.taken_at}</td>`;
            tbody.appendChild(tr);
        });
    }
}
loadReport();
