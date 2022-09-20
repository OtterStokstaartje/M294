function updateTask(id) {
    fetch('http://localhost:3000/task/' + id,{
        method:'PUT',
        headers: {
            'content-Type': 'application/json'
        },
        body: JSON.stringify({
            completed: true
        })
    })
    .then((response) => {
        response.JSON;
    }).then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    })
};