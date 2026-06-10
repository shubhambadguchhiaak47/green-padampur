// Plantation Tracker

let plantCount = 0;

function addPlant() {

    const plantName = document.getElementById("plantName").value;
    const location = document.getElementById("location").value;
    const date = document.getElementById("date").value;

    if (
        plantName === "" ||
        location === "" ||
        date === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const table = document.getElementById("plantTable");

    const row = table.insertRow(-1);

    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);
    const cell3 = row.insertCell(2);

    cell1.innerHTML = plantName;
    cell2.innerHTML = location;
    cell3.innerHTML = date;

    plantCount++;

    document.getElementById("totalPlants").innerText =
        plantCount;

    document.getElementById("plantName").value = "";
    document.getElementById("location").value = "";
    document.getElementById("date").value = "";

}


// Plant Health Monitor

function showHealth() {

    const status =
        document.getElementById("healthStatus").value;

    const result =
        document.getElementById("healthResult");

    if (status === "Healthy") {

        result.style.color = "green";

        result.innerHTML =
            "🌱 Plant Status: Healthy";

    }

    else if (status === "Needs Attention") {

        result.style.color = "orange";

        result.innerHTML =
            "⚠️ Plant Status: Needs Attention";

    }

    else {

        result.style.color = "red";

        result.innerHTML =
            "🚨 Plant Status: Critical";

    }

}


// Water Reminder

function calculateReminder() {

    const selectedDate =
        document.getElementById("waterDate").value;

    if (selectedDate === "") {

        alert("Please select a date");

        return;

    }

    const today = new Date();

    const waterDate =
        new Date(selectedDate);

    const difference =
        waterDate - today;

    const days =
        Math.ceil(
            difference / (1000 * 60 * 60 * 24)
        );

    const result =
        document.getElementById("waterResult");

    if (days > 0) {

        result.innerHTML =
            "💧 Next watering due in " +
            days +
            " day(s)";

    }

    else if (days === 0) {

        result.innerHTML =
            "💧 Water the plant today";

    }

    else {

        result.innerHTML =
            "⚠️ Watering date has already passed";

    }

}