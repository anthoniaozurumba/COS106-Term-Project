let tasks = [];

function addTask() {

    const input = document.getElementById("taskInput");

    const task = input.value.trim();

    if(task === ""){
        alert("Please enter a task.");
        return;
    }

    tasks.push(task);

    displayTasks();

    input.value = "";
}

function displayTasks(){

    const list = document.getElementById("taskList");

    list.innerHTML = "";

    tasks.forEach(function(task,index){

        const li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <button onclick="completeTask(this)">
                Complete
            </button>

            <button onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        list.appendChild(li);

    });

}

function deleteTask(index){

    tasks.splice(index,1);

    displayTasks();

}

function completeTask(button){

    button.parentElement.style.textDecoration="line-through";

    button.parentElement.style.color="green";

}
