let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editId = null;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function clearForm() {
    document.getElementById("taskForm").reset();
    editId = null;
    document.getElementById("heading").innerText = "Add New Task";
    document.getElementById("submitBtn").innerText = "+ Add Task";
}

function addTask(event) {
    event.preventDefault();

    let title = document.getElementById("title").value.trim();
    let description = document.getElementById("description").value.trim();
    let dueDate = document.getElementById("dueDate").value;
    let priority = document.getElementById("priority").value;

    if (title === "" || dueDate === "") {
        alert("Please enter title and due date");
        return;
    }

    if (editId === null) {
        let task = {
            id: Date.now(),
            title: title,
            description: description,
            dueDate: dueDate,
            priority: priority
        };

        tasks.push(task);
    } else {
        tasks = tasks.map(function (task) {
            if (task.id === editId) {
                return {
                    id: task.id,
                    title: title,
                    description: description,
                    dueDate: dueDate,
                    priority: priority
                };
            }

            return task;
        });
    }

    saveTasks();
    clearForm();
    displayTasks();
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    let search = document.getElementById("search").value.toLowerCase();
    let filter = document.getElementById("filter").value;

    taskList.innerHTML = "";

    let newTasks = tasks.filter(function (task) {
        let searchMatch = task.title.toLowerCase().includes(search);
        let filterMatch = filter === "all" || task.priority === filter;

        return searchMatch && filterMatch;
    });

    if (newTasks.length === 0) {
        taskList.innerHTML = "<p>No Tasks Found</p>";
        return;
    }

    newTasks.forEach(function (task) {
        let div = document.createElement("div");
        div.className = "task " + task.priority;

        let h3 = document.createElement("h3");
        h3.innerText = task.title;

        let p1 = document.createElement("p");
        p1.innerText = task.description || "No Description";

        let p2 = document.createElement("p");
        p2.innerText = "Due Date: " + task.dueDate;

        let p3 = document.createElement("p");
        p3.innerText = "Priority: " + task.priority.toUpperCase();

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.className = "edit";

        editBtn.onclick = function () {
            editTask(task.id);
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.onclick = function () {
            deleteTask(task.id);
        };

        div.appendChild(h3);
        div.appendChild(p1);
        div.appendChild(p2);
        div.appendChild(p3);
        div.appendChild(editBtn);
        div.appendChild(deleteBtn);

        taskList.appendChild(div);
    });
}

function editTask(id) {
    let task = tasks.find(function (task) {
        return task.id === id;
    });

    if (task) {
        editId = id;

        document.getElementById("title").value = task.title;
        document.getElementById("description").value = task.description;
        document.getElementById("dueDate").value = task.dueDate;
        document.getElementById("priority").value = task.priority;

        document.getElementById("heading").innerText = "Edit Task";
        document.getElementById("submitBtn").innerText = "Update Task";

        window.scrollTo(0, 0);
    }
}

function deleteTask(id) {
    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    saveTasks();
    displayTasks();
}

document.getElementById("search").addEventListener("input", function () {
    displayTasks();
});

document.getElementById("filter").addEventListener("change", function () {
    displayTasks();
});

document.getElementById("taskForm").addEventListener("submit", addTask);

displayTasks();