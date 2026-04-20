const sidebar = document.getElementById("sidebar")
const overlay = document.getElementById("overlay")
const closebtn = document.getElementById("close-btn")

function openSidebar() {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    closebtn.classList.add("active");
}

function closeSidebar() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    closebtn.classList.remove("active");
}