// Função utilitária: converte string de data "YYYY-MM-DD" para objeto Date
function parseDataString(str) {
  const partes = str.split("-");
  return new Date(parseInt(partes[0]), parseInt(partes[1]) - 1, parseInt(partes[2]));
}

// Filtra histórico para período especificado
function filtrarHistoricoPorPeriodo(historico, periodo) {
  const hoje = new Date();
  let dataLimite;

  switch (periodo) {
    case "hoje":
      // só datas iguais a hoje
      dataLimite = hoje;
      break;
    case "semana":
      dataLimite = new Date();
      dataLimite.setDate(hoje.getDate() - 7);
      break;
    case "mes":
      dataLimite = new Date();
      dataLimite.setMonth(hoje.getMonth() - 1);
      break;
    case "ano":
      dataLimite = new Date();
      dataLimite.setFullYear(hoje.getFullYear() - 1);
      break;
    default:
      dataLimite = new Date(0); // tudo
  }

  return historico.filter(entry => {
    const d = parseDataString(entry.data);
    if (periodo === "hoje") {
      // Verifica se a data é igual ao dia, mês e ano de hoje
      return d.getFullYear() === hoje.getFullYear() &&
             d.getMonth() === hoje.getMonth() &&
             d.getDate() === hoje.getDate();
    } else {
      return d >= dataLimite && d <= hoje;
    }
  });
}

// Carrega histórico completo
const historicoCompleto = JSON.parse(localStorage.getItem("historicoCheckin")) || [];

// Estado base que vamos contar
const estadosPossiveis = {
  "😢 Triste": 0,
  "😐 Neutro": 0,
  "🙂 Ok": 0,
  "😄 Bem": 0
};

// Cores mapeadas (na mesma ordem das labels)
const cores = [
  "#d5e9f4",
  "#99bddf",
  "#2f4f75",
  "#cbbbd6"
];

const labels = ["Triste", "Neutro", "Ok", "Bem"];

// Cria o gráfico vazio para reutilizar
const ctx = document.getElementById("graficoPizzaHumor").getContext("2d");
let meuGrafico = null;

function construirGrafico(periodo) {
  const historicoFiltrado = filtrarHistoricoPorPeriodo(historicoCompleto, periodo);

  // Zera contagens
  const contagem = {
    "😢 Triste": 0,
    "😐 Neutro": 0,
    "🙂 Ok": 0,
    "😄 Bem": 0
  };

  historicoFiltrado.forEach(entry => {
    if (contagem.hasOwnProperty(entry.humorTexto)) {
      contagem[entry.humorTexto]++;
    }
  });

  const total = Object.values(contagem).reduce((s, v) => s + v, 0);

  const dataValores = labels.map((lab, idx) => {
    const chave = Object.keys(contagem)[idx];
    return contagem[chave];
  });

  // Se o gráfico já existe, destrói antes de recriar
  if (meuGrafico) {
    meuGrafico.destroy();
  }

  meuGrafico = new Chart(ctx, {
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        data: dataValores,
        backgroundColor: cores,
        borderColor: "#ffffff",
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      plugins: {
        datalabels: {
          color: "#fff",
          formatter: (value) => {
            if (total === 0) return "";
            const perc = (value / total * 100).toFixed(1);
            return perc + "%";
          },
          font: {
            weight: "bold",
            size: 14
          },
          anchor: "center"
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const valor = context.raw;
              const perc = total > 0 ? (valor / total * 100).toFixed(1) : 0;
              return `${context.label}: ${valor} (${perc}%)`;
            }
          }
        },
        legend: {
          position: "bottom"
        }
      },
      plugins: [ChartDataLabels]
    }
  });

  // Se total = 0, mostra uma mensagem alternativa
  if (total === 0) {
    // Desenhar mensagem acima do canvas
    ctx.font = "16px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Nenhum check-in nesse período", ctx.canvas.width / 2, ctx.canvas.height / 2);
  }
}

// Inicializa com “semana” ou outro padrão
construirGrafico("semana");

// Botões para alternar período
document.querySelectorAll("#btns-periodo button").forEach(btn => {
  btn.addEventListener("click", () => {
    const periodo = btn.getAttribute("data-periodo");
    construirGrafico(periodo);
  });
});