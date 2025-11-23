const phrase = document.querySelector("#mot");
const message = document.querySelector(".message");

phrase.addEventListener('input', compte);

function compte() {
    const mot = phrase.value.toLowerCase();
    // Normalise la chaîne pour décomposer les caractères accentués
    const motNormalise = mot.normalize("NFD");
    let voyelle = 0;

    for (let i = 0; i < motNormalise.length; i++) {
        // Vérifie les lettres de base
        if ("aeiouy".includes(motNormalise[i])) {
            voyelle++;
        }
    }

    message.textContent = voyelle;
}