document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const btnAdd = document.getElementById("btnAdd");
  const taskList = document.getElementById("taskList");

  function createTaskElement(text) {
    const li = document.createElement("li");
    li.textContent = text;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    // Botón editar
    const editBtn = document.createElement("button");
    editBtn.textContent = "Editar";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => {
      const nuevoTexto = prompt("Edita el producto:", li.firstChild.textContent);
      if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
        li.firstChild.textContent = nuevoTexto.trim();
      }
    };

    // Botón borrar
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => {
      taskList.removeChild(li);
    };

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(actions);

    return li;
  }

  btnAdd.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text === "") {
      alert("Por favor escribe un producto.");
      return;
    }
    const taskItem = createTaskElement(text);
    taskList.appendChild(taskItem);
    taskInput.value = "";
  });

  taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      btnAdd.click();
    }
  });
});
