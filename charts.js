/* Chart 1 - Horizontal Bar */

new Chart(
    document.getElementById("processingChart"),
    {
        type: "bar",
        data: {
            labels: [
                "Registrar",
                "HR",
                "Accounting",
                "IT",
                "Admin"
            ],
            datasets: [{
                label: "Days",
                data: [3, 5, 2, 4, 6],
                backgroundColor: [
                    "#4285F4",
                    "#34A853",
                    "#FBBC05",
                    "#EA4335",
                    "#673AB7"
                ]
            }]
        },
        options: {
            responsive: true,
            indexAxis: "y"
        }
    }
);


/* Chart 2 - Line */

new Chart(
    document.getElementById("trafficChart"),
    {
        type: "line",
        data: {
            labels: [
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun"
            ],
            datasets: [{
                label: "Documents",
                data: [45, 60, 52, 70, 88, 40, 30],
                borderColor: "#198754",
                backgroundColor: "rgba(25,135,84,0.2)",
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true
        }
    }
);


/* Chart 3 - Doughnut */

new Chart(
    document.getElementById("typeChart"),
    {
        type: "doughnut",
        data: {
            labels: [
                "Request Forms",
                "Clearances",
                "Certificates",
                "Reports",
                "Memorandums"
            ],
            datasets: [{
                data: [35, 25, 15, 15, 10],
                backgroundColor: [
                    "#4285F4",
                    "#34A853",
                    "#FBBC05",
                    "#EA4335",
                    "#9C27B0"
                ]
            }]
        },
        options: {
            responsive: true
        }
    }
);