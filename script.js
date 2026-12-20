
/* =================================
   CRISISHUB - APPLICATION SCRIPT
   Version 1.0
================================= */

// APPLICATION SETTINGS

const APP_CONFIG = {
    storageKey: "crisisHubSettings",
    version: "1.0"
};

// INITIAL INCIDENT DATA

let incidents = [
    {
        id: 1,
        title: "IT System Outage",
        department: "Technology Department",
        severity: "High",
        status: "Active"
    },
    {
        id: 2,
        title: "Network Disruption",
        department: "Infrastructure Department",
        severity: "Medium",
        status: "Monitoring"
    },
    {
        id: 3,
        title: "Power Interruption",
        department: "Facilities Department",
        severity: "Low",
        status: "Resolved"
    },
    {
        id: 4,
        title: "Data Center Alert",
        department: "IT Operations",
        severity: "Medium",
        status: "Resolved"
    }
];

// LOAD APPLICATION SETTINGS

function loadSettings() {
    const savedSettings = localStorage.getItem(APP_CONFIG.storageKey);

    if (savedSettings) {
        try {
            return JSON.parse(savedSettings);
        } catch (error) {
            console.error("Unable to load settings:", error);
        }
    }

    return {
        emergencyMode: false
    };
}

let settings = loadSettings();

// SAVE APPLICATION SETTINGS

function saveSettings() {
    localStorage.setItem(
        APP_CONFIG.storageKey,
        JSON.stringify(settings)
    );
}

// UPDATE DASHBOARD STATISTICS

function updateDashboard() {

    const total = incidents.length;

    const active = incidents.filter(
        incident =>
            incident.status === "Active" ||
            incident.status === "Monitoring"
    ).length;

    const emergencyPlansCount = 4;
    const criticalContactsCount = 4;

    document.getElementById("totalIncidents").textContent =
        String(total).padStart(2, "0");

    document.getElementById("activeIncidents").textContent =
        String(active).padStart(2, "0");

    const plansElement = document.getElementById("totalPlans");
    if (plansElement) {
        plansElement.textContent = String(emergencyPlansCount).padStart(2, "0");
    }

    const contactsElement = document.getElementById("totalContacts");
    if (contactsElement) {
        contactsElement.textContent = String(criticalContactsCount).padStart(2, "0");
    }

    renderIncidents();
    renderIncidentTable();
    renderHistoryTable();
}

function renderIncidents() {
    const incidentList = document.getElementById(
        "activeIncidentList"
    );

    const activeIncidents = incidents.filter(
        incident => incident.status !== "Resolved"
    );

    incidentList.innerHTML = "";

    activeIncidents.forEach(incident => {
        const item = document.createElement("div");
        item.className = "incident-item";

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = incident.title;

        const department = document.createElement("p");
        department.textContent = incident.department;

        details.appendChild(title);
        details.appendChild(department);

        const severity = document.createElement("span");
        severity.className =
            "severity " + incident.severity.toLowerCase();

        severity.textContent = incident.severity;

        item.appendChild(details);
        item.appendChild(severity);

        incidentList.appendChild(item);
    });
}

// EMERGENCY MODE

function toggleEmergencyMode() {
    settings.emergencyMode = !settings.emergencyMode;

    saveSettings();

    updateEmergencyInterface();
}

// UPDATE EMERGENCY INTERFACE

function updateEmergencyInterface() {
    const button = document.getElementById(
        "emergencyModeBtn"
    );

    const systemStatus = document.querySelector(
        ".system-status"
    );

    if (settings.emergencyMode) {
        document.body.classList.add("emergency-mode");

        button.textContent = "Exit Emergency Mode";

        systemStatus.innerHTML =
            '<span class="status-dot"></span> Emergency Mode Active';

        systemStatus.style.color = "#dc4545";

        alert(
            "EMERGENCY MODE ACTIVATED\n\n" +
            "Emergency response interface is now active."
        );

    } else {
        document.body.classList.remove("emergency-mode");

        button.textContent = "Emergency Mode";

        systemStatus.innerHTML =
            '<span class="status-dot"></span> System Operational';

        systemStatus.style.color = "#269b70";

        alert("Emergency Mode has been deactivated.");
    }
}

// NAVIGATION ACTIVE STATE

function setupNavigation() {
    const navigationLinks = document.querySelectorAll(
        ".nav-link"
    );

    navigationLinks.forEach(link => {
        link.addEventListener("click", function () {

            navigationLinks.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });
    });
}

