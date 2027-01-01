
const student = JSON.parse(localStorage.getItem("student"));

if (!student || !sessionStorage.getItem("loggedIn")) {
    location.replace("index.html");
} else {
    const key = "skills-" + student.email.toLowerCase();

    let skills = JSON.parse(localStorage.getItem(key) || "[]");

    const form = document.getElementById("skillForm");
    const list = document.getElementById("skillsList");

    function save() {
        localStorage.setItem(key, JSON.stringify(skills));
        display();
    }

    function display() {
        list.innerHTML = "";

        const total = skills.reduce(
            (sum, skill) => sum + skill.progress, 0
        );

        const average = skills.length
            ? Math.round(total / skills.length) : 0;

        document.getElementById("overall").textContent =
            average + "%";

        skills.forEach((skill, i) => {
            const card = document.createElement("div");
            card.className = "skill";

            const title = document.createElement("h3");
            title.textContent = skill.name;

            const details = document.createElement("p");
            details.textContent =
                skill.level + " | " + skill.progress + "%";

            const bar = document.createElement("div");
            bar.className = "bar";

            const fill = document.createElement("div");
            fill.className = "fill";
            fill.style.width = skill.progress + "%";
            bar.appendChild(fill);

            const actions = document.createElement("div");
            actions.className = "actions";

            const edit = document.createElement("button");
            edit.textContent = "Update Progress";
            edit.onclick = () => {
                const value = prompt(
                    "Enter progress (0-100)", skill.progress
                );

                if (value === null || value.trim() === "") return;

                const number = Number(value);

                if (Number.isFinite(number) &&
                    number >= 0 && number <= 100) {
                    skill.progress = Math.round(number);
                    save();
                } else {
                    alert("Enter a number between 0 and 100.");
                }
            };

            const remove = document.createElement("button");
            remove.className = "delete";
            remove.textContent = "Delete";
            remove.onclick = () => {
                if (confirm("Delete this skill?")) {
                    skills.splice(i, 1);
                    save();
                }
            };

            actions.append(edit, remove);
            card.append(title, details, bar, actions);
            list.appendChild(card);
        });
    }

    form.addEventListener("submit", e => {
        e.preventDefault();

        const name = document.getElementById("skillName")
            .value.trim();

        if (!name) return;

        skills.push({
            name: name,
            level: document.getElementById("level").value,
            progress: Number(
                document.getElementById("progress").value
            )
        });

        save();
        form.reset();
    });

    display();
}
