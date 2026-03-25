
const input = document.getElementById("list-item");
const alertElement = document.getElementById("alert");
const form = document.querySelector("form");
const list = document.querySelector("ul");
const buttonClose = document.getElementById("close");

buttonClose.onclick = (event) => {
  alertElement.classList.remove("alert-show");
}

// Deleta o arquivo da Lista
list.onclick = (event) => {
  alertElement.classList.remove("alert-show");
  // Verifica se o elemento clicado (ou o pai dele) tem a classe "delete"
  if (event.target.classList.contains("delete")) {
    event.preventDefault(); // Impede o link de recarregar a página

    // Encontra o item (li) pai do botão de deletar e o remove
    const itemToRemove = event.target.closest("li");
    itemToRemove.remove();

    // Opcional: Chamar uma função para mostrar o alerta de remoção
    showAlert();
  }
};


form.onsubmit = (event) => {
  event.preventDefault();

  if (input.value !== "") {

    try {
      const newItem = document.createElement("li")
      const newItemDiv = document.createElement("div");
      newItemDiv.classList.add("item")
      const newItemDivImage = document.createElement("div");
      newItemDivImage.classList.add("checkbox-image")
      const newItemInput = document.createElement("input");
      newItemInput.setAttribute("type", "checkbox");
      const newItemName = document.createElement("p");
      const newItemButton = document.createElement("a");
      newItemButton.classList.add("delete")

      newItemName.textContent = input.value;

      newItemDiv.append(newItemDivImage, newItemInput, newItemName);
      newItem.append(newItemDiv, newItemButton);

      list.prepend(newItem);

      input.value = "";

    } catch (error) {
      alert("Não foi possivel adicionar o item")
    }
  } else {
    alert("Preencha o campo para adicionar um item")
  }

}

function showAlert() {
  alertElement.classList.add("alert-show");

}