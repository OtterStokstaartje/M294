function renderTasks(tasks) {
    const ul = document.querySelector('#myUL');
    tasks.forEach((task) => {
        let titleCell = document.createElement('li');
        titleCell.innerText = task.title;
        let txt;

        /* open/completed label */
        let compOpen = document.createElement("label")
        if (task.completed) {
            compOpen.innerHTML = "Completed";
            compOpen.className = "completedText";
        } else {
            compOpen.innerHTML = "Open";
            compOpen.className = "openText";
        }
        titleCell.appendChild(compOpen);
    
        /* open Button */
        let openBtn = document.createElement("span");
        txt = document.createTextNode("\u2713");
        openBtn.addEventListener("click", () => {
            openTask(task.id, task.title);
        })
        openBtn.className = "open";
        openBtn.appendChild(txt);
        titleCell.appendChild(openBtn);

        /* edit Button */
        let editBtn = document.createElement("span");
        txt = document.createTextNode("\uD83D\uDD89");
        editBtn.addEventListener("click", () => {
            editTask(task.id);
        })
        editBtn.className = "edit";
        editBtn.appendChild(txt);
        titleCell.appendChild(editBtn);

        /* close Button */
        let closeBtn = document.createElement("span");
        txt = document.createTextNode("\u00D7");
        closeBtn.addEventListener("click", () => {
            closeTask(task.id, task.title);
        })
        closeBtn.className = "close";
        closeBtn.appendChild(txt);
        titleCell.appendChild(closeBtn);


        /* delete label */
        let delBtn = document.createElement("span");
        txt = document.createTextNode("\uD83D\uDDD1");
        delBtn.addEventListener("click", () => {
            deleteTask(task.id);
        })
        delBtn.className = "delete";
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
