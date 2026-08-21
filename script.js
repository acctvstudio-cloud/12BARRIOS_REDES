const loader = document.querySelector(".loader");
const socials = document.querySelectorAll(".social");
const logoStage = document.querySelector(".logo-stage");

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("hide");
    }, 1300);
});

socials.forEach((social) => {
    social.addEventListener("touchstart", () => {
        socials.forEach((item) => {
            item.classList.remove("touch-active");
        });

        social.classList.add("touch-active");
    }, { passive: true });

    social.addEventListener("touchend", () => {
        setTimeout(() => {
            social.classList.remove("touch-active");
        }, 400);
    });
});

if (window.matchMedia("(hover: hover)").matches) {
    logoStage.addEventListener("mousemove", (event) => {
        const rect = logoStage.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        logoStage.style.transform =
            `perspective(900px) rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
    });

    logoStage.addEventListener("mouseleave", () => {
        logoStage.style.transform =
            "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
}