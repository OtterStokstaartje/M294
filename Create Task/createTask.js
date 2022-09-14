function createTask(task){
    fetch("http://localhost:3000/task", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(task)
    }).then(() => {
        alert("Task has been created");
    }).catch(() => {
        alert("Something went wrong!");
    })
}

document.addEventListener('DOMContentLoaded', () => {
    const createTaskForm = document.getElementById('createTaskForm');
    createTaskForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const createTaskFormData = new FormData(createTaskForm);
        createTask({ title: createTaskFormData.get('title')})
    })
})