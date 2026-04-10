const btn = document.getElementById("Boton");

btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.2)";
});

btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
});