/* completed */ 
function openTask(id, title) {
    fetch('http://localhost:3000/tasks', {
        method: 'PUT',
        headers: {
            'content-Type': 'application/json'
        },
        body: JSON.stringify({
            "id": id,
            "completed": true,
            "title": title
        })
    })
    .then((response) => {
        response.json();
    }).then((data) => {
        console.log(data);
    })
    .then(() => {
        window.location.reload();
    })
}

/* edit */
function editTask(id) {
    let inputValue = document.getElementById("myInput").value;
    document.getElementById("myInput").value = "";
    fetch('http://localhost:3000/tasks', {
        method: 'PUT',
        headers: {
            'content-Type': 'application/json'
        },
        body: JSON.stringify({
            "id": id,
            "completed": false,
            "title": inputValue
        })
    })
    .then((response) => {
        response.json();
    }).then((data) => {
        console.log(data);
    })
    .then(() => {
        window.location.reload();
    })
}

/* close */
function closeTask(id, title) {
    fetch('http://localhost:3000/tasks', {
        method: 'PUT',
        headers: {
            'content-Type': 'application/json'
        },
        body: JSON.stringify({
            "id": id,
            "completed": false,
            "title": title
        })
    })
    .then((response) => {
        response.json();
    }).then((data) => {
        console.log(data);
    })
    .then(() => {
        window.location.reload();
    })
}