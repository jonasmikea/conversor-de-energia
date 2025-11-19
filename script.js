function handleConvert() {
    const valor = parseFloat(document.getElementById("valor").value);
    const unidadeOrigem = document.getElementById("origem").value;

    if (isNaN(valor)) {
        console.log("Digite um valor válido.");
        return;
    }

    let resultado;

    switch (unidadeOrigem) {
        case "joule":
            console.log("Convertendo de Joule...");

            // Joule → Caloria
            const paraCaloria = valor / 4.184;

            // Joule → kWh
            const paraKWh = valor / 3600000; // 3.6e6

            console.log(`${valor} J = ${paraCaloria} cal`);
            console.log(`${valor} J = ${paraKWh} kWh`);
            break;

        case "caloria":
            console.log("Convertendo de Caloria...");

            // Caloria → Joule
            const paraJoule = valor * 4.184;

            // Caloria → kWh (cal → J → kWh)
            const calParaKWh = (valor * 4.184) / 3600000;

            console.log(`${valor} cal = ${paraJoule} J`);
            console.log(`${valor} cal = ${calParaKWh} kWh`);
            break;

        case "kwh":
            console.log("Convertendo de kWh...");

            // kWh → Joule
            const kwhParaJoule = valor * 3600000;

            // kWh → Caloria (kWh → J → cal)
            const kwhParaCaloria = (valor * 3600000) / 4.184;

            console.log(`${valor} kWh = ${kwhParaJoule} J`);
            console.log(`${valor} kWh = ${kwhParaCaloria} cal`);
            break;

        default:
            console.log("Unidade não reconhecida.");
    }
}
