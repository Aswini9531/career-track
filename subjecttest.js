const subjects = {

    AE: ["Aerodynamics", "Flight Mechanics",
        "Propulsion", "Aerospace Structures"],

    AG: ["Soil and Water Conservation",
        "Farm Machinery", "Irrigation Engineering",
        "Agricultural Processing"],

    AR: ["Building Materials", "Architecture",
        "Urban Planning", "Construction Management"],

    BM: ["Biomedical Instrumentation",
        "Medical Imaging", "Biomechanics",
        "Biomedical Signal Processing"],

    BT: ["Biochemistry", "Microbiology",
        "Genetics", "Bioprocess Engineering"],

    CE: ["Structural Engineering",
        "Geotechnical Engineering",
        "Transportation", "Environmental Engineering",
        "Hydraulics", "Surveying"],

    CH: ["Thermodynamics", "Fluid Mechanics",
        "Heat Transfer", "Mass Transfer",
        "Reaction Engineering", "Process Control"],

    CS: ["C Programming", "Data Structures",
        "Algorithms", "DBMS", "Operating Systems",
        "Computer Networks", "Computer Organization",
        "Theory of Computation", "Compiler Design",
        "Digital Logic", "Discrete Mathematics",
        "Engineering Mathematics"],

    CY: ["Physical Chemistry", "Organic Chemistry",
        "Inorganic Chemistry"],

    DA: ["Python Programming", "Machine Learning",
        "Probability", "Linear Algebra",
        "DBMS", "Artificial Intelligence",
        "Data Structures and Algorithms"],

    EC: ["Digital Electronics", "Analog Electronics",
        "Signals and Systems", "Communication Systems",
        "Control Systems", "Electronic Devices"],

    EE: ["Electrical Circuits", "Power Systems",
        "Control Systems", "Electrical Machines",
        "Power Electronics", "Measurements"],

    ES: ["Air Pollution", "Water Pollution",
        "Solid Waste Management", "Environmental Chemistry",
        "Environmental Management"],

    EY: ["Ecology", "Evolution",
        "Population Biology", "Conservation Biology"],

    GE: ["Surveying", "Remote Sensing",
        "GIS", "Photogrammetry", "Image Processing"],

    GG: ["Geology", "Geophysics", "Mineralogy",
        "Petrology", "Structural Geology"],

    IN: ["Measurements", "Control Systems",
        "Sensors", "Industrial Instrumentation",
        "Analog Electronics", "Digital Electronics"],

    MA: ["Linear Algebra", "Calculus",
        "Real Analysis", "Complex Analysis",
        "Abstract Algebra", "Differential Equations"],

    ME: ["Thermodynamics", "Fluid Mechanics",
        "Heat Transfer", "Manufacturing",
        "Engineering Mechanics", "Machine Design",
        "Strength of Materials"],

    MN: ["Mining Methods", "Mine Safety",
        "Mine Ventilation", "Mineral Processing"],

    MT: ["Physical Metallurgy", "Mechanical Metallurgy",
        "Extractive Metallurgy", "Materials Science"],

    NM: ["Ship Design", "Marine Engineering",
        "Fluid Mechanics", "Ship Stability"],

    PE: ["Reservoir Engineering", "Drilling Engineering",
        "Petroleum Production", "Petroleum Geology"],

    PH: ["Quantum Mechanics", "Classical Mechanics",
        "Electromagnetism", "Thermodynamics",
        "Optics", "Solid State Physics"],

    PI: ["Industrial Engineering", "Production Planning",
        "Operations Research", "Manufacturing",
        "Quality Control"],

    RA: ["Robotics", "Automation",
        "Control Systems", "Robot Kinematics",
        "Sensors", "Programming"],

    ST: ["Probability", "Statistical Inference",
        "Linear Models", "Sampling Theory",
        "Stochastic Processes"],

    TF: ["Fibre Science", "Yarn Manufacturing",
        "Fabric Manufacturing", "Textile Chemistry"],

    XE: ["Engineering Mathematics", "Fluid Mechanics",
        "Materials Science", "Solid Mechanics",
        "Thermodynamics", "Polymer Science",
        "Food Technology", "Atmospheric Sciences",
        "Energy Science", "Textile Engineering"],

    XH: ["Reasoning and Comprehension", "Economics",
        "English", "Linguistics", "Philosophy",
        "Psychology", "Sociology"],

    XL: ["Chemistry", "Biochemistry", "Botany",
        "Microbiology", "Zoology", "Food Technology"]

};

