let taches = [];          
let filtre = "Toutes";   


function sauvegarder() {
    localStorage.setItem("mesTaches", JSON.stringify(taches));
}

function charger() {
    let texte = localStorage.getItem("mesTaches");
    if (texte != null) {
        taches = JSON.parse(texte);
    }
}


function creerBouton(valeur, action) {
    let bouton = document.createElement("input");
    bouton.type = "button";
    bouton.value = valeur;
    bouton.addEventListener("click", action);
    return bouton;
}

function afficher() {
    let liste = document.getElementById("liste");
    let restantes = 0;
    liste.innerHTML = "";

    for (let i = 0; i < taches.length; i++) {
        if (!taches[i].terminee) {
            restantes++;
        }

        if (filtre == "Actives" && taches[i].terminee) { continue; }
        if (filtre == "Terminées" && !taches[i].terminee) { continue; }

        let li = document.createElement("li");
        let span = document.createElement("span");
        span.appendChild(document.createTextNode(taches[i].texte));
        li.appendChild(span);

        let nomBouton = "Terminer";
        if (taches[i].terminee) {
            li.classList.add("terminee");
            nomBouton = "Reprendre";
        }

        li.appendChild(creerBouton(nomBouton, function () { terminer(i); }));
        li.appendChild(creerBouton("Modifier", function () { modifier(i); }));
        li.appendChild(creerBouton("Supprimer", function () { supprimer(i); }));
        liste.appendChild(li);
    }

    document.getElementById("compteur").textContent = "Tâches restantes : " + restantes;
}

function ajouter() {
    let champ = document.getElementById("champ");
    let erreur = document.getElementById("erreur");
    let texte = champ.value.trim();    

    if (texte == "") {
        erreur.textContent = "Écrivez une tâche.";
        return;
    }

    erreur.textContent = "";
    taches.push({ texte: texte, terminee: false });
    champ.value = "";
    sauvegarder();
    afficher();
}

function toucheEntree(event) {
    if (event.key === "Enter") {
        ajouter();
    }
}

function terminer(i) {
    taches[i].terminee = !taches[i].terminee;   
    sauvegarder();
    afficher();
}

function supprimer(i) {
    taches.splice(i, 1);    
    sauvegarder();
    afficher();
}

function modifier(i) {
    let nouveau = prompt("Modifier la tâche :", taches[i].texte);
    if (nouveau != null && nouveau.trim() != "") {
        taches[i].texte = nouveau.trim();
        sauvegarder();
        afficher();
    }
}

function changerFiltre() {
    let x = document.querySelectorAll(".filtre");
    for (let i = 0; i < x.length; i++) {
        x[i].classList.remove("actif");
    }
    this.classList.add("actif");
    filtre = this.value;
    afficher();
}


document.getElementById("btnAjouter").addEventListener("click", ajouter);
document.getElementById("champ").addEventListener("keydown", toucheEntree);

let boutons = document.querySelectorAll(".filtre");
for (let i = 0; i < boutons.length; i++) {
    boutons[i].addEventListener("click", changerFiltre);
}


charger();
afficher();
