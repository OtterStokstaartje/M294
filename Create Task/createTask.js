/* function createTask(task){
  fetch("http://localhost:3000/tasks", {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(task)
  }).then(() => {
    alert("Yay .. Task created!");
  }).catch(() => {
    alert("Something went wrong");
  })
}

document.addEventListener("DOMContentLoaded", () => {
  const createTaskForm = document.getElementById("myDIV");
  createTaskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const createTaskFormData = new FormData(createTaskForm);
    createTaskForm({ title: createTaskForm.get("title"), completed: false});
  });
}); */

function newElement() {
  let li = document.createElement("li");
  let inputValue = document.getElementById("myInput").value;
  let t = document.createTextNode(inputValue);
  li.appendChild(t);
  if (inputValue === '') {
    alert("You must write something!");
  } else {
    document.getElementById("myUL").appendChild(li);
  }
  document.getElementById("myInput").value = "";

  let task = {
      "id": 3,
      "title": inputValue,
      "completed": false};

  fetch('http://localhost:3000/tasks', {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json'
      },
      body: JSON.stringify(task)

  }).then((response) => {})
  .then((data) => {})
  .catch((error) => {
      alert("Something went wrong ! :(");
  });

  let span = document.createElement("SPAN");
  let txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  li.appendChild(span);

  for (i = 0; i < close.length; i++) {
    close[i].onclick = function() {
      let div = this.parentElement;
      div.style.display = "none";
    }
  }
}