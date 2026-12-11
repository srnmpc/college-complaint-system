
// புகார்களை Local Storage-ல் இருந்து பெறுதல்
let complaints = JSON.parse(
    localStorage.getItem("collegeComplaints")
) || [];

// புகார்களை சேமித்தல்
function saveComplaints() {
    localStorage.setItem(
        "collegeComplaints",
        JSON.stringify(complaints)
    );
}

// Complaint Registration
const form = document.getElementById("complaintForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const complaint = {
            id: "CMP" + Date.now(),

            studentName: document.getElementById("studentName").value.trim(),

            registerNumber: document.getElementById("registerNumber").value.trim(),

            department: document.getElementById("department").value,

            studyYear: document.getElementById("studyYear").value,

            category: document.getElementById("category").value,

            title: document.getElementById("title").value.trim(),

            description: document.getElementById("description").value.trim(),

            date: new Date().toLocaleDateString("en-IN"),

            status: "Pending"
        };

        complaints.push(complaint);

        saveComplaints();

        document.getElementById("successMessage").textContent =
            "Complaint successfully filed! Complaint ID: " + complaint.id;

        form.reset();

    });

}

// Admin Dashboard
function displayComplaints() {

    const list = document.getElementById("complaintList");

    if (!list) return;

    list.innerHTML = "";

    if (complaints.length === 0) {

        list.textContent = "There have been no complaints so far.";

    }

    complaints.forEach(function(complaint) {

        const card = document.createElement("div");

        card.className = "complaint-card";

        const heading = document.createElement("h3");

        heading.textContent = complaint.title;

        card.appendChild(heading);

        const details = [
            "Complaint ID: " + complaint.id,
            "Student Name: " + complaint.studentName,
            "Register Number: " + complaint.registerNumber,
            "Department: " + complaint.department,
            "Study Year: " + (complaint.studyYear || "Not specified"),
            "Complaint Type: " + complaint.category,
            "Description: " + complaint.description,
            "Date: " + complaint.date
        ];

        details.forEach(function(detail) {

            const p = document.createElement("p");

            p.textContent = detail;

            card.appendChild(p);

        });

        const status = document.createElement("p");

        status.textContent = "Complaint Status: " + complaint.status;

        status.className = "status";

        if (complaint.status === "Resolved") {
            status.classList.add("resolved");
        }

        if (complaint.status === "In Progress") {
            status.classList.add("progress");
        }

        card.appendChild(status);

        // Status Change
        const select = document.createElement("select");

        ["Pending", "In Progress", "Resolved"].forEach(function(value) {

            const option = document.createElement("option");

            option.value = value;

            option.textContent = value;

            option.selected = complaint.status === value;

            select.appendChild(option);

        });

        select.addEventListener("change", function() {

            complaint.status = select.value;

            saveComplaints();

            displayComplaints();

            displaySearchedComplaint();

        });

        card.appendChild(select);

        // Delete Complaint
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Complaint";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            if (confirm("Do you want to delete this complaint?")) {

                complaints = complaints.filter(function(item) {
                    return item.id !== complaint.id;
                });

                saveComplaints();

                displayComplaints();

                displaySearchedComplaint();

            }

        });

        card.appendChild(deleteButton);

        list.appendChild(card);

    });

    updateCounts();

}

// Dashboard Counts
function updateCounts() {

    const total = complaints.length;

    const pending = complaints.filter(
        item => item.status === "Pending"
    ).length;

    const progress = complaints.filter(
        item => item.status === "In Progress"
    ).length;

    const resolved = complaints.filter(
        item => item.status === "Resolved"
    ).length;

    const totalElement = document.getElementById("totalCount");

    const pendingElement = document.getElementById("pendingCount");

    const progressElement = document.getElementById("progressCount");

    const resolvedElement = document.getElementById("resolvedCount");

    if (totalElement) totalElement.textContent = total;

    if (pendingElement) pendingElement.textContent = pending;

    if (progressElement) progressElement.textContent = progress;

    if (resolvedElement) resolvedElement.textContent = resolved;

}

