const papers = {

    CS: [
        "Engineering Mathematics",
        "Digital Logic",
        "Computer Organization",
        "C Programming",
        "Data Structures",
        "Algorithms",
        "Operating Systems",
        "DBMS",
        "Computer Networks",
        "Theory of Computation",
        "Compiler Design"
    ],

    EC: [
        "Engineering Mathematics",
        "Networks",
        "Signals and Systems",
        "Electronic Devices",
        "Analog Circuits",
        "Digital Circuits",
        "Control Systems",
        "Communications",
        "Electromagnetics"
    ],

    EE: [
        "Engineering Mathematics",
        "Electric Circuits",
        "Electrical Machines",
        "Power Systems",
        "Control Systems",
        "Power Electronics",
        "Measurements",
        "Analog and Digital Electronics"
    ],

    ME: [
        "Engineering Mathematics",
        "Engineering Mechanics",
        "Strength of Materials",
        "Thermodynamics",
        "Fluid Mechanics",
        "Heat Transfer",
        "Manufacturing",
        "Machine Design",
        "Industrial Engineering"
    ],

    CE: [
        "Engineering Mathematics",
        "Engineering Mechanics",
        "Structural Engineering",
        "Geotechnical Engineering",
        "Fluid Mechanics",
        "Water Resources",
        "Environmental Engineering",
        "Transportation Engineering",
        "Surveying"
    ],

    CH: [
        "Engineering Mathematics",
        "Process Calculations",
        "Thermodynamics",
        "Fluid Mechanics",
        "Heat Transfer",
        "Mass Transfer",
        "Chemical Reaction Engineering",
        "Process Control"
    ],

    DA: [
        "Probability and Statistics",
        "Linear Algebra",
        "Calculus and Optimization",
        "Python Programming",
        "Data Structures",
        "Algorithms",
        "Database Management",
        "Machine Learning",
        "Artificial Intelligence"
    ],

    AE: [
        "Engineering Mathematics",
        "Aerodynamics",
        "Flight Mechanics",
        "Structures",
        "Propulsion"
    ],

    AG: [
        "Engineering Mathematics",
        "Soil and Water Conservation",
        "Farm Machinery",
        "Irrigation",
        "Food Process Engineering"
    ],

    BT: [
        "Engineering Mathematics",
        "Biochemistry",
        "Microbiology",
        "Genetics",
        "Bioprocess Engineering"
    ],

    BM: [
        "Engineering Mathematics",
        "Human Anatomy",
        "Biomedical Instrumentation",
        "Medical Imaging",
        "Biomechanics"
    ],

    CY: [
        "Physical Chemistry",
        "Organic Chemistry",
        "Inorganic Chemistry"
    ],

    MA: [
        "Calculus",
        "Linear Algebra",
        "Real Analysis",
        "Complex Analysis",
        "Abstract Algebra",
        "Differential Equations"
    ],

    PH: [
        "Mathematical Physics",
        "Classical Mechanics",
        "Electromagnetism",
        "Quantum Mechanics",
        "Thermodynamics"
    ],

    GG: [
        "Geology",
        "Geophysics",
        "Mineralogy",
        "Structural Geology"
    ],

    AR: [
        "Architecture",
        "Urban Planning",
        "Building Materials",
        "Design",
        "Planning"
    ],

    EY: [
        "Ecology",
        "Evolution",
        "Population Biology",
        "Behavioural Ecology"
    ],

    ES: [
        "Environmental Chemistry",
        "Air Pollution",
        "Water Pollution",
        "Environmental Biology"
    ],

    GE: [
        "Mathematics",
        "Surveying",
        "Remote Sensing",
        "GIS",
        "Satellite Positioning"
    ],

    IN: [
        "Engineering Mathematics",
        "Measurements",
        "Control Systems",
        "Sensors",
        "Electronics"
    ],

    MN: [
        "Engineering Mathematics",
        "Mining Methods",
        "Mine Ventilation",
        "Mine Machinery"
    ],

    MT: [
        "Engineering Mathematics",
        "Thermodynamics",
        "Physical Metallurgy",
        "Mechanical Metallurgy"
    ],

    NM: [
        "Engineering Mathematics",
        "Ship Structures",
        "Hydrodynamics",
        "Marine Engineering"
    ],

    PE: [
        "Engineering Mathematics",
        "Reservoir Engineering",
        "Drilling Engineering",
        "Production Engineering"
    ],

    PI: [
        "Engineering Mathematics",
        "Manufacturing",
        "Industrial Engineering",
        "Operations Research"
    ],

    ST: [
        "Probability",
        "Statistical Inference",
        "Regression",
        "Linear Models",
        "Sampling"
    ],

    TF: [
        "Engineering Mathematics",
        "Fibre Science",
        "Yarn Manufacturing",
        "Fabric Manufacturing"
    ],

    XE: [
        "Engineering Mathematics",
        "Selected Engineering Sections"
    ],

    XH: [
        "Reasoning and Comprehension",
        "Selected Humanities Section"
    ],

    XL: [
        "Chemistry",
        "Selected Life Science Sections"
    ]

};

