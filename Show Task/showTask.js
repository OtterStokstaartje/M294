function renderTasks(tasks) {
    const ul = document.querySelector('#myUL');
    tasks.forEach((task) => {
        let titleCell = document.createElement('li');
        titleCell.innerText = task.title;
        let txt;

        let compOpen = document.createElement("label")
        if (task.completed) {
            compOpen.innerHTML = "Completed";
        } else {
            compOpen.innerHTML = "Open";
        }
        compOpen.className = "complete-open";
        titleCell.appendChild(compOpen);
    
        let updBtn = document.createElement("span");
        txt = document.createTextNode("\uD83D\uDD89");
        updBtn.addEventListener("click", () => {
            updateTask(task.id);
        })
        updBtn.className = "update";
        updBtn.appendChild(txt);
        titleCell.appendChild(updBtn);

        let delBtn = document.createElement("span");
        txt = document.createTextNode("\uD83D\uDDD1");
        delBtn.addEventListener("click", () => {
            deleteTask(task.id);
        })
        delBtn.className = "close";
        delBtn.appendChild(txt);
        titleCell.appendChild(delBtn);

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
