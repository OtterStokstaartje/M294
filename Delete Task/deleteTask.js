function deleteTask(id) {
  fetch('http://localhost:3000/task/' + id,{
    method:'DELETE'
  }).then(() => {
    window.location.reload();
  })
};
