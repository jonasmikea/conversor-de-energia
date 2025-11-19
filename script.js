function handleConvert() {
    const valor = parseFloat(document.getElementById("valor").value);
    const unidadeOrigem = document.getElementById("origem").value;

    // Verificação: valor inválido, zero ou negativo
    if (isNaN(valor) || valor <= 0) {
        alert("Por favor, insira um valor maior que zero.");
        return;
    }

    let resultado;

    switch (unidadeOrigem) {
        case "joule":
            console.log("Convertendo de Joule...");

            const paraCaloria = valor / 4.184;
            const paraKWh = valor / 3600000;

            console.log(`${valor} J = ${paraCaloria} cal`);
            console.log(`${valor} J = ${paraKWh} kWh`);
            break;

        case "caloria":
            console.log("Convertendo de Caloria...");

            const paraJoule = valor * 4.184;
            const calParaKWh = (valor * 4.184) / 3600000;

            console.log(`${valor} cal = ${paraJoule} J`);
            console.log(`${valor} cal = ${calParaKWh} kWh`);
            break;

        case "kwh":
            console.log("Convertendo de kWh...");

            const kwhParaJoule = valor * 3600000;
            const kwhParaCaloria = (valor * 3600000) / 4.184;

            console.log(`${valor} kWh = ${kwhParaJoule} J`);
            console.log(`${valor} kWh = ${kwhParaCaloria} cal`);
            break;

        default:
            console.log("Unidade não reconhecida.");
    }
}
