const subjects = {

    CS: [
        "C Programming",
        "Data Structures",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "Algorithms",
        "Computer Organization",
        "Theory of Computation"
    ],

    EC: [
        "Digital Electronics",
        "Analog Electronics",
        "Signals and Systems",
        "Communication Systems"
    ],

    EE: [
        "Electrical Circuits",
        "Power Systems",
        "Control Systems",
        "Electrical Machines"
    ],

    ME: [
        "Thermodynamics",
        "Fluid Mechanics",
        "Heat Transfer",
        "Manufacturing"
    ],

    CE: [
        "Structural Engineering",
        "Geotechnical Engineering",
        "Transportation",
        "Environmental Engineering"
    ],

    CH: [
        "Thermodynamics",
        "Mass Transfer",
        "Fluid Mechanics",
        "Reaction Engineering"
    ],

    DA: [
        "Python Programming",
        "Machine Learning",
        "Probability",
        "Linear Algebra"
    ]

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
