
  const ul = document.getElementById('myUL');
  const list = document.createDocumentFragment();
  const url = 'http://localhost:3000/tasks';

  // Show Tasks in backend
  document.addEventListener("DOMContentLoaded", () => {
    const myDIV = document.getElementById("myDIV");
  });

  function getData() {
    fetch("http://localhost:3000/tasks")
    .then((responce) => responce.json())
    .then((data) => {
        tasks = data;
    })
    .catch((error) => console.error("oops:", error));
  }

  document.addEventListener("submit", (event) => {
    event.preventDefault();
    new FormData(myDIV);
    
    fetch(url)
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      let myUL = data;

      myUL.map(function(task) {
        let li = document.createElement('li');
        let title = document.createElement('span');

        title.innerHTML = `${task.title}`;

        li.appendChild(title);
        list.appendChild(li);
      });
    })
    .catch(function(error) {
      console.log(error);
    });

  ul.appendChild(list);
  });