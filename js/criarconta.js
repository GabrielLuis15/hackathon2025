// Cria os elementos na tela
const input = document.createElement('input');
input.type = 'text';
input.id = 'campoTexto';
input.placeholder = 'Digite algo...';

const botao = document.createElement('button');
botao.id = 'btnCriar';
botao.textContent = 'Criar';

document.body.appendChild(input);
document.body.appendChild(botao);

// Lógica de clique
btnCriar.addEventListener('click', () => {
  const valor = input.value.trim();

  if (valor === '') {
    alert('Digite dados válidos!');
  } else {
    alert('Você digitou: ' + valor);
    // Aqui segue a lógica normal
  }
});
