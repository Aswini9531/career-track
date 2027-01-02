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
