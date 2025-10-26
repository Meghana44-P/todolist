const addBtn = document.getElementById("add-btn");
const taskInput = document.getElementById("task-input");
const taskDateTime = document.getElementById("task-datetime");
const taskList = document.getElementById("task-list");

// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    const taskTime = taskDateTime.value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        text: taskText,
        time: taskTime,
        completed: false,
    };

    addTaskToDOM(task);
    saveTask(task);

    taskInput.value = "";
    taskDateTime.value = "";
});

function addTaskToDOM(task) {
    const li = document.createElement("li");

    const details = document.createElement("div");
    details.classList.add("task-details");
    const taskName = document.createElement("span");
    taskName.textContent = task.text;
    if (task.completed) taskName.classList.add("completed");

    const timeSpan = document.createElement("span");
    timeSpan.classList.add("task-time");
    if (task.time) timeSpan.textContent = `⏰ ${task.time.replace("T", " ")}`;

    details.appendChild(taskName);
    details.appendChild(timeSpan);

    const btns = document.createElement("div");
    btns.classList.add("buttons");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    editBtn.onclick = () => editTask(taskName, task);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delete");
    delBtn.onclick = () => deleteTask(li, task);

    const compBtn = document.createElement("button");
    compBtn.textContent = "Done";
    compBtn.classList.add("complete");
    compBtn.onclick = () => toggleComplete(taskName, task);

    btns.appendChild(editBtn);
    btns.appendChild(compBtn);
    btns.appendChild(delBtn);

    li.appendChild(details);
    li.appendChild(btns);

    taskList.appendChild(li);
}

function saveTask(task) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach((task) => addTaskToDOM(task));
}

function deleteTask(li, task) {
    li.remove();
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const updatedTasks = tasks.filter((t) => t.text !== task.text);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
}

function toggleComplete(taskName, task) {
    taskName.classList.toggle("completed");
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const updated = tasks.map((t) =>
        t.text === task.text ? {...t, completed: !t.completed } : t
    );
    localStorage.setItem("tasks", JSON.stringify(updated));
}

function editTask(taskName, task) {
    const newText = prompt("Edit your task:", taskName.textContent);
    if (newText !== null && newText.trim() !== "") {
        taskName.textContent = newText.trim();

        const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        const updated = tasks.map((t) =>
            t.text === task.text ? {...t, text: newText } : t
        );
        localStorage.setItem("tasks", JSON.stringify(updated));
    }
}