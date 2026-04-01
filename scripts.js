//seleciona os elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")

//seleciona os elementos da lista
const expenseList = document.querySelector("ul")
const expenseQuantity = document.querySelector("aside header p span")
const expenseTotal = document.querySelector("aside header h2")
//captura o evento de input no campo de valor
amount.oninput = () => {
  //remove tudo que não for número do valor digitado
  let value = amount.value.replace(/\D/g, "")

  //traformar o valor em centavos
  value = Number(value) / 100


  //Atualiza o valor do input.
  amount.value = formatCurrency(value)
}

function formatCurrency(value) {
  //formata o valor para o formato de moeda brasileira
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
  return value
}

//captura o evento de submit do formulário
form.onsubmit = (event) => {
  //nao recarrega a página ao enviar o formulário
  event.preventDefault()
//ccria um novo objeto de despesa com os valores do formulário
  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    created_at: new Date(),
  }
  
//chamada da função para adicionar a nova despesa à lista de despesas
  expenseAdd(newExpense)
}
//adiciona um novo item na lista
function expenseAdd(newExpense) {
  try {
    //cria o elemento para adicionar na lista de despesas
    const expenseItem = document.createElement("li");
    expenseItem.classList.add("expense");

    //cria o icone da categoria
    const expenseIcon = document.createElement("img");
    expenseIcon.setAttribute("src", `./img/${newExpense.category_id}.svg`);
    expenseIcon.setAttribute("alt", `Ícone de ${newExpense.category_name}`);

    //cria a info da despesa
    const expenseInfo = document.createElement("div");
    expenseInfo.classList.add("expense-info");

    //cria o nome da despesa
    const expenseName = document.createElement("strong");
    expenseName.textContent = newExpense.expense;

    //cria a categoria da despesa
    const expenseCategory = document.createElement("span");
    expenseCategory.textContent = newExpense.category_name;

    //adiciona nome e categoria na div das informações da despesa
    expenseInfo.append(expenseName, expenseCategory);

    //cria o valor da despesa
    const expenseAmount = document.createElement("span");
    expenseAmount.classList.add("expense-amount");
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount}`;

    //cria o ícone de remover
    const removeIcon = document.createElement("img");
    removeIcon.setAttribute("src", "./img/remove.svg");
    removeIcon.setAttribute("alt", "remover");
    removeIcon.classList.add("remove-icon");

    //adiciona os elementos ao item
    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

    //adiciona o item na lista de despesas
    const expenseList = document.querySelector("ul");
    if (expenseList) {
      expenseList.appendChild(expenseItem);
    }
    formClear()
    //Atualiza os totais
    updateTotals();
  } catch (error) {
    alert("Não foi possível atualizar a lista de despesas.");
    console.log(error);
  }
}
//atualizar os totais de despesas
function updateTotals() {
try {
//recupera todos os itens (li) da lista (ul)
const items = expenseList.children
//atualiza a quantidade de itens na lista
expenseQuantity.textContent = `${items.length} ${items.length > 1 ? "despesas" : "despesa"}`;
//variavel para incrementar o total
let total = 0;
//percorre os itens da lista
for (let item = 0; item < items.length; item++) {
  const itemAmount = items[item].querySelector(".expense-amount");
  //remove tudo que não for número ou vírgula do valor do item
  let valueText = itemAmount.textContent.replace(/[^\d,]/g, "").replace(",", ".");
  //converter o valor para float
  let value = parseFloat(valueText);
  //verifica se o valor é um número válido
  if (isNaN(value)) {
    alert("Valor inválido encontrado em um item da lista.");
    return;
  }
  //incrementa o total com o valor do item
  total += value;
}
//atualiza o total formatado como moeda
expenseTotal.textContent = total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
} catch (error) {
  console.log(error);
  alert("Não foi possível atualizar os totais de despesas.");
}
}

//evento que captura o clique no ícone de remover
expenseList.addEventListener("click", function(event) {
  //verifica se o elemento clicado é o ícone de remover
  if (event.target.classList.contains("remove-icon")) {
    //remove o item da lista
    event.target.parentElement.remove();
    //atualiza os totais após remover o item
    updateTotals();
  }
});

function formClear() {
  //limpa os campos do formulário
  expense.value = "";
  category.value = "";
  amount.value = "";

  expense.focus();
}