papers.IT = papers.CS;

const branch = document.getElementById("branch");

const container = document.getElementById("subjects");

const user = sessionStorage.getItem("loggedIn") || "guest";

const branchKey = "gatePaper_" + user;

let currentPaper = "";
let subjects = [];
let completed = {};

function loadPaper() {

    currentPaper = branch.value;

    container.innerHTML = "";

    const visible = currentPaper !== "";

    document.getElementById("overview").hidden = !visible;

    document.getElementById("study-section").hidden = !visible;

    if (!visible) return;

    localStorage.setItem(branchKey, currentPaper);

    const key = "gateProgress_" + user + "_" + currentPaper;

    const saved = JSON.parse(
        localStorage.getItem(key) || "null"
    );

    subjects = saved
        ? saved.subjects
        : ["General Aptitude", ...(papers[currentPaper] || [])];

    completed = saved ? saved.completed : {};

    document.getElementById("subject-title").textContent =
        branch.options[branch.selectedIndex].text + " Subjects";

    renderSubjects();
}
function renderSubjects() {

    container.innerHTML = "";

    subjects.forEach((subject, index) => {

        const card = document.createElement("div");
        card.className = "subject-card";

        const title = document.createElement("h3");
        title.textContent = subject;

        const label = document.createElement("label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = !!completed[index];

        label.append(
            checkbox,
            document.createTextNode(" Subject Completed")
        );

        const status = document.createElement("p");
        status.className = "status";

        function showStatus() {
            status.textContent = checkbox.checked
                ? "Completed" : "Pending";

            status.classList.toggle("done", checkbox.checked);
        }

        showStatus();

        checkbox.addEventListener("change", () => {
            completed[index] = checkbox.checked;
            showStatus();
            saveProgress();
            updateProgress();
        });

        const deleteBtn = document.createElement("button");

        deleteBtn.type = "button";
        deleteBtn.textContent = "🗑 Delete Subject";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {

            if (!confirm("Delete " + subject + "?")) return;

            subjects.splice(index, 1);

            const updated = {};

            subjects.forEach((s, i) => {
                const oldIndex = i >= index ? i + 1 : i;
                updated[i] = !!completed[oldIndex];
            });

            completed = updated;

            saveProgress();
            renderSubjects();
        });

        card.append(title, label, status, deleteBtn);

        container.appendChild(card);
    });

    updateProgress();
}
function saveProgress() {

    const key = "gateProgress_" + user + "_" + currentPaper;

    localStorage.setItem(key, JSON.stringify({
        subjects: subjects,
        completed: completed
    }));
}

function updateProgress() {

    const count = subjects.filter(
        (_, index) => completed[index]
    ).length;

    const percent = subjects.length
        ? Math.round(count / subjects.length * 100)
        : 0;

    document.getElementById("percentage").textContent =
        percent + "%";

    document.getElementById("progress-fill")
        .style.width = percent + "%";

    document.getElementById("count").textContent =
        count + " of " + subjects.length +
        " subjects completed";
}

branch.addEventListener("change", loadPaper);

document.getElementById("add-subject")
.addEventListener("click", () => {

    const input = document.getElementById("new-subject");

    const name = input.value.trim();

    if (!name) return;

    if (subjects.some(
        s => s.toLowerCase() === name.toLowerCase()
    )) {
        alert("Subject already exists");
        return;
    }

    subjects.push(name);

    input.value = "";

    saveProgress();
    renderSubjects();
});

const savedPaper = localStorage.getItem(branchKey);

if (savedPaper) {
    branch.value = savedPaper;
    loadPaper();
}
