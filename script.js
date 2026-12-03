
const users = [
    {
        email: "admin@accessview.com",
        password: "Admin@123",
        name: "Administrator",
        role: "Admin"
    },
    {
        email: "user@accessview.com",
        password: "User@123",
        name: "Normal User",
        role: "User"
    }
];

function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let foundUser = users.find(function(user) {
        return user.email === email &&
               user.password === password;
    });

    if (foundUser) {
        sessionStorage.setItem(
            "accessViewUser",
            JSON.stringify(foundUser)
        );

        showDashboard(foundUser);
    } else {
        document.getElementById("errorMessage").innerText =
            "Invalid email or password!";
    }
}

function showDashboard(user) {

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboardPage").style.display = "block";

    document.getElementById("welcomeMessage").innerText =
        "Welcome, " + user.name;

    let title = document.getElementById("dashboardTitle");
    let description = document.getElementById("roleDescription");
    let content = document.getElementById("dashboardContent");

    if (user.role === "Admin") {

        title.innerText = "Administrator Dashboard";

        description.innerText =
            "Manage and monitor the application.";

        content.innerHTML = `
            <div class="dashboard-card">
                <h3>User Management</h3>
                <p>View and manage registered users.</p>
            </div>

            <div class="dashboard-card">
                <h3>Reports</h3>
                <p>View application reports and summaries.</p>
            </div>

            <div class="dashboard-card">
                <h3>Application Overview</h3>
                <p>Monitor the application dashboard.</p>
            </div>

            <div class="dashboard-card">
                <h3>Administration</h3>
                <p>Access administrator features.</p>
            </div>
        `;

    } else {

        title.innerText = "Normal User Dashboard";

        description.innerText =
            "Welcome to your personal dashboard.";

        content.innerHTML = `
            <div class="dashboard-card">
                <h3>My Profile</h3>
                <p>View your personal profile.</p>
            </div>

            <div class="dashboard-card">
                <h3>My Activities</h3>
                <p>View your recent activities.</p>
            </div>

            <div class="dashboard-card">
                <h3>My Details</h3>
                <p>View and manage your details.</p>
            </div>
        `;
    }
}

function logoutUser() {
    sessionStorage.removeItem("accessViewUser");
    location.reload();
}

window.onload = function() {
    let savedUser = sessionStorage.getItem("accessViewUser");

    if (savedUser) {
        showDashboard(JSON.parse(savedUser));
    }
};