// QUICK ACCESS NAVIGATION

function setupQuickAccess() {
    const quickLinks = document.querySelectorAll(
        ".quick-link"
    );

    quickLinks.forEach(link => {
        link.addEventListener("click", function () {

            const target = this.getAttribute("href");

            const correspondingLink = document.querySelector(
                '.nav-link[href="' + target + '"]'
            );

            if (correspondingLink) {
                document.querySelectorAll(".nav-link")
                    .forEach(item => {
                        item.classList.remove("active");
                    });

                correspondingLink.classList.add("active");
            }
        });
    });
}

// APPLICATION INITIALIZATION

function initializeApp() {
    updateDashboard();

    updateEmergencyInterface();

    setupNavigation();

    setupQuickAccess();

    console.log(
        "CrisisHub initialized successfully. Version " +
        APP_CONFIG.version
    );
}

// START APPLICATION

document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);

// =================================
// CRISIS MANAGEMENT MODULE
// =================================

// SAVE INCIDENTS TO LOCAL STORAGE

function saveIncidents() {
    localStorage.setItem(
        "crisisHubIncidents",
        JSON.stringify(incidents)
    );
}

// LOAD SAVED INCIDENTS

function loadIncidents() {
    const savedIncidents = localStorage.getItem(
        "crisisHubIncidents"
    );

    if (savedIncidents) {
        try {
            const parsedIncidents = JSON.parse(savedIncidents);

            if (Array.isArray(parsedIncidents)) {
                incidents = parsedIncidents;
            }
        } catch (error) {
            console.error("Unable to load incidents:", error);
        }
    }
}

// GENERATE INCIDENT ID

function generateIncidentId() {
    return incidents.length > 0
        ? Math.max(...incidents.map(item => item.id)) + 1
        : 1;
}

// REGISTER NEW INCIDENT

function registerIncident(event) {
    event.preventDefault();

    const title = document.getElementById(
        "incidentTitle"
    ).value.trim();

    const type = document.getElementById(
        "incidentType"
    ).value;

    const severity = document.getElementById(
        "incidentSeverity"
    ).value;

    const department = document.getElementById(
        "incidentDepartment"
    ).value;

    const description = document.getElementById(
        "incidentDescription"
    ).value.trim();

    if (!title || !type || !severity || !department) {
        alert("Please complete all required fields.");
        return;
    }

    const newIncident = {
        id: generateIncidentId(),
        title: title,
        type: type,
        severity: severity,
        department: department,
        description: description,
        status: "Active",
        createdAt: new Date().toISOString()
    };

    incidents.push(newIncident);

    saveIncidents();

    renderIncidentTable();

    updateDashboard();

    document.getElementById("incidentForm").reset();

    alert("Incident registered successfully.");
}

// RENDER INCIDENT TABLE

function renderIncidentTable() {
    const tableBody = document.getElementById(
        "incidentTableBody"
    );

    const recordCount = document.getElementById(
        "incidentRecordCount"
    );

    if (!tableBody || !recordCount) return;

    tableBody.innerHTML = "";

    incidents.forEach(incident => {

        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = incident.title;

        const typeCell = document.createElement("td");
        typeCell.textContent = incident.type || "General";

        const severityCell = document.createElement("td");

        const severityBadge = document.createElement("span");

        severityBadge.className =
            "severity " + incident.severity.toLowerCase();

        severityBadge.textContent = incident.severity;

        severityCell.appendChild(severityBadge);

        const departmentCell = document.createElement("td");
        departmentCell.textContent = incident.department;

        const statusCell = document.createElement("td");
        statusCell.textContent = incident.status;

        const actionCell = document.createElement("td");

        const statusButton = document.createElement("button");

        statusButton.className = "action-button";

        statusButton.textContent =
            incident.status === "Resolved"
                ? "Reopen"
                : "Resolve";

        statusButton.addEventListener("click", function () {

            incident.status =
                incident.status === "Resolved"
                    ? "Active"
                    : "Resolved";

            saveIncidents();

            renderIncidentTable();

            updateDashboard();
        });

        actionCell.appendChild(statusButton);

        row.appendChild(titleCell);
        row.appendChild(typeCell);
        row.appendChild(severityCell);
        row.appendChild(departmentCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        tableBody.appendChild(row);
    });
       recordCount.textContent = incidents.length;
    renderHistoryTable();
}

    recordCount.textContent =
        incidents.length + " Records";
}

