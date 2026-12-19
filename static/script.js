
let vulnerabilities = [];

async function loadData() {
    try {
        const response = await fetch("/api/vulnerabilities");

        if (!response.ok) {
            throw new Error("Unable to load data");
        }

        vulnerabilities = await response.json();

        updateDashboard();
        filterData();

    } catch (error) {
        document.getElementById("vulnerabilityList").innerHTML =
            "<p>Unable to load vulnerability data.</p>";
    }
}

function updateDashboard() {
    document.getElementById("total").innerText =
        vulnerabilities.length;

    document.getElementById("high").innerText =
        vulnerabilities.filter(v => v.severity === "High").length;

    document.getElementById("medium").innerText =
        vulnerabilities.filter(v => v.severity === "Medium").length;

    document.getElementById("low").innerText =
        vulnerabilities.filter(v => v.severity === "Low").length;
}

function filterData() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const risk = document.getElementById("riskFilter")
        .value.toLowerCase();

    const filtered = vulnerabilities.filter(v => {
        const searchMatch =
            v.name.toLowerCase().includes(search) ||
            v.description.toLowerCase().includes(search);

        const riskMatch =
            risk === "all" ||
            v.severity.toLowerCase() === risk;

        return searchMatch && riskMatch;
    });

    displayData(filtered);
}

function displayData(data) {
    const container =
        document.getElementById("vulnerabilityList");

    if (data.length === 0) {
        container.innerHTML = "<p>No vulnerabilities found.</p>";
        return;
    }

    container.innerHTML = data.map(v => `
        <div class="vulnerability-item">
            <h3>${escapeHTML(v.name)}</h3>
            <p>Severity: ${escapeHTML(v.severity)}</p>
            <p>Status: ${escapeHTML(v.status)}</p>
            <p>${escapeHTML(v.description)}</p>
        </div>
    `).join("");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

loadData();
