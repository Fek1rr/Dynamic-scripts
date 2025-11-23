const message = document.querySelector(".compte");
const commencer = document.querySelector(".commencer");
const stopBtn = document.querySelector(".stop");
const reset = document.querySelector(".reset");

let intervalId = null; 
let i = 0; 

function compter() {
    if (intervalId !== null) return;
    
    commencer.textContent = "En cours...";
    
    // Afficher la valeur actuelle
    message.textContent = i;
    
    intervalId = setInterval(() => {
        i++;
        message.textContent = i;
    }, 1000); // Réduit à 1 seconde pour moins de délai
}

function arreter() {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
        
        // Mettre à jour le texte du bouton
        if (i > 0) {
            commencer.textContent = "Reprendre";
        } else {
            commencer.textContent = "Lancer";
        }
    }
}

function remiseZero() {
    arreter();
    i = 0;
    message.textContent = i;
    commencer.textContent = "Lancer";
}

commencer.addEventListener("click", compter);
stopBtn.addEventListener("click", arreter);
reset.addEventListener("click", remiseZero);

// Affichage initial
message.textContent = i;