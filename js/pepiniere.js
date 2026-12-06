const boutons = document.querySelectorAll(".etapes-liste button");
const precedente = document.querySelector(".fleche-precedente");
const suivante = document.querySelector(".fleche-suivante");

function activer(bouton) {
    document.querySelector(".etape-bouton-active").classList.remove("etape-bouton-active");
    bouton.classList.add("etape-bouton-active");
}

boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => activer(bouton));
});

suivante.addEventListener("click", () => {
    const suivant = document.querySelector(".etape-bouton-active").closest("li").nextElementSibling;
    if (suivant) activer(suivant.querySelector("button"));
});

precedente.addEventListener("click", () => {
    const precedent = document.querySelector(".etape-bouton-active").closest("li").previousElementSibling;
    if (precedent) activer(precedent.querySelector("button"));
});