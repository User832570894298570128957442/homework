// 1) MENU BURGER (pour le mobile)
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

// quand on clique sur le burger, on ouvre/ferme le menu
burger.addEventListener("click", function () {
    menu.classList.toggle("ouvert");
});


// 2) MODE SOMBRE (dark mode)
const btnTheme = document.getElementById("btn-theme");

btnTheme.addEventListener("click", function () {
    // on ajoute/enlève la classe "sombre" sur le body
    document.body.classList.toggle("sombre");

    // on change le texte du bouton selon le mode
    if (document.body.classList.contains("sombre")) {
        btnTheme.textContent = "☀️ Mode clair";
    } else {
        btnTheme.textContent = "🌙 Mode sombre";
    }
});


// 3) FILTRER LES PROJETS PAR TAG
const boutonsFiltre = document.querySelectorAll(".btn-filtre");
const projets = document.querySelectorAll(".projet");

// pour chaque bouton de filtre, on ajoute un événement au clic
boutonsFiltre.forEach(function (bouton) {
    bouton.addEventListener("click", function () {

        // on enlève la classe "actif" de tous les boutons
        boutonsFiltre.forEach(b => b.classList.remove("actif"));
        // puis on l'ajoute seulement sur le bouton cliqué
        bouton.classList.add("actif");

        // on récupère le filtre choisi (tous, fait, en-cours, envisage)
        const filtre = bouton.getAttribute("data-filtre");

        // on regarde chaque projet pour décider de l'afficher ou non
        projets.forEach(function (projet) {
            const etat = projet.getAttribute("data-etat");

            if (filtre === "tous" || etat === filtre) {
                projet.style.display = "block";  // on affiche
            } else {
                projet.style.display = "none";   // on cache
            }
        });
    });
});
