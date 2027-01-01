
const student = JSON.parse(localStorage.getItem("student"));

if (!student || !sessionStorage.getItem("loggedIn")) {
    location.replace("index.html");
}

const paths = {
    software: [
        "Learn C or Python",
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Database Management",
        "Git and GitHub",
        "Build Projects",
        "Interview Preparation"
    ],
    web: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Backend Development",
        "SQL and Databases",
        "Deploy a Full Stack Project"
    ],
    data: [
        "Python Programming",
        "Statistics and Probability",
        "NumPy and Pandas",
        "Data Visualization",
        "Machine Learning",
        "Build Data Science Projects"
    ],
    cyber: [
        "Computer Networking",
        "Linux Fundamentals",
        "Python Basics",
        "Web Security Fundamentals",
        "Ethical Security Labs",
        "Security Certifications"
    ],
    gate: [
        "Engineering Mathematics",
        "Digital Logic",
        "Computer Organization",
        "Programming and Data Structures",
        "Algorithms",
        "Operating Systems",
        "DBMS",
        "Computer Networks",
        "Theory of Computation",
        "Compiler Design",
        "General Aptitude",
        "Previous Year Questions",
        "Mock Tests"
    ]
};

const career = document.getElementById("career");
const result = document.getElementById("result");
const steps = document.getElementById("steps");

const selectionKey = "selectedCareer-" + student.email;

function loadRoadmap() {
    const path = career.value;

    if (!path) {
        result.hidden = true;
        localStorage.removeItem(selectionKey);
        return;
    }

    localStorage.setItem(selectionKey, path);

    result.hidden = false;
    steps.innerHTML = "";

    document.getElementById("careerTitle").textContent =
        career.options[career.selectedIndex].text;

    const key = "roadmap-" + student.email + "-" + path;

    const saved = JSON.parse(
        localStorage.getItem(key) || "[]"
    );

    paths[path].forEach(function(topic, i) {
        const label = document.createElement("label");
        label.className = "step";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = saved.includes(i);

        const text = document.createElement("span");
        text.textContent = (i + 1) + ". " + topic;

        label.append(checkbox, text);
        steps.appendChild(label);

        checkbox.addEventListener("change", updateProgress);
    });

    function updateProgress() {
        const boxes = [...steps.querySelectorAll("input")];
        const completed = [];

        boxes.forEach(function(box, i) {
            if (box.checked) {
                completed.push(i);
            }
        });

        const percent = Math.round(
            completed.length / boxes.length * 100
        );

        localStorage.setItem(key, JSON.stringify(completed));

        document.getElementById("percentage").textContent =
            "Progress: " + percent + "%";

        document.getElementById("progressFill").style.width =
            percent + "%";
    }

    updateProgress();
}

career.addEventListener("change", loadRoadmap);

// Restore the selected career after refreshing
const savedCareer = localStorage.getItem(selectionKey);

if (savedCareer && paths[savedCareer]) {
    career.value = savedCareer;
    loadRoadmap();
}
