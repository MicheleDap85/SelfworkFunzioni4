let riferimento = prompt("Inserisci una frase:");

function palindroma (frase) {
    let frase1 = frase.replace(/\W/g, "").toLocaleLowerCase();

let fraseInversa = frase1.split("").reverse().join("");

if (frase1 === fraseInversa) {
    return true
} else {
    return false;
} 

}

console.log(palindroma(riferimento));