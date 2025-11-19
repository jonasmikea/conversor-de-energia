function handleConvert() {
    const valor = parseFloat(document.getElementById("valor").value);
    const unidadeOrigem = document.getElementById("origem").value;

    // Verifica se valor é válido, positivo e > zero
    if (isNaN(valor) || valor <= 0) {
        alert("Por favor, insira um valor maior que zero.");
        return;
    }

    // Mapa de conversão: base em Joule
    const fatores = {
        joule: 1,
        caloria: 4.184,
        kwh: 3600000
    };

    if (!fatores[unidadeOrigem]) {
        console.log("Unidade não reconhecida.");
        return;
    }

    // Converte o valor para Joules
    const valorEmJoules = valor * fatores[unidadeOrigem];

    console.log(`Valor em Joules: ${valorEmJoules} J`);

    // Conversão final para todas unidades
    for (const unidade in fatores) {
        let convertido = valorEmJoules / fatores[unidade];

        // --- BUGFIX SIMULADO ---
        // Ajuste no arredondamento para a unidade "caloria"
        // Antes: sem arredondamento
        // Depois: arredonda para 6 casas decimais (ajuste de precisão)
        if (unidade === "caloria") {
            convertido = parseFloat(convertido.toFixed(6));
            console.log("Bugfix aplicado: arredondamento ajustado para calorias.");
        }

        console.log(`${valor} ${unidadeOrigem} = ${convertido} ${unidade}`);
    }
}
