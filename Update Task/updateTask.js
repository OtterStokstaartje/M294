function updateTask(id) {
    fetch('http://localhost:3000/task/' + id,{
        method:'PUT'
    }).then(() => {
      
    }).catch((error) => {
        console.log(error)
    })
};