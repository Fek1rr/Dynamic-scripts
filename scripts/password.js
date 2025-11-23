const form = document.querySelector("form");
const nombre = document.querySelector("#nombre");
const message = document.querySelector(".message");

const minuscules = "abcdefghijklmnopqrstuvwxyz";
const majuscules = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const chiffres   = "0123456789";
const speciaux   = "!@#$%^&*(),-_=+<>?";

form.addEventListener("submit", function(e){
    e.preventDefault();
    let nb = parseInt(nombre.value);
    if(!nb) {nb = 8;} // valeur par défaut
    if (nb < 6 || nb > 20) {
        message.textContent = "Le nombre doit être compris entre 6 et 20 inclus";
        message.style.color = "red";
        setTimeout(() => { message.textContent = ""; }, 1200);
        vider();
        return;
    }
    
    const password = generer(nb);
    message.textContent = password;
    message.style.color = "green";
    message.style.fontSize = "25px";
    vider();
});

function generer(nb) {
    let complet = minuscules + majuscules + chiffres + speciaux;
    let pass = "";
    
      // garantit au moins un de chaque
    pass += minuscules[Math.floor(Math.random() * minuscules.length)];
    pass += majuscules[Math.floor(Math.random() * majuscules.length)];
    pass += chiffres[Math.floor(Math.random() * chiffres.length)];
    pass += speciaux[Math.floor(Math.random() * speciaux.length)];
    
      // compléter le reste
    for (let i = pass.length; i < nb; i++) {
        pass += complet[Math.floor(Math.random() * complet.length)];
    }
      // mélanger les caractères
    pass = pass.split("").sort(() => Math.random() - 0.5).join("");
    return pass;
}

function vider() {
    nombre.value = '';
}