const branch = document.getElementById("branch");
const subject = document.getElementById("subject");

branch.onchange = () => {

    subject.innerHTML =
        '<option value="">Select Subject</option>';

    const list = subjects[branch.value] || [];

    list.forEach(name => {

        const option = document.createElement("option");

        option.value = name;
        option.textContent = name;

        subject.appendChild(option);

    });

};
const questionBank = {

    "C Programming": [
        {
            q: "Which symbol ends a C statement?",
            options: [":", ";", "#", "@"],
            answer: 1
        },
        {
            q: "Which keyword defines a constant?",
            options: ["const", "float", "while", "break"],
            answer: 0
        }
    ],

    "Data Structures": [
        {
            q: "Which structure follows LIFO?",
            options: ["Queue", "Stack", "Tree", "Graph"],
            answer: 1
        },
        {
            q: "Which structure follows FIFO?",
            options: ["Stack", "Array", "Queue", "Heap"],
            answer: 2
        }
    ],

    "DBMS": [
        {
            q: "Which key uniquely identifies a row?",
            options: [
                "Foreign Key",
                "Primary Key",
                "Duplicate Key",
                "None"
            ],
            answer: 1
        },
        {
            q: "Which SQL command retrieves data?",
            options: ["DELETE", "UPDATE", "SELECT", "DROP"],
            answer: 2
        }
    ],

    "Operating Systems": [
        {
            q: "Which algorithm uses a time quantum?",
            options: ["FCFS", "Round Robin", "SJF", "Priority"],
            answer: 1
        }
    ],

    "Computer Networks": [
        {
            q: "Which protocol provides reliable byte-stream delivery?",
            options: ["UDP", "TCP", "IP", "ARP"],
            answer: 1
        }
    ],

    "Thermodynamics": [
        {
            q: "The SI unit of temperature is?",
            options: ["Celsius", "Kelvin", "Joule", "Pascal"],
            answer: 1
        }
    ],

    "Fluid Mechanics": [
        {
            q: "What is the SI unit of pressure?",
            options: ["Newton", "Pascal", "Watt", "Joule"],
            answer: 1
        }
    ],

    "Digital Electronics": [
        {
            q: "Which gate produces 1 only when both inputs are 1?",
            options: ["OR", "NOT", "AND", "XOR"],
            answer: 2
        }
    ],

    "Electrical Circuits": [
        {
            q: "What is the unit of electrical resistance?",
            options: ["Volt", "Ampere", "Ohm", "Watt"],
            answer: 2
        }
    ],

    "Structural Engineering": [
        {
            q: "A simply supported beam commonly has which supports?",
            options: [
                "Two fixed supports",
                "Pin and roller",
                "Two fixed ends",
                "No supports"
            ],
            answer: 1
        }
    ],

    "Mass Transfer": [
        {
            q: "Mass diffusion occurs due to a gradient in what?",
            options: [
                "Concentration",
                "Velocity only",
                "Voltage",
                "Time"
            ],
            answer: 0
        }
    ],

    "Machine Learning": [
        {
            q: "Learning using labelled data is called?",
            options: [
                "Unsupervised learning",
                "Supervised learning",
                "Random learning",
                "None"
            ],
            answer: 1
        }
    ]

};
let currentQuestions = [];
let currentSubject = "";
let currentBranch = "";

const user = sessionStorage.getItem("loggedIn") || "guest";
const storageKey = "subjectTests_" + user;

let results = JSON.parse(
    localStorage.getItem(storageKey) || "[]"
);

document.getElementById("startTest").onclick = () => {

    currentBranch = branch.value;
    currentSubject = subject.value;

    if (!currentBranch || !currentSubject) {
        alert("Select branch and subject.");
        return;
    }

    currentQuestions = questionBank[currentSubject] || [];

    if (currentQuestions.length === 0) {
        alert("Questions for this subject are not added yet.");
        return;
    }

    document.getElementById("setup").hidden = true;
    document.getElementById("test").hidden = false;

    document.getElementById("testTitle").textContent =
        currentBranch + " - " + currentSubject;

    const container = document.getElementById("questions");
    container.innerHTML = "";

    currentQuestions.forEach((q, i) => {

        const card = document.createElement("div");
        card.className = "question";

        const title = document.createElement("h3");
        title.textContent = (i + 1) + ". " + q.q;

        card.appendChild(title);

        q.options.forEach((option, j) => {

            const label = document.createElement("label");
            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "q" + i;
            radio.value = j;

            label.append(radio, " " + option);
            card.appendChild(label);

        });

        container.appendChild(card);

    });

};

