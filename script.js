function handleConvert() {
    const valor = parseFloat(document.getElementById("valor").value);
    const unidadeOrigem = document.getElementById("origem").value;

    // Verifica se valor é válido, positivo e > zero
    if (isNaN(valor) || valor <= 0) {
        alert("Por favor, insira um valor maior que zero.");
        return;
    }

    // Mapa de conversão: todos os fatores baseados em Joule
    const fatores = {
        joule: 1,
        caloria: 4.184,        // 1 cal = 4.184 J
        kwh: 3600000           // 1 kWh = 3.6 × 10⁶ J
    };

    // Verifica se a unidade existe no mapa
    if (!fatores[unidadeOrigem]) {
        console.log("Unidade não reconhecida.");
        return;
    }

    // Converte o valor para Joules
    const valorEmJoules = valor * fatores[unidadeOrigem];

    console.log(`Valor digitado em Joules: ${valorEmJoules} J`);

    // Converte de Joules para TODAS as outras unidades
    for (const unidade in fatores) {
        const convertido = valorEmJoules / fatores[unidade];
        console.log(`${valor} ${unidadeOrigem} = ${convertido} ${unidade}`);
    }
}
