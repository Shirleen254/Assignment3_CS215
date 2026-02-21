/**
 * Gaming Centre - Navigation Module
 * Replaces all inline onclick handlers with DOM2 addEventListener.
 */
document.addEventListener("DOMContentLoaded", function () {

    // Dashboard button
    var btnDashboard = document.getElementById("btn-dashboard");
    if (btnDashboard) {
        btnDashboard.addEventListener("click", function () {
            window.location.href = "dashboard.html";
        });
    }

    // Sign Out button
    var btnSignout = document.getElementById("btn-signout");
    if (btnSignout) {
        btnSignout.addEventListener("click", function () {
            window.location.href = "login.html";
        });
    }

    // User Info button (on dashboard page)
    var btnUserinfo = document.getElementById("btn-userinfo");
    if (btnUserinfo) {
        btnUserinfo.addEventListener("click", function () {
            window.location.href = "userInfo.html";
        });
    }

    // Game History button (on user info page)
    var btnHistory = document.getElementById("btn-history");
    if (btnHistory) {
        btnHistory.addEventListener("click", function () {
            window.location.href = "gamehistory.html";
        });
    }

});
