document.addEventListener("DOMContentLoaded", () => {
    const tasksForm = document.getElementById("tasksForm");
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
    new FormData(tasksForm);
});