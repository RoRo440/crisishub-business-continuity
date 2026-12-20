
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
        incident => incident.status === "Active" ||
                    incident.status === "Monitoring"
    ).length;

    document.getElementById("totalIncidents").textContent =
        String(total).padStart(2, "0");

    document.getElementById("activeIncidents").textContent =
        String(active).padStart(2, "0");

    renderIncidents();
}

// RENDER INCIDENT LIST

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