// Complaint Search
function trackComplaint() {

    const id = document.getElementById("searchId")
        .value.trim().toUpperCase();

    const complaint = complaints.find(function(item) {
        return item.id.toUpperCase() === id;
    });

    const result = document.getElementById("trackResult");

    if (!complaint) {
        result.textContent = "Complaint ID not found.";
        return;
    }

    result.innerHTML = "";

    const details = [
        "Complaint ID: " + complaint.id,
        "Complaint Title: " + complaint.title,
        "Complaint Type: " + complaint.category,
        "Date: " + complaint.date,
        "Status: " + complaint.status
    ];

    details.forEach(function(value) {
        const p = document.createElement("p");
        p.textContent = value;
        result.appendChild(p);
    });
}

    const result = document.getElementById("trackResult");

    if (!complaint) {

        result.textContent = "Complaint ID not found.";

        return;

    }

    // Save searched Complaint ID
    localStorage.setItem("searchedComplaintId", complaint.id);

    // Open Admin Dashboard
    window.location.href = "admin.html";

}

// Searched Complaint Details
function displaySearchedComplaint() {

    const result = document.getElementById("searchedComplaint");

    if (!result) return;

    const id = localStorage.getItem("searchedComplaintId");

    result.innerHTML = "";

    const complaint = complaints.find(function(item) {

        return item.id === id;

    });

    if (!complaint) {

        result.textContent = "No complaint selected.";

        return;

    }

    const details = [
        "Complaint ID: " + complaint.id,
        "Student Name: " + complaint.studentName,
        "Register Number: " + complaint.registerNumber,
        "Department: " + complaint.department,
        "Study Year: " + (complaint.studyYear || "Not specified"),
        "Complaint Type: " + complaint.category,
        "Complaint Title: " + complaint.title,
        "Description: " + complaint.description,
        "Date: " + complaint.date,
        "Status: " + complaint.status
    ];

    details.forEach(function(value) {

        const p = document.createElement("p");

        p.textContent = value;

        result.appendChild(p);

    });

}

// Language Change
function changeLanguage() {

    const language = document.getElementById("language");

    if (!language) return;

    const lang = language.value;

    const texts = {

        mainTitle: [
            "🎓 கல்லூரி புகார் மேலாண்மை அமைப்பு🎓",
            "🎓 College Complaint Management System🎓"
        ],

        mainSubTitle: [
            "மாணவர்களின் புகார்களை எளிதாக பதிவு செய்யுங்கள்",
            "Register student complaints easily"
        ],

        welcomeTitle: [
            "வரவேற்கிறோம்!",
            "Welcome!"
        ],

        collegeName: [
            "ஸ்ரீ எஸ். ராமசாமி நாயுடு நினைவு பாலிடெக்னிக் கல்லூரி - சாத்தூர்",
            "SRI S. RAMASAMY NAIDU MEMORIAL POLYTECHNIC COLLEGE - SATTUR"
        ],

        welcomeText: [
            "கல்லூரியில் ஏற்படும் பிரச்சினைகளை இந்த இணையதளத்தின் மூலம் புகாராக பதிவு செய்யலாம்.",
            "Problems that arise in the college can be registered through this website."
        ]

    };

    Object.keys(texts).forEach(function(id) {

        const element = document.getElementById(id);

        if (element) {

            element.textContent = texts[id][lang === "en" ? 1 : 0];

        }

    });
    const yearLabel = document.getElementById("yearLabel");
const yearSelect = document.getElementById("studyYear");

if (yearLabel && yearSelect) {

    if (lang === "en") {
        yearLabel.textContent = "Study Year";
        yearSelect.options[0].text = "Choose Year";
        yearSelect.options[1].text = "First Year";
        yearSelect.options[2].text = "Second Year";
        yearSelect.options[3].text = "Third Year";
    } else {
        yearLabel.textContent = "படிக்கும் ஆண்டு";
        yearSelect.options[0].text = "ஆண்டை தேர்வு செய்யவும்";
        yearSelect.options[1].text = "முதலாம் ஆண்டு";
        yearSelect.options[2].text = "இரண்டாம் ஆண்டு";
        yearSelect.options[3].text = "மூன்றாம் ஆண்டு";
    }
}

}

// Page Load
displayComplaints();

displaySearchedComplaint();
function searchAdminComplaint() {

    const id = document.getElementById("adminSearchId")
        .value.trim().toUpperCase();

    const complaint = complaints.find(function(item) {
        return item.id.toUpperCase() === id;
    });

    if (!complaint) {
        document.getElementById("searchedComplaint").textContent =
            "Complaint ID not found!";
        return;
    }

    localStorage.setItem("searchedComplaintId", complaint.id);

    displaySearchedComplaint();
}