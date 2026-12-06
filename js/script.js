document.querySelectorAll(".lien-suite").forEach((lien) => {
    lien.addEventListener("click", () => {
        document.querySelector(lien.getAttribute("href")).hidden = false;
    });
});


