/* completed */ 
function openTask() {
    fetch('http://localhost:3000/tasks', {
        method: 'PUT',
        headers: {
            'content-Type': 'application/json'
        },
        body: JSON.stringify({
            "id": 1,
            "completed": true,
            "title": "Feed pets"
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
function editTask() {
    let inputValue = document.getElementById("myInput").value;
    fetch('http://localhost:3000/tasks', {
        method: 'PUT',
        headers: {
            'content-Type': 'application/json'
        },
        body: JSON.stringify({
            "id": 1,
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
function closeTask() {
    fetch('http://localhost:3000/tasks', {
        method: 'PUT',
        headers: {
            'content-Type': 'application/json'
        },
        body: JSON.stringify({
            "id": 1,
            "completed": false,
            "title": "Feed pets"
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