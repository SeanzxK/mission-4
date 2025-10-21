const submitBtn = document.getElementById("submit-button");
const deleteAll = document.getElementById("deleteAllbtn");
const InputTodo = document.getElementById("input-todo");
const prioritySelect = document.getElementById("priority");
const todoTable = document.getElementById("todoTable").querySelector("tbody");
const doneList = document.getElementById("done-column");
const deadline = document.getElementById("deadline");
const currentTime = document.getElementById("currentTime");


setInterval(() => {
  const now = new Date();
  
  const dateOption = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',        
  };

  const timeOption = {
    hour: '2-digit',      
    minute: '2-digit',    
    second: '2-digit',
    hour12: false 
  }

  const date = now.toLocaleDateString('id-ID',dateOption);
  const time = now.toLocaleTimeString('id-ID',timeOption);

  currentTime.innerHTML = `${date}<br>${time}`
}, 1000); 

let tasks = []

submitBtn.addEventListener("click", () => {
    const taskText = InputTodo.value.trim();
    const priorityValue = prioritySelect.value;
    const deadlineValue = deadline.value;

    if(taskText === ''){
        alert('You have to fill the task!');
        return; 
    }

    const task = {
        id: Date.now(),
        taskText,
        priorityValue,
        deadlineValue, 
    }

    tasks.push(task);
    renderTodos();
    InputTodo.value = "";
    prioritySelect.value = "Low";
    deadline.value = "";
})

function renderTodos(){
    
}










