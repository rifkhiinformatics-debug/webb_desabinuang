document.addEventListener("DOMContentLoaded", function () {

    // ===== MENU TOGGLE =====
    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("header nav");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            nav.classList.toggle("show-menu");
        });
    }

    // ===== VIDEO SOUND TOGGLE =====
    const video = document.getElementById("aboutVideo");
    const btn = document.querySelector(".sound-toggle");
    const icon = document.querySelector(".sound-toggle i");

    if (!video || !btn || !icon) {
        console.warn("Video / tombol sound tidak ditemukan");
        return;
    }

    // Autoplay harus muted
    video.muted = true;
    video.volume = 1;

    btn.addEventListener("click", function () {
        video.muted = !video.muted;

        if (video.muted) {
            icon.className = "fas fa-volume-mute";
        } else {
            icon.className = "fas fa-volume-up";
        }
    });
});
