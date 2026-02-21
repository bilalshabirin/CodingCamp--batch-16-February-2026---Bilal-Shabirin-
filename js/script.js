let tasks = [];
let filter = "all";

function addTask() {
  const text = document.getElementById("taskInput").value;
  const date = document.getElementById("dateInput").value;

  if (!text || !date) {
    alert("Please fill all fields!");
    return;
  }

  tasks.push({
    text,
    date,
    completed: false
  });

  document.getElementById("taskInput").value = "";
  document.getElementById("dateInput").value = "";

  render();
}

function toggleStatus(index) {
  tasks[index].completed = !tasks[index].completed;
  render();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  render();
}

function deleteAll() {
  tasks = [];
  render();
}

function setFilter(value) {
  filter = value;
  render();
}

function render() {
  const table = document.getElementById("taskTable");
  table.innerHTML = "";

  tasks.forEach((task, index) => {

    if (filter === "pending" && task.completed) return;
    if (filter === "completed" && !task.completed) return;

    const row = `
      <tr>
        <td class="${task.completed ? 'completed' : ''}">
          ${task.text}
        </td>
        <td>${task.date}</td>
        <td>
          <button onclick="toggleStatus(${index})">
            ${task.completed ? "Completed" : "Pending"}
          </button>
        </td>
        <td>
          <button onclick="deleteTask(${index})">Delete</button>
        </td>
      </tr>
    `;

    table.innerHTML += row;
  });
}