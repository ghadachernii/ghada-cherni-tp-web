const choixPossibles = ["Pierre", "Feuille", "Ciseaux"];
const images = { Pierre: "✊", Feuille: "✋", Ciseaux: "✌️" };
const bat = { Pierre: "Ciseaux", Feuille: "Pierre", Ciseaux: "Feuille" };
const pointsPourGagner = 5;

const boutonsChoix = document.querySelectorAll(".choix");
const btnRejouer = document.getElementById("btnRejouer");
const zoneScoreJoueur = document.getElementById("scoreJoueur");
const zoneScoreOrdinateur = document.getElementById("scoreOrdinateur");
const mainJoueur = document.getElementById("mainJoueur");
const mainOrdinateur = document.getElementById("mainOrdinateur");
const zoneResultat = document.getElementById("resultat");
const historique = document.getElementById("historique");

let scoreJoueur = 0;
let scoreOrdinateur = 0;

function choisirOrdinateur() {
    const indice = Math.floor(Math.random() * choixPossibles.length);
    return choixPossibles[indice];
}

function determinerResultat(joueur, ordinateur) {
    if (joueur === ordinateur) {
        return "egalite";
    }
    if (bat[joueur] === ordinateur) {
        return "gagne";
    }
    return "perdu";
}

function animer(element) {
    element.classList.remove("anime");
    void element.offsetWidth;
    element.classList.add("anime");
}

function afficherScores() {
    zoneScoreJoueur.textContent = scoreJoueur;
    zoneScoreOrdinateur.textContent = scoreOrdinateur;
}

function activerBoutons(actif) {
    boutonsChoix.forEach(function (bouton) {
        bouton.disabled = !actif;
    });
}

function ajouterHistorique(joueur, ordinateur, message) {
    const li = document.createElement("li");
    li.textContent = joueur + " contre " + ordinateur + " : " + message;
    historique.appendChild(li);
}

function jouer(joueur) {
    const ordinateur = choisirOrdinateur();
    const resultat = determinerResultat(joueur, ordinateur);
    let message = "Égalité";

    if (resultat === "gagne") {
        scoreJoueur++;
        message = "Gagné";
    } else if (resultat === "perdu") {
        scoreOrdinateur++;
        message = "Perdu";
    }

    mainJoueur.textContent = images[joueur];
    mainOrdinateur.textContent = images[ordinateur];
    animer(mainJoueur);
    animer(mainOrdinateur);

    zoneResultat.className = resultat;
    zoneResultat.textContent = message + " !";
    afficherScores();
    ajouterHistorique(joueur, ordinateur, message);
    verifierFin();
}

function verifierFin() {
    if (scoreJoueur === pointsPourGagner) {
        zoneResultat.textContent = "Bravo, vous remportez la partie !";
        activerBoutons(false);
    } else if (scoreOrdinateur === pointsPourGagner) {
        zoneResultat.textContent = "L'ordinateur remporte la partie !";
        activerBoutons(false);
    }
}

function reinitialiser() {
    scoreJoueur = 0;
    scoreOrdinateur = 0;
    mainJoueur.textContent = "❔";
    mainOrdinateur.textContent = "❔";
    zoneResultat.className = "";
    zoneResultat.textContent = "Faites votre choix pour commencer.";
    historique.innerHTML = "";
    afficherScores();
    activerBoutons(true);
}

boutonsChoix.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        jouer(bouton.dataset.choix);
    });
});

btnRejouer.addEventListener("click", reinitialiser);