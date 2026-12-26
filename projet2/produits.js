let boutons = document.querySelectorAll(".ajouter");

function ajouterAuPanier() {
    let carte = this.parentElement;
    let nom = carte.querySelector("h4").textContent;
    let prix = parseFloat(carte.querySelector(".prix").textContent.replace(",", "."));

    window.parent.postMessage({ nom: nom, prix: prix }, "*");
}

function afficherReponse(event) {
    if (event.source != window.parent) {
        return;
    }

    for (let i = 0; i < boutons.length; i++) {
        let nom = boutons[i].parentElement.querySelector("h4").textContent;
        if (nom == event.data.nom) {
            boutons[i].textContent = event.data.ajoute ? "Ajouté !" : "Déjà dans le panier";
            setTimeout(function () {
                boutons[i].textContent = "Ajouter au panier";
            }, 1500);
        }
    }
}

for (let i = 0; i < boutons.length; i++) {
    boutons[i].addEventListener("click", ajouterAuPanier);
}
window.addEventListener("message", afficherReponse);
