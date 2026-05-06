let count = 4;

function allowDrop(event) {
  event.preventDefault();
}

function drag(event) {
  event.dataTransfer.setData("text", event.target.id);
}

function drop(event) {
  event.preventDefault();

  let taskId = event.dataTransfer.getData("text");
  let task = document.getElementById(taskId);

  if (event.target.classList.contains("column")) {
    event.target.insertBefore(task, event.target.querySelector(".add-task"));
  }
}

function addTask(button) {

  let column = button.parentElement.parentElement;
  let input = column.querySelector(".task-input");

  if (input.value.trim() === "") {
    alert("Enter task name");
    return;
  }

  let task = document.createElement("div");

  task.className = "task";
  task.draggable = true;
  task.id = "task" + count++;

  task.innerText = input.value;

  task.ondragstart = drag;

  column.insertBefore(task, column.querySelector(".add-task"));

  input.value = "";
}