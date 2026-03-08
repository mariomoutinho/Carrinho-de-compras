// carrinho: { "Celular": { qtd: 2, preco: 1400 } }
const carrinho = {};
let total = 0;

function adicionar() {
  const selectProduto = document.getElementById("produto");
  const inputQuantidade = document.getElementById("quantidade");

  const produtoSelecionado = selectProduto.value; // "Celular - R$1400"
  const quantidade = Number(inputQuantidade.value);

  if (!quantidade || quantidade <= 0) {
    alert("Informe uma quantidade válida (maior que 0).");
    inputQuantidade.focus();
    return;
  }

  const [nomeProduto, precoTexto] = produtoSelecionado.split(" - R$");
  const precoUnitario = Number(precoTexto);

  // se não existe, cria; se existe, soma
  if (!carrinho[nomeProduto]) {
    carrinho[nomeProduto] = { qtd: 0, preco: precoUnitario };
  }

  carrinho[nomeProduto].qtd += quantidade;

  atualizarCarrinhoNaTela();

  inputQuantidade.value = "";
  inputQuantidade.focus();
}

function atualizarCarrinhoNaTela() {
  const listaProdutos = document.getElementById("lista-produtos");
  const valorTotal = document.getElementById("valor-total");

  // limpa tela e recalcula total
  listaProdutos.innerHTML = "";
  total = 0;

  for (const nomeProduto in carrinho) {
    const { qtd, preco } = carrinho[nomeProduto];
    const subtotal = qtd * preco;
    total += subtotal;

    const item = document.createElement("section");
    item.classList.add("carrinho__produtos__produto");
    item.innerHTML = `<span class="texto-azul">${qtd}x</span> ${nomeProduto} <span class="texto-azul">R$${subtotal}</span>`;

    listaProdutos.appendChild(item);
  }

  valorTotal.textContent = `R$${total}`;
}

function limpar() {
  // apaga tudo do objeto
  for (const nomeProduto in carrinho) {
    delete carrinho[nomeProduto];
  }

  total = 0;
  document.getElementById("lista-produtos").innerHTML = "";
  document.getElementById("valor-total").textContent = "R$0";
  document.getElementById("quantidade").value = "";
}
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".formulario");
  const inputQuantidade = document.getElementById("quantidade");

  // Evita que o form dê submit/recarregue a página ao apertar Enter
  form.addEventListener("submit", (e) => e.preventDefault());

  // Enter no campo quantidade = adicionar
  inputQuantidade.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      adicionar();
    }
  });
});