

 const userData = () => {
  const url = "https://jsonplaceholder.typicode.com/todos"
  fetch(url)
  .then(res => res.json())
  .then(data => {
      displayData(data)
  })
 }


const displayData = (todos) => {
  const todoContainer = document.getElementById("todo-container")
  todoContainer.innerHTML="";

  todos.forEach(todo => {
     const todoCard = document.createElement("div")
     todoCard.innerHTML = `
       <div class="card-container">

        <p>

        ${todo.completed === true ? ` <i class="fa-solid fa-square-check"></i>` : ` <i class="fa-regular fa-square-check"></i>  ` } 
       
       
        </p>

        <p>${todo.title}</p>
    </div>
     
     `
     todoContainer.appendChild(todoCard);
  })
}

// "userId": 1,
// "id": 2,
// "title": "quis ut nam facilis et officia qui",
// "completed": false
// },