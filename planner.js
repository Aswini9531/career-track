const user = sessionStorage.getItem("loggedIn") || "guest";

const paper = localStorage.getItem("gatePaper_" + user) || "general";

const key = "studyPlanner_" + user + "_" + paper;

let records = JSON.parse(
    localStorage.getItem(key) || "[]"
);

const dateInput = document.getElementById("date");

const today = new Date();

dateInput.value = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

function saveRecords() {
    localStorage.setItem(key, JSON.stringify(records));
}

document.getElementById("save-goal").onclick = () => {

    const date = dateInput.value;
    const subject = document.getElementById("subject").value.trim();
    const goal = document.getElementById("goal").value.trim();
    const hours = Number(document.getElementById("hours").value);

    if (!date || !subject || !goal || hours < 0.5 ||
        hours > 24 || !Number.isFinite(hours)) {
        alert("Please enter all details correctly.");
        return;
    }

    records.push({
        date,
        subject,
        goal,
        hours,
        completed: false
    });

    saveRecords();
    renderRecords();

    document.getElementById("subject").value = "";
    document.getElementById("goal").value = "";
    document.getElementById("hours").value = "";
};

function renderRecords() {

    const container = document.getElementById("records");
    container.innerHTML = "";

    if (records.length === 0) {
        container.textContent = "No study goals added yet.";
    }

    records.forEach((record, index) => {

        const card = document.createElement("div");
        card.className = "record";

        const title = document.createElement("h3");
        title.textContent = record.subject;

        const details = document.createElement("p");
        details.textContent = "Date: " + record.date;

        const goal = document.createElement("p");
        goal.textContent = "Goal: " + record.goal;

        const hours = document.createElement("p");
        hours.textContent = "Planned hours: " + record.hours;

        const label = document.createElement("label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = record.completed;

        label.append(checkbox, " Goal Completed");

        checkbox.onchange = () => {
            record.completed = checkbox.checked;
            saveRecords();
            updateProgress();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete Goal";

        deleteBtn.onclick = () => {

            if (!confirm("Delete this study goal?")) return;

            records.splice(index, 1);
            saveRecords();
            renderRecords();
        };

        card.append(
            title, details, goal, hours, label, deleteBtn
        );

        container.appendChild(card);
    });

    updateProgress();
}

function updateProgress() {

    const completed = records.filter(
        record => record.completed
    ).length;

    const percent = records.length
        ? Math.round(completed / records.length * 100)
        : 0;

    document.getElementById("percent").textContent =
        percent + "%";

    document.getElementById("fill").style.width =
        percent + "%";

    document.getElementById("summary").textContent =
        completed + " of " + records.length +
        " goals completed";
}

renderRecords();
