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
      "completed": false,
      "title": inputValue
    }; 

  fetch('http://localhost:3000/tasks', {
      method: 'POST',
      headers: {
          'Content-Type': 'application/json'
      },
      body: JSON.stringify(task)

  }).then((response) => {})
  .then((data) => {})
  .then(() => {
      window.location.reload();
  })
  .catch((error) => {
      alert("Something went wrong ! :(");
  });

  let span = document.createElement("SPAN");
  let txt = document.createTextNode("\uD83D\uDDD1");
  span.className = "close";
  span.appendChild(txt);
  li.appendChild(span);
}
