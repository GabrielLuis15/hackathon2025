const diasDaSemana = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
  "Domingo"
];

const container = document.getElementById("diario-container");

// Função que cria a visualização de uma entrada
function criarEntradaHTML(entrada) {
  const div = document.createElement("div");
  div.className = "entrada";

  const data = document.createElement("small");
  data.textContent = entrada.data;

  const texto = document.createElement("div");
  texto.textContent = entrada.texto;

  div.appendChild(data);
  div.appendChild(texto);

  return div;
}

// Para cada dia da semana, monta a seção com entradas
diasDaSemana.forEach((dia) => {
  const secao = document.createElement("div");
  secao.className = "dia";

  const titulo = document.createElement("h2");
  titulo.textContent = dia;

  const form = document.createElement("div");
  form.className = "entrada-form";

  const textarea = document.createElement("textarea");
  textarea.placeholder = `Escreva algo para ${dia}...`;

  const btnSalvar = document.createElement("button");
  btnSalvar.textContent = "Adicionar Entrada";

  const listaEntradas = document.createElement("div");
  listaEntradas.className = "entradas";

  // **Aqui carregamos as entradas salvas no localStorage**
  let entradasSalvas;
  try {
    entradasSalvas = JSON.parse(localStorage.getItem(`diario-${dia}`)) || [];
  } catch (e) {
    entradasSalvas = [];
  }

  // Renderiza todas as entradas existentes no container
  entradasSalvas.forEach((entrada) => {
    const bloco = criarEntradaHTML(entrada);
    listaEntradas.appendChild(bloco);
  });

  btnSalvar.addEventListener("click", () => {
    const texto = textarea.value.trim();
    if (!texto) {
      alert("Digite algo antes de adicionar.");
      return;
    }

    const agora = new Date();
    const dataHora = agora.toLocaleString("pt-BR");

    const novaEntrada = {
      data: dataHora,
      texto: texto
    };

    // Atualiza array e localStorage
    entradasSalvas.push(novaEntrada);
    localStorage.setItem(`diario-${dia}`, JSON.stringify(entradasSalvas));

    // Renderiza a nova entrada na tela
    const bloco = criarEntradaHTML(novaEntrada);
    listaEntradas.appendChild(bloco);

    textarea.value = "";
  });

  form.appendChild(textarea);
  form.appendChild(btnSalvar);
  secao.appendChild(titulo);
  secao.appendChild(form);
  secao.appendChild(listaEntradas);
  container.appendChild(secao);
});

// Exportar todo o diário em arquivo .txt
document.getElementById("exportar-btn").addEventListener("click", () => {
  let conteudo = "📒 Diário da Semana\n\n";

  diasDaSemana.forEach((dia) => {
    let entradas;
    try {
      entradas = JSON.parse(localStorage.getItem(`diario-${dia}`)) || [];
    } catch (e) {
      entradas = [];
    }

    if (entradas.length > 0) {
      conteudo += `--- ${dia} ---\n`;
      entradas.forEach((e) => {
        conteudo += `[${e.data}]\n${e.texto}\n\n`;
      });
    }
  });

  if (conteudo.trim() === "📒 Diário da Semana") {
    alert("Nenhuma entrada para exportar.");
    return;
  }

  const blob = new Blob([conteudo], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "diario-semanal.txt";
  a.click();
  URL.revokeObjectURL(url);
});

// Limpar o diário
document.getElementById("limpar-btn").addEventListener("click", () => {
  if (confirm("Tem certeza que deseja apagar TODO o diário?")) {
    diasDaSemana.forEach((dia) => {
      localStorage.removeItem(`diario-${dia}`);
    });
    location.reload();
  }
});