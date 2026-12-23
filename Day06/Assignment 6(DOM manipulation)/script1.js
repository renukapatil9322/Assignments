const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const error = document.getElementById("error");

function updateCount() {
    document.getElementById("total").textContent = list.children.length;
    document.getElementById("completed").textContent = list.querySelectorAll(".done").length;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();   // stop page reload

    const text = input.value.trim();

    if (text === "") {
        error.textContent = "Please enter a task.";
        return;
    }
    error.textContent = "";

    const li = document.createElement("li");
    li.className = "d-flex align-items-center gap-3 border rounded p-2 mb-2";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input border-secondary m-0";

    const span = document.createElement("span");
    span.className = "flex-grow-1 text-break text-start";
    span.textContent = text;

    checkbox.addEventListener("change", function () {
        li.classList.toggle("done", checkbox.checked);
        li.classList.toggle("bg-success-subtle", checkbox.checked);
        span.classList.toggle("text-decoration-line-through", checkbox.checked);
        updateCount();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-danger btn-sm";
    deleteBtn.textContent = "🗑";
    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCount();
    });

    li.append(checkbox, span, deleteBtn);
    list.appendChild(li);

    input.value = "";
    updateCount();
});