function renderTasks(tasks) {
  const ul =document.querySelector('#myUL')
  tasks.forEach((task) => {
      const titleCell = document.createElement('li');
      titleCell.innerText = task.title;

      let span = document.createElement("SPAN");
      let txt = document.createTextNode("\u00D7");
      span.addEventListener("click", () => {
          deleteTask(task.id);
      })
      span.className = "close";
      span.appendChild(txt);
      titleCell.appendChild(span);

      ul.appendChild(titleCell);
  })    
};


function showTasks() {
  fetch('http://localhost:3000/tasks', {
      method: 'GET',
      headers: {
          'Content-Type': 'application/json'
      }

  }).then((response) => {
      return response.json();
  })
  .then((data) => {
      renderTasks(data);
  })
  .catch(() => {
      alert("Something went wrong ! :(");
  })
  
}
  

document.addEventListener("DOMContentLoaded", () => {
  showTasks();
});
