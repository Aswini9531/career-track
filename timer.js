const user = sessionStorage.getItem("loggedIn") || "guest";
const key = "studyTimer_" + user;

let records = JSON.parse(
    localStorage.getItem(key) || "[]"
);

let seconds = 0;
let interval = null;
let startedAt = 0;
let accumulated = 0;

function updateClock() {

    seconds = Math.floor(
        (accumulated +
        (interval !== null ? Date.now() - startedAt : 0))
        / 1000
    );

    const h = String(Math.floor(seconds / 3600))
        .padStart(2, "0");

    const m = String(Math.floor(seconds % 3600 / 60))
        .padStart(2, "0");

    const s = String(seconds % 60)
        .padStart(2, "0");

    document.getElementById("clock").textContent =
        h + ":" + m + ":" + s;
}

document.getElementById("start").onclick = () => {

    if (interval !== null) return;

    startedAt = Date.now();
    interval = setInterval(updateClock, 250);
};

document.getElementById("pause").onclick = () => {

    if (interval === null) return;

    accumulated += Date.now() - startedAt;

    clearInterval(interval);
    interval = null;

    updateClock();
};

function resetTimer() {

    clearInterval(interval);
    interval = null;
    accumulated = 0;
    seconds = 0;

    updateClock();
}

document.getElementById("reset").onclick = resetTimer;

document.getElementById("save").onclick = () => {

    const subject = document.getElementById("subject")
        .value.trim();

    updateClock();

    if (!subject) {
        alert("Enter subject name.");
        return;
    }

    if (seconds < 1) {
        alert("Start the timer first.");
        return;
    }

    records.push({
        subject: subject,
        seconds: seconds,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem(key, JSON.stringify(records));

    resetTimer();

    document.getElementById("subject").value = "";

    renderHistory();
};

function renderHistory() {

    const container = document.getElementById("history");

    container.innerHTML = "";

    let total = 0;

    if (records.length === 0) {
        container.textContent = "No study history yet.";
    }

    records.forEach((record, index) => {

        total += record.seconds;

        const card = document.createElement("div");
        card.className = "record";

        const details = document.createElement("p");

        details.textContent =
            record.subject + " | " +
            Math.floor(record.seconds / 60) + " min " +
            record.seconds % 60 + " sec | " +
            record.date;

        const deleteBtn = document.createElement("button");

        deleteBtn.type = "button";
        deleteBtn.textContent = "🗑 Delete History";
        deleteBtn.className = "delete-history";

        deleteBtn.onclick = () => {

            if (!confirm("Delete this study history?")) {
                return;
            }

            records.splice(index, 1);

            localStorage.setItem(
                key,
                JSON.stringify(records)
            );

            renderHistory();
        };

        card.append(details, deleteBtn);
        container.appendChild(card);
    });

    document.getElementById("total").textContent =
        Math.floor(total / 3600) + " hrs " +
        Math.floor(total % 3600 / 60) + " min " +
        total % 60 + " sec";
}

renderHistory();
