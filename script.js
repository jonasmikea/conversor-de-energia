function handleConvert() {
    const valor = parseFloat(document.getElementById("valor").value);
    const unidadeOrigem = document.getElementById("origem").value;
    const unidadeDestino = document.getElementById("destino").value; 
    // NOVO: Captura a unidade de destino

    // 1. Verifica se o valor é válido
    if (isNaN(valor) || valor <= 0) {
        alert("Por favor, insira um valor maior que zero.");
        return;
    }

    // 2. Mapa de conversão: base em Joule
    const fatores = {
        joule: 1, // Base
        caloria: 4.184, // 1 cal = 4.184 J (Usando o fator correto)
        kwh: 3600000, // 1 kWh = 3.600.000 J
    };

    // 3. Verifica se as unidades são válidas
    if (!fatores[unidadeOrigem] || !fatores[unidadeDestino]) {
        alert("Unidade de origem ou destino não reconhecida.");
        return;
    }

    // 4. Conversão para Joules (Etapa Intermediária)
    // Se a unidade de origem for Caloria, o valor é MULTIPLICADO pelo fator (J/unidade)
    const valorEmJoules = valor * fatores[unidadeOrigem];

    // 5. Conversão de Joules para a Unidade de Destino
    // Se a unidade de destino for Caloria, o valor é DIVIDIDO pelo fator (J/unidade)
    const convertido = valorEmJoules / fatores[unidadeDestino];

    // 6. Formatação e Exibição do Resultado
    const resultadoFormatado = convertido.toFixed(6); // Arredonda para 6 casas decimais

    document.getElementById("resultado").innerText = 
        `${valor} ${unidadeOrigem.toUpperCase()} = ${resultadoFormatado} 
        ${unidadeDestino.toUpperCase()}`;

    // O console.log da v1.0.0 (após o merge) foi removido.
}