const questions = [

    {
        question: "What is 25% of 200?",
        options: ["25", "50", "75", "100"],
        answer: 1
    },

    {
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "32", "36"],
        answer: 2
    },

    {
        question: "What is the average of 10, 20 and 30?",
        options: ["10", "15", "20", "30"],
        answer: 2
    },

    {
        question: "If 3x = 21, what is x?",
        options: ["5", "6", "7", "8"],
        answer: 2
    },

    {
        question: "A train travels 60 km in 1 hour. What is its speed?",
        options: [
            "30 km/h",
            "40 km/h",
            "50 km/h",
            "60 km/h"
        ],
        answer: 3
    }

];

let selectedPaper = "";

function startTest() {

    selectedPaper =
        document.getElementById("paper").value;

    if (!selectedPaper) {
        alert("Please select your GATE paper.");
        return;
    }

    document.getElementById("setup").hidden = true;

    document.getElementById("test").hidden = false;

    document.getElementById("paperTitle")
        .textContent = selectedPaper;

    const container =
        document.getElementById("questions");

    container.innerHTML = "";

    questions.forEach((q, index) => {

        const card = document.createElement("div");

        card.className = "question";

        const title = document.createElement("h3");

        title.textContent =
            (index + 1) + ". " + q.question;

        card.appendChild(title);

        q.options.forEach((option, i) => {

            const label = document.createElement("label");

            const radio = document.createElement("input");

            radio.type = "radio";

            radio.name = "q" + index;

            radio.value = i;

            label.append(radio, " " + option);

            card.appendChild(label);

        });

        container.appendChild(card);

    });

}

function submitTest() {

    let score = 0;

    const review =
        document.getElementById("review");

    review.innerHTML = "";

    questions.forEach((q, index) => {

        const selected = document.querySelector(
            'input[name="q' + index + '"]:checked'
        );

        const correct = selected &&
            Number(selected.value) === q.answer;

        if (correct) {
            score++;
        }

        const card = document.createElement("div");

        card.className = "question";

        const title = document.createElement("h3");

        title.textContent = q.question;

        const status = document.createElement("p");

        status.className =
            correct ? "correct" : "incorrect";

        status.textContent = correct
            ? "Correct Answer"
            : selected
                ? "Incorrect Answer"
                : "Not Attempted";

        const answer = document.createElement("p");

        answer.textContent =
            "Correct Answer: " + q.options[q.answer];

        card.append(title, status, answer);

        review.appendChild(card);

    });

    document.getElementById("test").hidden = true;

    document.getElementById("result").hidden = false;

    document.getElementById("score").textContent =
        score + " / " + questions.length;

    const percent = Math.round(
        score / questions.length * 100
    );

    document.getElementById("percentage")
        .textContent = "Accuracy: " + percent + "%";

    const user =
        sessionStorage.getItem("loggedIn") || "guest";

    const key = "mockResults_" + user;

    const results = JSON.parse(
        localStorage.getItem(key) || "[]"
    );

    results.push({
        paper: selectedPaper,
        score: score,
        total: questions.length,
        percentage: percent,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem(key, JSON.stringify(results));

    window.scrollTo(0, 0);

}
function showTestHistory() {

    const user =
        sessionStorage.getItem("loggedIn") || "guest";

    const key = "mockResults_" + user;

    const results = JSON.parse(
        localStorage.getItem(key) || "[]"
    );

    const history =
        document.getElementById("testHistory");

    history.innerHTML = "";

    if (results.length === 0) {
        history.textContent = "No previous tests found.";
        return;
    }

    results.forEach((result, index) => {

        const card = document.createElement("div");
        card.className = "question";

        const details = document.createElement("p");

        details.textContent =
            result.paper +
            " | Score: " + result.score +
            "/" + result.total +
            " | Accuracy: " + result.percentage + "%" +
            " | Date: " + result.date;

        const button = document.createElement("button");

        button.textContent = "Delete Result";

        button.onclick = () => {

            if (!confirm("Delete this result?")) return;

            results.splice(index, 1);

            localStorage.setItem(
                key,
                JSON.stringify(results)
            );

            showTestHistory();
        };

        card.append(details, button);
        history.appendChild(card);
    });
}

showTestHistory();
