// =========================
// SMOOTH SCROLL ANIMATION
// =========================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < window.innerHeight - 100){

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

});

// =========================
// CONTACT FORM NOTIFICATION
// =========================

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    showTopMessage("Message sent successfully");

    contactForm.reset();
});

function showTopMessage(message) {
    const notif = document.createElement("div");

    notif.textContent = message;

    notif.style.position = "fixed";
    notif.style.top = "20px";
    notif.style.left = "50%";
    notif.style.transform = "translateX(-50%)";
    notif.style.background = "#28a745";
    notif.style.color = "white";
    notif.style.padding = "12px 20px";
    notif.style.borderRadius = "8px";
    notif.style.fontSize = "16px";
    notif.style.zIndex = "9999";
    notif.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
    notif.style.fontFamily = "Arial, sans-serif";

    document.body.appendChild(notif);

    setTimeout(() => {
        notif.remove();
    }, 3000);
}

document.querySelector(".linkedin-btn").addEventListener("click", function (e) {
    e.preventDefault();

    showTopMessage("LinkedIn account not available");
});

// reuse your existing notification system if you already have one
function showTopMessage(message) {
    const notif = document.createElement("div");

    notif.textContent = message;

    notif.style.position = "fixed";
    notif.style.top = "20px";
    notif.style.left = "50%";
    notif.style.transform = "translateX(-50%)";
    notif.style.background = "#333";
    notif.style.color = "white";
    notif.style.padding = "12px 20px";
    notif.style.borderRadius = "8px";
    notif.style.zIndex = "9999";

    document.body.appendChild(notif);

    setTimeout(() => {
        notif.remove();
    }, 3000);
}

document.querySelector(".cv-btn").addEventListener("click", function () {
    showTopMessage("Downloading CV...");
});