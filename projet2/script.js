let panier = [];

function charger() {
    let texte = localStorage.getItem("panier");
    if (texte != null) {
        panier = JSON.parse(texte);
    }
}

function sauvegarder() {
    localStorage.setItem("panier", JSON.stringify(panier));
}

function formaterPrix(prix) {
    return prix.toFixed(3) + " DT";
}

function calculerTotal() {
    let total = 0;
    for (let i = 0; i < panier.length; i++) {
        total += panier[i].prix;
    }
    return total;
}

function creerBouton(valeur, action) {
    let bouton = document.createElement("input");
    bouton.type = "button";
    bouton.value = valeur;
    bouton.className = "bouton";
    bouton.addEventListener("click", action);
    return bouton;
}

function creerSpan(texte, classe) {
    let span = document.createElement("span");
    span.textContent = texte;
    span.className = classe;
    return span;
}

function afficherPanier() {
    let liste = document.getElementById("articles");
    liste.innerHTML = "";

    for (let i = 0; i < panier.length; i++) {
        let article = panier[i];
        let li = document.createElement("li");

        li.appendChild(creerSpan(article.nom, "nomArticle"));
        li.appendChild(creerSpan(formaterPrix(article.prix), "prixArticle"));
        li.appendChild(creerBouton("Supprimer", function () { supprimer(i); }));
        liste.appendChild(li);
    }

    let compteurs = document.querySelectorAll(".nombre");
    for (let i = 0; i < compteurs.length; i++) {
        compteurs[i].textContent = panier.length;
    }

    let total = formaterPrix(calculerTotal());
    document.getElementById("total").textContent = total;
    document.getElementById("prix").value = total;
    document.getElementById("vide").hidden = panier.length > 0;
    document.getElementById("btnVider").hidden = panier.length == 0;
}

function mettreAJour() {
    sauvegarder();
    afficherPanier();
    afficherMessage("", "");
}

function ajouter(nom, prix) {
    for (let i = 0; i < panier.length; i++) {
        if (panier[i].nom == nom) {
            return false;
        }
    }
    panier.push({ nom: nom, prix: prix });
    mettreAJour();
    return true;
}

function supprimer(i) {
    panier.splice(i, 1);
    mettreAJour();
}

function vider() {
    panier = [];
    mettreAJour();
}

function recevoirProduit(event) {
    let cadre = document.querySelector("iframe");
    if (event.source != cadre.contentWindow) {
        return;
    }
    let ajoute = ajouter(event.data.nom, event.data.prix);
    event.source.postMessage({ nom: event.data.nom, ajoute: ajoute }, "*");
}

function afficherMessage(texte, couleur) {
    let message = document.getElementById("message");
    message.textContent = texte;
    message.className = "large " + couleur;
}

function commander(event) {
    event.preventDefault();

    let nom = document.getElementById("n").value.trim();
    let prenom = document.getElementById("p").value.trim();
    let numero = document.getElementById("num").value.trim();
    let adresse = document.getElementById("adr").value.trim();
    let lieu = document.querySelector("input[name=lieu]:checked");

    if (panier.length == 0) {
        afficherMessage("Votre panier est vide, choisissez un produit dans le menu.", "rouge");
        return;
    }
    if (nom == "" || prenom == "" || numero == "" || adresse == "") {
        afficherMessage("Remplissez tous les champs.", "rouge");
        return;
    }

    let endroit = "chez nous";
    if (lieu.value == "emporter") {
        endroit = "à emporter";
    }

    let details = [];
    for (let i = 0; i < panier.length; i++) {
        details.push(panier[i].nom);
    }
    let total = formaterPrix(calculerTotal());

    document.getElementById("formulaire").reset();
    vider();
    afficherMessage("Merci " + prenom + " ! Votre commande : " + details.join(", ") + ". Total : " + total + ", " + endroit + ".", "vert");
}

document.getElementById("formulaire").addEventListener("submit", commander);
document.getElementById("btnVider").addEventListener("click", vider);
window.addEventListener("message", recevoirProduit);

charger();
afficherPanier();
