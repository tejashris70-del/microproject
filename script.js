const resultsData = {
    "101": {
        name: "Rahul Sharma",
        class: "Computer Engineering",
        subjects: {
            Mathematics: 85,
            Physics: 78,
            Chemistry: 82,
            English: 74,
            Programming: 90
        }
    },
    "102": {
        name: "Sneha Patil",
        class: "Information Technology",
        subjects: {
            Mathematics: 92,
            Physics: 88,
            Chemistry: 91,
            English: 86,
            WebTechnology: 95
        }
    },
    "103": {
        name: "Amit Verma",
        class: "Civil Engineering",
        subjects: {
            Mathematics: 40,
            Physics: 35,
            EngineeringMechanics: 42,
            English: 38,
            Surveying: 45
        }
    },
    "104": {
        name: "Pooja Kulkarni",
        class: "Mechanical Engineering",
        subjects: {
            Mathematics: 76,
            Physics: 72,
            Thermodynamics: 70,
            English: 68,
            Manufacturing: 74
        }
    },
    "105": {
        name: "Rohit Desai",
        class: "Electrical Engineering",
        subjects: {
            Mathematics: 81,
            Physics: 79,
            BasicElectrical: 83,
            English: 75,
            Machines: 78
        }
   
         },
    "106": {
        name: "Soham Sutar ",
        class: "Electronics & Telecommunication",
        subjects: {
            Mathematics: 88,
            Physics: 85,
            ElectronicDevices: 90,
            English: 82,
            Signals: 87
        }
    }
};

function viewResult() {
    const roll = document.getElementById("rollInput").value.trim();
    const errorMsg = document.getElementById("errorMsg");

    errorMsg.textContent = "";

    if (roll === "") {
        errorMsg.textContent = "Please enter roll number";
        return;
    }

    if (!/^[0-9]+$/.test(roll)) {
        errorMsg.textContent = "Invalid roll number format";
        return;
    }

    const data = resultsData[roll];

    if (!data) {
        errorMsg.textContent = "Result Not Found";
        return;
    }

    displayResult(roll, data);
}

function displayResult(roll, data) {
    document.getElementById("resultSection").style.display = "block";

    document.getElementById("studentName").textContent = data.name;
    document.getElementById("studentRoll").textContent = roll;
    document.getElementById("studentClass").textContent = data.class;

    const tableBody = document.getElementById("marksTable");
    tableBody.innerHTML = "";

    let total = 0;
    let subjectCount = 0;
    let pass = true;

    for (let subject in data.subjects) {
        const marks = data.subjects[subject];
        total += marks;
        subjectCount++;

        if (marks < 40) pass = false;

        const row = `<tr>
            <td>${subject}</td>
            <td>${marks}</td>
        </tr>`;
        tableBody.innerHTML += row;
    }

    const percentage = (total / (subjectCount * 100)) * 100;
    document.getElementById("totalMarks").textContent = total;
    document.getElementById("percentage").textContent = percentage.toFixed(2);

    const statusEl = document.getElementById("resultStatus");
    statusEl.className = "";

    if (!pass) {
        statusEl.textContent = "Fail";
        statusEl.classList.add("fail");
    } else if (percentage >= 75) {
        statusEl.textContent = "Distinction";
        statusEl.classList.add("distinction");
    } else {
        statusEl.textContent = "Pass";
        statusEl.classList.add("pass");
    }
}

function resetResult() {
    document.getElementById("rollInput").value = "";
    document.getElementById("resultSection").style.display = "none";
    document.getElementById("errorMsg").textContent = "";
}