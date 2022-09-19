function renderTasks(tasks){
  const ul = document.querySelector("#myUL")
  tasks.forEach((task) => {
    const titleCell = document.createElement("li");
    titleCell.innerText = task.title;

    ul.appendChild(titleCell);
  })

  /* const tbody = document.querySelector("#tasks tbody");
  tasks.forEach((task) => {
    const row = document.createElement('tr');

    const titleCell = document.createElement('td');
    titleCell.innerText = task.title;
    const completedCell = document.createElement('td');
    completedCell.innerText = task.completed ? "true" : "false";

    row.appendChild(titleCell);
    row.appendChild(completedCell);
    tbody.appendChild(row); 
  }) */
}

function showTasks() {
  fetch("http://localhost:3000/tasks", {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  }).then((response) => {
    return response.json();
  }).then((data) => {
    renderTasks(data);
  }).catch(() => {
    alert("Something went wrong :(");
  })
}

document.addEventListener("DOMContentLoaded", () => {
  showTasks();
})