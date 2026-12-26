let unites = {
    "Longueur": { "km": 1000, "m": 1, "cm": 0.01, "mm": 0.001, "mile": 1609.344, "pouce": 0.0254 },
    "Masse": { "t": 1000, "kg": 1, "g": 0.001, "mg": 0.000001, "livre": 0.45359237 },
    "Température": { "°C": 0, "°F": 0, "K": 0 }
};

let categorie = "Longueur";

function remplirListe(id) {
    let liste = document.getElementById(id);
    liste.innerHTML = "";

    for (let nom in unites[categorie]) {
        let option = document.createElement("option");
        option.value = nom;
        option.appendChild(document.createTextNode(nom));
        liste.appendChild(option);
    }
}

function convertirTemperature(valeur, depart, arrivee) {
    let celsius = valeur;

    if (depart == "°F") {
        celsius = (valeur - 32) * 5 / 9;
    } else if (depart == "K") {
        celsius = valeur - 273.15;
    }

    if (arrivee == "°F") {
        return celsius * 9 / 5 + 32;
    } else if (arrivee == "K") {
        return celsius + 273.15;
    }
    return celsius;
}

function arrondir(nombre) {
    let arrondi = Number(nombre.toFixed(10));
    return arrondi.toLocaleString("fr-FR", { maximumSignificantDigits: 8 });
}

function afficherErreur(texte) {
    document.getElementById("erreur").textContent = texte;
    document.getElementById("resultat").textContent = "";
}

function convertir() {
    let texte = document.getElementById("valeur").value.trim().replace(",", ".");
    let depart = document.getElementById("depart").value;
    let arrivee = document.getElementById("arrivee").value;

    if (texte == "") {
        afficherErreur("Écrivez une valeur.");
        return;
    }
    if (isNaN(texte)) {
        afficherErreur("La valeur doit être un nombre.");
        return;
    }

    let valeur = Number(texte);
    let resultat;

    if (categorie == "Température") {
        resultat = convertirTemperature(valeur, depart, arrivee);
    } else if (valeur < 0) {
        afficherErreur("La valeur ne peut pas être négative.");
        return;
    } else {
        resultat = valeur * unites[categorie][depart] / unites[categorie][arrivee];
    }

    afficherErreur("");
    document.getElementById("resultat").textContent =
        arrondir(valeur) + " " + depart + " = " + arrondir(resultat) + " " + arrivee;
}

function preparerListes() {
    remplirListe("depart");
    remplirListe("arrivee");
    document.getElementById("arrivee").selectedIndex = 1;
    convertir();
}

function changerCategorie() {
    let x = document.querySelectorAll(".categorie");
    for (let i = 0; i < x.length; i++) {
        x[i].classList.remove("actif");
    }
    this.classList.add("actif");
    categorie = this.value;
    preparerListes();
}

function inverser() {
    let depart = document.getElementById("depart");
    let arrivee = document.getElementById("arrivee");
    let ancien = depart.value;
    depart.value = arrivee.value;
    arrivee.value = ancien;
    convertir();
}

document.getElementById("valeur").addEventListener("input", convertir);
document.getElementById("depart").addEventListener("change", convertir);
document.getElementById("arrivee").addEventListener("change", convertir);
document.getElementById("btnInverser").addEventListener("click", inverser);

let boutons = document.querySelectorAll(".categorie");
for (let i = 0; i < boutons.length; i++) {
    boutons[i].addEventListener("click", changerCategorie);
}

preparerListes();