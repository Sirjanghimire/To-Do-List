
const taskInput = document.querySelector("#task-input");
const addButton = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");

// Retrieve saved tasks from backend
async function loadTasks() {
    const response = await fetch("/tasks");
    const tasks = await response.json();

    taskList.innerHTML = "";

    tasks.forEach(task => renderTask(task));
}

// Create the visual task element
function renderTask(savedTask) {
    const task = document.createElement("div");
    task.className = "type";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(savedTask.completed);

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = savedTask.title;

    text.classList.toggle("completed", checkbox.checked);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "×";

    // Delete from database
    deleteButton.addEventListener("click", async function () {
        const response = await fetch(`/tasks/${savedTask.id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            task.remove();
        }
    });

    // Update completion in database
    checkbox.addEventListener("change", async function () {
        const response = await fetch(`/tasks/${savedTask.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                completed: checkbox.checked
            })
        });

        if (response.ok) {
            text.classList.toggle("completed", checkbox.checked);
        } else {
            checkbox.checked = !checkbox.checked;
        }
    });

    task.appendChild(checkbox);
    task.appendChild(text);
    task.appendChild(deleteButton);

    taskList.appendChild(task);
}

// Send new task to backend
addButton.addEventListener("click", async function () {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        return;
    }

    const response = await fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: taskName
        })
    });

    if (response.ok) {
        const savedTask = await response.json();
        renderTask(savedTask);
        taskInput.value = "";
    }
});

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addButton.click();
    }
});

const date = document.querySelector("#date");
date.textContent = new Date().toDateString();

loadTasks();
