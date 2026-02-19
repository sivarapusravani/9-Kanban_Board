let tasks = JSON.parse(localStorage.getItem("kanbanTasks")) || {
  todo: [],
  progress: [],
  done: []
};

/* Render tasks */
function render() {
  ["todo", "progress", "done"].forEach(status => {
    const column = document.getElementById(status);
    column.innerHTML = "";

    tasks[status].forEach((text, index) => {
      const div = document.createElement("div");
      div.className = "task";
      div.textContent = text;
      div.draggable = true;

      div.addEventListener("dragstart", e => {
        e.dataTransfer.setData("text/plain", JSON.stringify({ status, index }));
      });

      column.appendChild(div);
    });
  });

  localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
}

/* Add task */
function addTask(status) {
  const text = prompt("Enter task:");
  if (!text) return;

  tasks[status].push(text);
  render();
}

/* Drag drop handling */
document.querySelectorAll(".tasks").forEach(column => {
  column.addEventListener("dragover", e => e.preventDefault());

  column.addEventListener("drop", e => {
    const data = JSON.parse(e.dataTransfer.getData("text/plain"));
    const movedTask = tasks[data.status][data.index];

    tasks[data.status].splice(data.index, 1);
    tasks[column.id].push(movedTask);

    render();
  });
});

/* Initial render */
render();