document.getElementById("submitTest").onclick = () => {

    let score = 0;

    const review = document.getElementById("review");
    review.innerHTML = "";

    currentQuestions.forEach((q, i) => {

        const selected = document.querySelector(
            'input[name="q' + i + '"]:checked'
        );

        const correct = selected &&
            Number(selected.value) === q.answer;

        if (correct) score++;

        const card = document.createElement("div");
        card.className = "question";

        const title = document.createElement("h3");
        title.textContent = q.q;

        const status = document.createElement("p");

        status.className = correct ? "correct" : "incorrect";

        status.textContent = correct
            ? "Correct"
            : selected ? "Incorrect" : "Not Attempted";

        const answer = document.createElement("p");

        answer.textContent =
            "Correct Answer: " + q.options[q.answer];

        card.append(title, status, answer);
        review.appendChild(card);

    });

    const percent = Math.round(
        score / currentQuestions.length * 100
    );

    document.getElementById("test").hidden = true;
    document.getElementById("result").hidden = false;

    document.getElementById("score").textContent =
        score + " / " + currentQuestions.length;

    document.getElementById("accuracy").textContent =
        "Accuracy: " + percent + "%";

    results.push({
        branch: currentBranch,
        subject: currentSubject,
        score: score,
        total: currentQuestions.length,
        accuracy: percent,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem(storageKey, JSON.stringify(results));

    showHistory();
    window.scrollTo(0, 0);

};

document.getElementById("retake").onclick = () => {

    document.getElementById("result").hidden = true;
    document.getElementById("setup").hidden = false;

    window.scrollTo(0, 0);

};
function showHistory() {

    const container = document.getElementById("history");
    container.innerHTML = "";

    if (results.length === 0) {
        container.textContent = "No subject tests completed.";
        return;
    }

    results.forEach((result, index) => {

        const card = document.createElement("div");
        card.className = "question";

        const details = document.createElement("p");

        details.textContent =
            result.branch + " | " +
            result.subject + " | Score: " +
            result.score + "/" + result.total +
            " | Accuracy: " + result.accuracy +
            "% | " + result.date;

        const button = document.createElement("button");

        button.textContent = "Delete Result";
        button.className = "delete";

        button.onclick = () => {

            if (!confirm("Delete this result?")) return;

            results.splice(index, 1);

            localStorage.setItem(
                storageKey,
                JSON.stringify(results)
            );

            showHistory();

        };

        card.append(details, button);
        container.appendChild(card);

    });

}

showHistory();
Object.assign(questionBank, {

    "Aerodynamics": [
        {
            q: "What is the upward force acting on an aircraft called?",
            options: ["Drag", "Lift", "Weight", "Thrust"],
            answer: 1
        }
    ],

    "Flight Mechanics": [
        {
            q: "Which force opposes aircraft motion?",
            options: ["Lift", "Thrust", "Drag", "Weight"],
            answer: 2
        }
    ],

    "Compiler Design": [
        {
            q: "What is the first phase of a compiler?",
            options: [
                "Code Generation",
                "Lexical Analysis",
                "Optimization",
                "Linking"
            ],
            answer: 1
        }
    ],

    "Digital Logic": [
        {
            q: "Which gate is called a universal gate?",
            options: ["AND", "OR", "NAND", "NOT"],
            answer: 2
        }
    ],

    "Discrete Mathematics": [
        {
            q: "How many elements are in the power set of a set with 3 elements?",
            options: ["3", "6", "8", "9"],
            answer: 2
        }
    ],

    "Engineering Mathematics": [
        {
            q: "What is the derivative of x squared?",
            options: ["x", "2x", "x cubed", "2"],
            answer: 1
        }
    ],

    "Machine Design": [
        {
            q: "Which component supports a rotating shaft?",
            options: ["Bearing", "Spring", "Bolt", "Gear"],
            answer: 0
        }
    ],

    "Strength of Materials": [
        {
            q: "Stress is defined as force divided by?",
            options: ["Volume", "Area", "Length", "Time"],
            answer: 1
        }
    ],

    "Artificial Intelligence": [
        {
            q: "Which search algorithm uses a heuristic?",
            options: ["A*", "BFS", "DFS", "Linear Search"],
            answer: 0
        }
    ],

    "Power Electronics": [
        {
            q: "Which device converts AC into DC?",
            options: ["Inverter", "Rectifier", "Transformer", "Motor"],
            answer: 1
        }
    ],

    "Surveying": [
        {
            q: "Which instrument measures horizontal and vertical angles?",
            options: ["Theodolite", "Thermometer", "Ammeter", "Barometer"],
            answer: 0
        }
    ]

});
Object.assign(questionBank, {

    "Algorithms": [
        {
            q: "Which algorithm uses divide and conquer?",
            options: [
                "Bubble Sort",
                "Merge Sort",
                "Insertion Sort",
                "Selection Sort"
            ],
            answer: 1
        }
    ],

    "Computer Organization": [
        {
            q: "Which memory is the fastest?",
            options: [
                "RAM",
                "Hard Disk",
                "Register",
                "ROM"
            ],
            answer: 2
        }
    ],

    "Theory of Computation": [
        {
            q: "Which machine recognizes regular languages?",
            options: [
                "Finite Automata",
                "Turing Machine only",
                "Pushdown Automata only",
                "None"
            ],
            answer: 0
        }
    ],

    "Algorithms": [
        {
            q: "What is the time complexity of binary search?",
            options: [
                "O(n)",
                "O(n²)",
                "O(log n)",
                "O(1)"
            ],
            answer: 2
        }
    ]

});
Object.assign(questionBank, {

    "Analog Electronics": [
        {
            q: "Which device is used for amplification?",
            options: [
                "Transistor",
                "Resistor",
                "Fuse",
                "Switch"
            ],
            answer: 0
        }
    ],

    "Signals and Systems": [
        {
            q: "Which transform converts time domain to frequency domain?",
            options: [
                "Fourier Transform",
                "Boolean Transform",
                "Matrix Transform",
                "None"
            ],
            answer: 0
        }
    ],

    "Communication Systems": [
        {
            q: "What does AM stand for?",
            options: [
                "Amplitude Modulation",
                "Analog Memory",
                "Automatic Mode",
                "Amplitude Machine"
            ],
            answer: 0
        }
    ],

    "Power Systems": [
        {
            q: "Which device changes AC voltage levels?",
            options: [
                "Motor",
                "Transformer",
                "Battery",
                "Resistor"
            ],
            answer: 1
        }
    ],

    "Control Systems": [
        {
            q: "Which controller contains proportional, integral and derivative actions?",
            options: ["P", "PI", "PID", "PD"],
            answer: 2
        }
    ],

    "Electrical Machines": [
        {
            q: "Which machine converts electrical energy into mechanical energy?",
            options: [
                "Generator",
                "Motor",
                "Transformer",
                "Rectifier"
            ],
            answer: 1
        }
    ],

    "Heat Transfer": [
        {
            q: "Heat transfer through a solid mainly occurs by?",
            options: [
                "Conduction",
                "Convection",
                "Evaporation",
                "Condensation"
            ],
            answer: 0
        }
    ],

    "Manufacturing": [
        {
            q: "Which process joins two metal pieces?",
            options: [
                "Casting",
                "Welding",
                "Drilling",
                "Grinding"
            ],
            answer: 1
        }
    ],

    "Geotechnical Engineering": [
        {
            q: "Which material is mainly studied in geotechnical engineering?",
            options: [
                "Soil",
                "Plastic",
                "Glass",
                "Rubber"
            ],
            answer: 0
        }
    ],

    "Transportation": [
        {
            q: "What is the primary purpose of a highway?",
            options: [
                "Water storage",
                "Transportation",
                "Power generation",
                "Waste treatment"
            ],
            answer: 1
        }
    ],

    "Environmental Engineering": [
        {
            q: "Which gas is mainly responsible for acid rain among these?",
            options: [
                "Oxygen",
                "Sulphur dioxide",
                "Hydrogen",
                "Nitrogen"
            ],
            answer: 1
        }
    ],

    "Reaction Engineering": [
        {
            q: "A catalyst increases reaction rate by lowering what?",
            options: [
                "Activation energy",
                "Temperature",
                "Pressure",
                "Volume"
            ],
            answer: 0
        }
    ],

    "Python Programming": [
        {
            q: "Which keyword defines a function in Python?",
            options: ["fun", "def", "function", "define"],
            answer: 1
        }
    ],

    "Probability": [
        {
            q: "What is the probability of getting a head when tossing a fair coin?",
            options: ["0", "1", "0.5", "2"],
            answer: 2
        }
    ],

    "Linear Algebra": [
        {
            q: "How many rows and columns does a 3 × 3 matrix have?",
            options: [
                "3 rows and 3 columns",
                "2 rows and 3 columns",
                "3 rows and 2 columns",
                "9 rows and 9 columns"
            ],
            answer: 0
        }
    ]

});
