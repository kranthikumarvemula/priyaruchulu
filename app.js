// యాప్ రన్ అవ్వడానికి కావాల్సిన డీఫాల్ట్ మెమరీ డేటాబేస్ లోడ్ చేయడం
let currentRole = 'admin';
let usersData = JSON.parse(localStorage.getItem('sms_users_data')) || {
    admin: { username: "admin", password: "123" },
    teachers: [
        { name: "Srinivas Rao", username: "teacher1", password: "123", class: "10A" }
    ],
    students: [
        { name: "Kranthi Kumar", username: "student1", password: "123", class: "10A", conducted: 100, present: 85 },
        { name: "Ravi Teja", username: "student2", password: "123", class: "10A", conducted: 100, present: 72 }
    ]
};

// యాప్ ఓపెన్ అవ్వగానే ఈరోజు డేట్ సెట్ చేయడం
document.addEventListener("DOMContentLoaded", () => {
    localStorage.setItem('sms_users_data', JSON.stringify(usersData));
    const dateSpan = document.getElementById("currentDate");
    if(dateSpan) {
        const today = new Date();
        dateSpan.innerText = today.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    }
});

// రోల్ మార్చినప్పుడు ఇన్‌పుట్ లేబుల్స్ మార్చడం (Admin / Teacher / Student)
function setRole(role) {
    currentRole = role;
    document.querySelectorAll('.role-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const label = document.getElementById("usernameLabel");
    label.innerText = role.charAt(0).toUpperCase() + role.slice(1) + " Username";
    document.getElementById("loginError").innerText = "";
}

// లాగిన్ హ్యాండ్లింగ్ లాజిక్ (Authentication)
function handleLogin() {
    const user = document.getElementById("usernameInput").value.trim();
    const pass = document.getElementById("passwordInput").value.trim();
    const errorText = document.getElementById("loginError");

    if (!user || !pass) {
        errorText.innerText = "Please enter both fields!";
        return;
    }

    if (currentRole === 'admin') {
        if (user === usersData.admin.username && pass === usersData.admin.password) {
            switchScreen('adminDashboard');
            loadAdminData();
        } else { errorText.innerText = "Invalid Admin Credentials!"; }
    } 
    else if (currentRole === 'teacher') {
        const teacher = usersData.teachers.find(t => t.username === user && t.password === pass);
        if (teacher) {
            switchScreen('teacherDashboard');
            loadTeacherData(teacher);
        } else { errorText.innerText = "Invalid Teacher Credentials!"; }
    } 
    else if (currentRole === 'student') {
        const student = usersData.students.find(s => s.username === user && s.password === pass);
        if (student) {
            switchScreen('studentDashboard');
            loadStudentDashboard(student);
        } else { errorText.innerText = "Invalid Student Credentials!"; }
    }
}

// స్క్రీన్స్ మార్చే ఫంక్షన్
function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// ---------------- అడ్మిన్ ఆపరేషన్స్ ----------------
function loadAdminData() {
    const list = document.getElementById("teachersList");
    list.innerHTML = "";
    usersData.teachers.forEach(t => {
        list.innerHTML += `<li><strong>${t.name}</strong> (User: ${t.username}) - Class: ${t.class}</li>`;
    });
}

function createTeacher() {
    const name = document.getElementById("newTeacherName").value.trim();
    const user = document.getElementById("newTeacherUser").value.trim();
    const pass = document.getElementById("newTeacherPass").value.trim();

    if (!name || !user || !pass) { alert("Fill all fields!"); return; }

    usersData.teachers.push({ name: name, username: user, password: pass, class: "10A" });
    localStorage.setItem('sms_users_data', JSON.stringify(usersData));
    
    // ఇన్‌పుట్ బాక్సులు క్లియర్ చేయడం
    document.getElementById("newTeacherName").value = "";
    document.getElementById("newTeacherUser").value = "";
    document.getElementById("newTeacherPass").value = "";
    
    loadAdminData();
    alert("Teacher Account Created Successfully!");
}

// ---------------- టీчер ఆపరేషన్స్ ----------------
function loadTeacherData(teacher) {
    const list = document.getElementById("studentAttendanceList");
    list.innerHTML = "";
    
    usersData.students.forEach((s, index) => {
        list.innerHTML += `
            <div class="attendance-row" style="display:flex; justify-content:space-between; margin-bottom:12px; background:#fff; padding:10px; border-radius:8px; border:1px solid #e2e8f0;">
                <span><strong>${s.name}</strong></span>
                <label style="cursor:pointer; font-weight:600; color:#10b981;">
                    <input type="checkbox" id="att_${index}" checked style="transform:scale(1.3); margin-right:6px;"> Present
                </label>
            </div>`;
    });
}

function submitAttendance() {
    usersData.students.forEach((s, index) => {
        const isPresent = document.getElementById(`att_${index}`).checked;
        s.conducted += 1;
        if (isPresent) {
            s.present += 1;
        }
    });
    localStorage.setItem('sms_users_data', JSON.stringify(usersData));
    alert("Attendance Marked and Submitted Successfully!");
}

function createStudent() {
    const name = document.getElementById("newStudentName").value.trim();
    const user = document.getElementById("newStudentUser").value.trim();
    const pass = document.getElementById("newStudentPass").value.trim();

    if (!name || !user || !pass) { alert("Fill all fields!"); return; }

    usersData.students.push({ name: name, username: user, password: pass, class: "10A", conducted: 0, present: 0 });
    localStorage.setItem('sms_users_data', JSON.stringify(usersData));
    
    document.getElementById("newStudentName").value = "";
    document.getElementById("newStudentUser").value = "";
    document.getElementById("newStudentPass").value = "";
    
    alert("Student Account Created Successfully!");
}

// ---------------- స్టూడెంట్ డాష్‌బోర్డ్ లాజిక్ (Attendance Formula) ----------------
function loadStudentDashboard(student) {
    document.getElementById("studentProfileName").innerText = student.name;
    document.getElementById("statsConducted").innerText = `${student.conducted} Days`;
    document.getElementById("statsPresent").innerText = `${student.present} Days`;

    // హాజరు శాతం లెక్కించడం (Formula లాజిక్)
    let percentage = 0;
    if (student.conducted > 0) {
        percentage = Math.round((student.present / student.conducted) * 100);
    }

    // స్క్రీన్‌పై సర్కిల్ చార్ట్ అప్‌డేట్ చేయడం
    document.getElementById("attendancePercentage").innerText = `${percentage}%`;
    const circle = document.querySelector(".circle-progress");
    if(circle) {
        // సర్కిల్ చార్ట్ కలర్ అడ్జస్ట్‌మెంట్
        circle.style.background = `conic-gradient(#10b981 ${percentage}%, #e2e8f0 ${percentage}%)`;
    }
}

// లాగౌట్ ఫంక్షన్
function logout() {
    document.getElementById("usernameInput").value = "";
    document.getElementById("passwordInput").value = "";
    switchScreen('loginScreen');
}
