document.addEventListener("DOMContentLoaded", function () {
    let currentCategory = "";

    const categories = [
        "personalTasks",
        "workTasks",
        "shoppingTasks",
        "codingTasks",
        "healthTasks"
    ];

    function updateTotalTasks() {
        let total = 0;
        categories.forEach(category => {
            total += (localStorage.getItem(category) || "").split("<li>").length - 1;
        });
        document.getElementById("totalTasks").textContent = total;
    }

    window.showTasks = function (category) {
        currentCategory = category;
        document.getElementById("taskCategory").textContent =
            category.replace("Tasks", "") + " Tasks";
        document.getElementById("taskList").innerHTML =
            localStorage.getItem(category) || "";
        updateTaskCount();
    };

    window.addTask = function () {
        if (currentCategory === "") {
            alert("Please select a category first.");
            return;
        }
        const input = document.getElementById("taskInput");
        if (input.value.trim() !== "") {
            const li = document.createElement("li");
            li.innerHTML = `${input.value} <button onclick="completeTask(this)">\u2714</button>`;
            document.getElementById("taskList").prepend(li);
            saveTasks();
            input.value = "";
            updateTaskCount();
        }
    };

    window.completeTask = function (button) {
        button.parentNode.style.textDecoration = "line-through";
        button.parentNode.style.backgroundColor = "#d4edda";
        button.remove();
        saveTasks();
    };

    function saveTasks() {
        localStorage.setItem(
            currentCategory,
            document.getElementById("taskList").innerHTML
        );
        updateTotalTasks();
    }

    function updateTaskCount() {
        const count = document.getElementById("taskList").children.length;
        document.getElementById("taskCount").textContent = count;
    }

    updateTotalTasks();
});
