const API = "http://localhost:5000/tasks";

async function addTask(){

    const title =
    document.getElementById("title").value;

    const description =
    document.getElementById("description").value;

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            title,
            description
        })
    });

    document.getElementById("title").value="";
    document.getElementById("description").value="";

    loadTasks();
}

async function loadTasks(){

    const response =
    await fetch(API);

    const tasks =
    await response.json();

    document.getElementById("taskList")
    .innerHTML =
    tasks.map(task => `
        <div class="task">

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p>Status: ${task.status}</p>

            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>

        </div>
    `).join("");
}

async function deleteTask(id){

    await fetch(
        `${API}/${id}`,
        {
            method:"DELETE"
        }
    );

    loadTasks();
}

loadTasks();