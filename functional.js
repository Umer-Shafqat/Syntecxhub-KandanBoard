// Select dialog & input
const dialog = document.getElementById("task-dialog");
const taskInput = document.getElementById("task-input");

let currentColumn = null;
let editingTask = null;

/* -------------------------------
   ADD TASK BUTTONS
-------------------------------- */
document.querySelectorAll(".add-task").forEach(btn => {
  btn.addEventListener("click", () => {
    currentColumn = btn.dataset.target;
    editingTask = null;

    taskInput.value = "";
    dialog.showModal();
  });
});

/* -------------------------------
   SAVE TASK (Add or Edit)
-------------------------------- */
document.getElementById("save-btn").addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;

  if (editingTask) {
    editingTask.querySelector(".task-title").textContent = text;
  } else {
    addTask(currentColumn, text);
  }

  dialog.close();
});

document.getElementById("cancel-btn").addEventListener("click", () => {
  dialog.close();
});

/* -------------------------------
   ADD TASK FUNCTION
-------------------------------- */
function addTask(column, text) {
  const template = document.getElementById("task-template");
  const task = template.content.cloneNode(true);
  const taskEl = task.querySelector(".task");

  taskEl.querySelector(".task-title").textContent = text;

  // Delete
  taskEl.querySelector(".delete-task").addEventListener("click", () => {
    taskEl.remove();
  });

  // Edit
  taskEl.querySelector(".edit-task").addEventListener("click", () => {
    editingTask = taskEl;
    taskInput.value = taskEl.querySelector(".task-title").textContent;
    dialog.showModal();
  });

  enableDrag(taskEl);

  document
    .querySelector(`.task-list[data-status="${column}"]`)
    .appendChild(taskEl);
}

/* -------------------------------
   DRAG & DROP
-------------------------------- */
function enableDrag(task) {
  task.addEventListener("dragstart", () => {
    task.classList.add("dragging");
  });

  task.addEventListener("dragend", () => {
    task.classList.remove("dragging");
  });
}

document.querySelectorAll(".task-list").forEach(list => {
  list.addEventListener("dragover", e => {
    e.preventDefault();

    const dragging = document.querySelector(".dragging");
    if (dragging) list.appendChild(dragging);
  });
});
