function renderTasks(tasks){
  const ul = document.querySelector("#myUL")
  tasks.forEach((task) => {
    const titleCell = document.createElement("li");
    titleCell.innerText = task.title;

    let span = document.createElement("SPAN");
    let txt = document.createTextNode("\u00D7");
    span.className = "close";
    span.appendChild(txt);
    titleCell.appendChild(span);

    for (i = 0; i < close.length; i++) {
      close[i].onclick = function() {
        let div = this.parentElement;
        div.style.display = "none";
      }
    }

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