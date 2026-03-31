//seleciona os elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const expense = document.getElementById("expense")
const category = document.getElementById("category")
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

function expenseAdd(newExpense) {
  try {
    //cria o elemento para adicionar na lista de despesas
    
  } catch (error) {
    alert("Não foi possível atualizar a lista de despesas.")
    console.log("error")
  }
}