// CONNECT INCIDENT FORM

const incidentForm = document.getElementById(
    "incidentForm"
);

if (incidentForm) {
    incidentForm.addEventListener(
        "submit",
        registerIncident
    );
}

// INITIALIZE CRISIS MANAGEMENT

loadIncidents();

renderIncidentTable();

updateDashboard();
// Emergency Plans Functions

const emergencyPlans = {
    "IT System Failure": {
        description: "1. Notify the IT department immediately.\n2. Assess the affected systems.\n3. Activate backup systems if available.\n4. Restore services and document the incident."
    },

    "Fire Emergency": {
        description: "1. Activate the fire alarm.\n2. Evacuate the building using designated exits.\n3. Contact emergency services.\n4. Do not re-enter until authorized."
    },

    "Network Outage": {
        description: "1. Notify the network support team.\n2. Identify the affected network services.\n3. Activate alternative connectivity if available.\n4. Verify network restoration."
    },

    "Power Failure": {
        description: "1. Notify facility management.\n2. Check backup power availability.\n3. Protect critical equipment.\n4. Verify systems after power restoration."
    }
};

function viewEmergencyPlan(planName) {
    const plan = emergencyPlans[planName];

    if (!plan) return;

    document.getElementById("planDetailsTitle").textContent = planName;
    document.getElementById("planDetailsDescription").textContent = plan.description;
    document.getElementById("planDetails").style.display = "block";

    document.getElementById("planDetails").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

function closeEmergencyPlan() {
    document.getElementById("planDetails").style.display = "none";
}
// Render Incident History

function renderHistoryTable() {
    const historyBody = document.getElementById("historyTableBody");

    if (!historyBody) return;

    historyBody.innerHTML = "";

    incidents.forEach((incident, index) => {
        const row = document.createElement("tr");

        const values = [
            `INC-${String(index + 1).padStart(3, "0")}`,
            incident.title,
            incident.department,
            incident.severity,
            incident.status
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "N/A";
            row.appendChild(cell);
        });

        historyBody.appendChild(row);
    });
}
// Recovery Checklist Auto Save

document.querySelectorAll(".recovery-item input").forEach((checkbox, index) => {

    const savedState = localStorage.getItem(
        "recoveryTask_" + index
    );

    checkbox.checked = savedState === "true";

    checkbox.addEventListener("change", function () {
        localStorage.setItem(
            "recoveryTask_" + index,
            checkbox.checked
        );
    });

});
// Export Incident History to CSV

function exportIncidentsCSV() {

    if (incidents.length === 0) {
        alert("No incidents available to export.");
        return;
    }

    const headers = [
        "Incident ID",
        "Title",
        "Type",
        "Severity",
        "Department",
        "Status",
        "Description"
    ];

    const rows = incidents.map((incident, index) => [
        `INC-${String(index + 1).padStart(3, "0")}`,
        incident.title,
        incident.type || "General",
        incident.severity,
        incident.department,
        incident.status,
        incident.description || ""
    ]);

    const csvContent = [headers, ...rows]
        .map(row =>
            row.map(value =>
                `"${String(value).replace(/"/g, '""')}"`
            ).join(",")
        )
        .join("\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "CrisisHub-Incident-History.csv";
    link.click();

    URL.revokeObjectURL(link.href);
}
// Incident Search

const incidentSearch = document.getElementById("incidentSearch");

if (incidentSearch) {
    incidentSearch.addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        document.querySelectorAll("#incidentTableBody tr").forEach(row => {

            const rowText = row.textContent.toLowerCase();

            row.style.display = rowText.includes(searchValue)
                ? ""
                : "none";

        });
    });
}
// Incident Severity Filter

const severityFilter = document.getElementById("severityFilter");

if (severityFilter) {
    severityFilter.addEventListener("change", function () {

        const selectedSeverity = this.value.toLowerCase();
        const searchValue = document.getElementById("incidentSearch").value.toLowerCase();

        document.querySelectorAll("#incidentTableBody tr").forEach(row => {

            const rowText = row.textContent.toLowerCase();
            const severityText = row.cells[2].textContent.toLowerCase();

            const matchesSearch = rowText.includes(searchValue);
            const matchesSeverity =
                selectedSeverity === "" ||
                severityText.includes(selectedSeverity);

            row.style.display =
                matchesSearch && matchesSeverity ? "" : "none";
        });
    });
}

