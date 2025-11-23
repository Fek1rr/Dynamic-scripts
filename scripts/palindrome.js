const mots = document.querySelector("#mot");
const form = document.querySelector("form");
const message = document.querySelector('.message');

form.addEventListener('submit', function(e) {
   e.preventDefault();
   let mot = mots.value.trim().toLowerCase();
   
   if (mot === "") {
      message.textContent = "Champ vide";
      return;
   }
   // enlever espaces, ponctuations, accents éventuels
   mot = mot.normalize('NFD').replace(/[\u0300-\u036f]/g, ""); 
   mot = mot.replace(/[^a-z0-9]/gi, "");

   // inversion()
   const inverse = mot.split("").reverse().join("");

   if (mot === inverse) {
      message.textContent = "C’est un palindrome";
   } else {
      message.textContent = "Ce n’est pas un palindrome";
   }
   
   vider();
});

function vider() {
   mots.value = "";
}