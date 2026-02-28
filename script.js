// Productivity Board

let taskdata = {};

const backlog = document.querySelector("#backlog");
const progress = document.querySelector("#inprogress");
const completed = document.querySelector("#completed");
const columns = [backlog, progress, completed];
let dragElement = null;

// Create Task
function createTask(title, description) {
    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");
    div.innerHTML = `
        <h2>${title}</h2>
        <p>${description}</p>
        <button class="delete">Delete</button>
        <button class="edit">Edit</button>
    `;

    div.addEventListener("dragstart", () => {
        dragElement = div;
    });

    div.querySelector(".delete").addEventListener("click", () => {
        div.remove();
        updateTaskData(); // Increase Count and local storage
    });

    div.querySelector(".edit").addEventListener("click", () => {
        const titleEl = div.querySelector("h2");
        const DescEl = div.querySelector("p");
        const newTitle = prompt("Edit Title", titleEl.innerText);
        const newDesc = prompt("Edit Description", DescEl.innerText);

        if (newTitle === null || DescEl === null) {
            return;
        }
        if (!newTitle.trim() || !newDesc.trim()) {
            return;
        }

        titleEl.innerText = newTitle;
        DescEl.innerText = newDesc;

        updateTaskData();

    });

    return div;
}

// localStorage
function updateTaskData() {

    columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        taskdata[col.id] = Array.from(tasks).map(t => ({
            title: t.querySelector("h2").innerText,
            description: t.querySelector("p").innerText
        }));

        const count = col.querySelector(".right");
        if (count) {
            count.innerText = tasks.length;
        }
    });

    localStorage.setItem("task", JSON.stringify(taskdata));
}

// drag and drop
function addEventDragOnColumn(column) {
    column.addEventListener("dragenter", e => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", e => {
        e.preventDefault();
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", e => e.preventDefault());

    column.addEventListener("drop", e => {
        e.preventDefault();
        if (dragElement) {
            column.appendChild(dragElement);
            column.classList.remove("hover-over");
            updateTaskData();
        }
    });
}

columns.forEach(addEventDragOnColumn);

// Load tasks from localStorage

if (localStorage.getItem("task")) {

    const data = JSON.parse(localStorage.getItem("task"));
    for (const colId in data) {
        const column = document.querySelector(`#${colId}`);
        data[colId].forEach(task => {
            const taskDiv = createTask(task.title, task.description);
            column.appendChild(taskDiv);
        });
    }
    updateTaskData();
}


const togglebutton = document.querySelector("#toggle-btn");
const addtaskButton = document.querySelector(".add-new-task");
const modal = document.querySelector(".modal");
const modalBg = document.querySelectorAll(".modal .bg");

togglebutton.addEventListener("click", () =>
    modal.classList.toggle("active")
);

modalBg.forEach(bg => bg.addEventListener("click", () =>
    modal.classList.remove("active")
));

addtaskButton.addEventListener("click", () => {

    const titleInput = document.querySelector("#task-title-input");
    const desInput = document.querySelector("#task-des-input");
    const title = titleInput.value.trim();
    const description = desInput.value.trim();

    if (!title || !description)
        return;

    const newTask = createTask(title, description);
    backlog.appendChild(newTask);
    updateTaskData();

    modal.classList.remove("active");

    // Remove value for Modal pop-up

    titleInput.value = "";
    desInput.value = "";

});

