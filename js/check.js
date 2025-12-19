document.getElementById("checkinForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const humorRadio = document.querySelector('input[name="humor"]:checked');
  const pensamento = document.getElementById("pensamento").value.trim();
  const precisa = document.getElementById("precisa").value.trim();

  if (!humorRadio || !pensamento || !precisa) {
    alert("Por favor, preencha todas as etapas do check-in.");
    return;
  }

  const humorTexto = humorRadio.value;
  const humorNum = converterHumorParaNumero(humorTexto);
  const dataHoje = new Date().toISOString().split("T")[0]; // ex: 2025-10-08

  // Recupera histórico salvo (ou inicia novo)
  let historico = JSON.parse(localStorage.getItem("historicoCheckin")) || [];

  // Adiciona o novo dado
  historico.push({
    data: dataHoje,
    humorTexto,
    humorNum,
    pensamento,
    precisa
  });

  // Salva no localStorage
  localStorage.setItem("historicoCheckin", JSON.stringify(historico));

  // Mostra mensagem na própria página
  const resultado = document.getElementById("resultado");
  resultado.classList.remove("hidden");
  resultado.innerHTML = `
    <strong>🧾 Seu check-in de hoje foi salvo com sucesso:</strong><br><br>
    <strong>Você se sente:</strong> ${humorTexto}<br>
    <strong>Pensando em:</strong> "${pensamento}"<br>
    <strong>Você precisa de:</strong> "${precisa}"<br><br>
    ✅ Você pode ver sua evolução acessando a página <a href="grafico.html">"Gráfico de Humor"</a>.
  `;

  document.getElementById("checkinForm").reset();
});

// Conversor de humor para número
function converterHumorParaNumero(humor) {
  switch (humor) {
    case "😢 Triste": return 1;
    case "😐 Neutro": return 2;
    case "🙂 Ok": return 3;
    case "😄 Bem": return 4;
    default: return 0;
  }
}
