function handleConvert() {
    const valor = parseFloat(document.getElementById("valor").value);
    const unidadeOrigem = document.getElementById("origem").value;

    if (isNaN(valor)) {
        console.log("Digite um valor válido.");
        return;
    }

    let resultado;

    // Conversões entre Joule e Caloria
    if (unidadeOrigem === "joule") {
        // J → cal
        resultado = valor / 4.184;
        console.log(`${valor} Joules = ${resultado} Calorias`);
    } 
    else if (unidadeOrigem === "caloria") {
        // cal → J
        resultado = valor * 4.184;
        console.log(`${valor} Calorias = ${resultado} Joules`);
    } 
    else {
        console.log("Unidade ainda não implementada.");
    }
}