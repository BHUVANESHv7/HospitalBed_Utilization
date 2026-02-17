function predict() {
    const data = {
        total_beds: Number(document.getElementById("total_beds").value),
        daily_admissions: Number(document.getElementById("daily_admissions").value),
        daily_discharges: Number(document.getElementById("daily_discharges").value),
        icu_patients: Number(document.getElementById("icu_patients").value),
        prev_utilization: Number(document.getElementById("prev_utilization").value),
        weekend: Number(document.getElementById("weekend").value)
    };

    
    if (Object.values(data).some(v => isNaN(v))) {
        alert("Fill all fields correctly");
        return;
    }

    if (data.total_beds <= 0) {
        alert("Total beds must be greater than 0");
        return;
    }

    if (data.icu_patients > data.total_beds) {
        alert("ICU patients cannot exceed total beds");
        return;
    }

    if (data.daily_admissions > data.total_beds) {
        alert("Daily admissions cannot exceed total beds");
        return;
    }

    fetch("/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(r => document.getElementById("resultl").innerText = r.prediction + " %")
    .catch(() => document.getElementById("resultl").innerText = "Error");
}
