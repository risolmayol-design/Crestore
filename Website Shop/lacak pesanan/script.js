let notifTimer;

function openSidebar() {
    document.getElementById("sidebar").classList.add("active");
    document.getElementById("overlay").classList.add("active");
    document.getElementById("close-btn").classList.add("active");
    document.body.classList.add("no-scroll");
}

function closeSidebar() {
    document.getElementById("sidebar").classList.remove("active");
    document.getElementById("overlay").classList.remove("active");
    document.getElementById("close-btn").classList.remove("active");
    document.body.classList.remove("no-scroll");
}

function cariPesanan() {
    const notif = document.getElementById("notifikasi");
    notif.classList.add("active")

    clearTimeout(notifTimer);

    notifTimer = setTimeout (() => {
        notif.classList.remove("active");
    }, 3000)
}

function closeNotif() {
    document.getElementById("notifikasi").classList.remove("active");
}