
/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const emptyState = document.getElementById("emptyState");

const pageTitle = document.getElementById("pageTitle");
const currentDate = document.getElementById("currentDate");

const themeToggle = document.getElementById("themeToggle");
const motivationalMessage = document.getElementById("motivationalMessage");


/* =========================================
   2. APPLICATION DATA
========================================= */

// Get previously saved tasks from localStorage.

let tasks = JSON.parse(localStorage.getItem("dayflowTasks")) || [];

// Current navigation and filter.

let currentView = "all";
let currentFilter = "all";


/* =========================================
   3. DATE FUNCTIONS
========================================= */

// Get today's date in YYYY-MM-DD format.

function getTodayDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// Display the current date on the page.

currentDate.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});


// Convert YYYY-MM-DD into a readable date.

function formatDate(dateString) {

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}


/* =========================================
   4. SAVE TASKS
========================================= */

// Save tasks inside the browser.

function saveTasks() {

    localStorage.setItem(
        "dayflowTasks",
        JSON.stringify(tasks)
    );

}


/* =========================================
   5. ADD A NEW TASK
========================================= */

taskForm.addEventListener("submit", function(event) {

    // Prevent the form from refreshing the page.

    event.preventDefault();

    // Get the text entered by the user.

    const taskText = taskInput.value.trim();


    // Check if the input is empty.

    if (taskText === "") {

        alert("Please write a task first! ♡");

        return;

    }


    // Create a new task object.

    const newTask = {

        id: Date.now() + Math.random(),

        text: taskText,

        date: getTodayDate(),

        completed: false,

        important: false

    };


    // Add the task to the array.

    tasks.push(newTask);


    // Save the new task.

    saveTasks();


    // Empty the input.

    taskInput.value = "";


    // Show all tasks after adding.

    currentView = "all";

    currentFilter = "all";

    updateNavigation();

    updateFilters();


    // Refresh the table.

    renderTasks();

});


/* =========================================
   6. DISPLAY TASKS IN THE TABLE
========================================= */

function renderTasks() {

    // Remove the old table rows.

    taskList.innerHTML = "";


    // Make a copy of the tasks.

    let visibleTasks = [...tasks];


    // FILTER 1: SIDEBAR NAVIGATION

    if (currentView === "today") {

        visibleTasks = visibleTasks.filter(function(task) {

            return task.date === getTodayDate();

        });

    }


    if (currentView === "important") {

        visibleTasks = visibleTasks.filter(function(task) {

            return task.important === true;

        });

    }


    if (currentView === "completed") {

        visibleTasks = visibleTasks.filter(function(task) {

            return task.completed === true;

        });

    }


    // FILTER 2: TASK STATUS

    if (currentFilter === "active") {

        visibleTasks = visibleTasks.filter(function(task) {

            return task.completed === false;

        });

    }


    if (currentFilter === "completed") {

        visibleTasks = visibleTasks.filter(function(task) {

            return task.completed === true;

        });

    }


    // SHOW EMPTY STATE IF THERE ARE NO TASKS

    if (visibleTasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }


    // CREATE A TABLE ROW FOR EACH TASK

    visibleTasks.forEach(function(task) {


        // CREATE ROW

        const row = document.createElement("tr");


        // =================================
        // COLUMN 1: TASK NAME
        // =================================

        const taskCell = document.createElement("td");

        const taskName = document.createElement("div");

        taskName.className = "task-name-cell";


        // Create checkbox.

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "table-checkbox";

        checkbox.checked = task.completed;


        // When checkbox changes, complete the task.

        checkbox.addEventListener("change", function() {

            toggleTask(task.id);

        });


        // Create task text.

        const taskText = document.createElement("span");

        taskText.textContent = task.text;


        // Apply line-through if completed.

        if (task.completed) {

            taskText.classList.add("completed-task");

        }


        taskName.appendChild(checkbox);

        taskName.appendChild(taskText);

        taskCell.appendChild(taskName);



        // =================================
        // COLUMN 2: DATE
        // =================================

        const dateCell = document.createElement("td");

        dateCell.textContent = task.date
            ? formatDate(task.date)
            : "Unknown";



        // =================================
        // COLUMN 3: STATUS
        // =================================

        const statusCell = document.createElement("td");

        const status = document.createElement("span");


        if (task.completed) {

            status.className = "status-label status-completed";

            status.textContent = "Completed";

        } else {

            status.className = "status-label status-pending";

            status.textContent = "Pending";

        }


        statusCell.appendChild(status);



        // =================================
        // COLUMN 4: PRIORITY
        // =================================

        const priorityCell = document.createElement("td");

        const priority = document.createElement("span");


        if (task.important) {

            priority.className = "priority-label priority-important";

            priority.textContent = "★ Important";

        } else {

            priority.className = "priority-label priority-normal";

            priority.textContent = "Normal";

        }


        priorityCell.appendChild(priority);



        // =================================
        // COLUMN 5: ACTIONS
        // =================================

        const actionsCell = document.createElement("td");

        const actions = document.createElement("div");

        actions.className = "table-actions";


        // IMPORTANT BUTTON

        const importantButton = document.createElement("button");

        importantButton.type = "button";

        importantButton.className = "table-action-button";

        importantButton.textContent = task.important ? "★" : "☆";

        importantButton.title = "Change priority";

        importantButton.addEventListener("click", function() {

            toggleImportant(task.id);

        });


        // EDIT BUTTON

        const editButton = document.createElement("button");

        editButton.type = "button";

        editButton.className = "table-action-button";

        editButton.textContent = "✎";

        editButton.title = "Edit task";

        editButton.addEventListener("click", function() {

            editTask(task.id);

        });


        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className = "table-action-button delete";

        deleteButton.textContent = "×";

        deleteButton.title = "Delete task";

        deleteButton.addEventListener("click", function() {

            deleteTask(task.id);

        });


        // Put buttons inside the actions container.

        actions.appendChild(importantButton);

        actions.appendChild(editButton);

        actions.appendChild(deleteButton);

        actionsCell.appendChild(actions);



        // =================================
        // ADD ALL COLUMNS TO THE ROW
        // =================================

        row.appendChild(taskCell);

        row.appendChild(dateCell);

        row.appendChild(statusCell);

        row.appendChild(priorityCell);

        row.appendChild(actionsCell);


        // Add the row to the table body.

        taskList.appendChild(row);

    });


    // Update the rest of the page.

    updateStatistics();

    updateMotivationalMessage();

}


/* =========================================
   7. COMPLETE OR UNCOMPLETE A TASK
========================================= */

function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {

                ...task,

                completed: !task.completed

            };

        }

        return task;

    });


    saveTasks();

    renderTasks();

}


/* =========================================
   8. CHANGE TASK PRIORITY
========================================= */

function toggleImportant(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {

                ...task,

                important: !task.important

            };

        }

        return task;

    });


    saveTasks();

    renderTasks();

}


/* =========================================
   9. EDIT A TASK
========================================= */

function editTask(id) {

    // Find the selected task.

    const task = tasks.find(function(task) {

        return task.id === id;

    });


    if (!task) {

        return;

    }


    // Ask the user for the new task name.

    const newText = prompt("Edit your task:", task.text);


    // If Cancel is clicked, stop.

    if (newText === null) {

        return;

    }


    // Prevent empty task names.

    if (newText.trim() === "") {

        alert("Your task cannot be empty!");

        return;

    }


    // Update the task.

    task.text = newText.trim();


    saveTasks();

    renderTasks();

}


/* =========================================
   10. DELETE A TASK
========================================= */

function deleteTask(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this task?"
    );


    if (!confirmation) {

        return;

    }


    // Remove the selected task from the array.

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });


    saveTasks();

    renderTasks();

}


/* =========================================
   11. UPDATE STATISTICS
========================================= */

function updateStatistics() {

    // Total number of tasks.

    const total = tasks.length;


    // Number of completed tasks.

    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    // Number of unfinished tasks.

    const active = total - completed;


    // Display the numbers.

    totalTasks.textContent = total;

    activeTasks.textContent = active;

    completedTasks.textContent = completed;

}


/* =========================================
   12. TASK FILTERS
========================================= */

const filterButtons = document.querySelectorAll(".filter-button");


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected filter.

        currentFilter = button.dataset.filter;


        updateFilters();

        renderTasks();

    });

});


function updateFilters() {

    filterButtons.forEach(function(button) {

        button.classList.toggle(

            "active",

            button.dataset.filter === currentFilter

        );

    });

}


/* =========================================
   13. SIDEBAR NAVIGATION
========================================= */

const navigationButtons = document.querySelectorAll(".nav-link");


const titles = {

    all: "My Tasks ♡",

    today: "Today's Tasks ☼",

    important: "Important Tasks ☆",

    completed: "Completed Tasks ✓"

};


navigationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the selected page.

        currentView = button.dataset.view;


        // Reset the filter.

        currentFilter = "all";


        // Change the page title.

        pageTitle.textContent = titles[currentView];


        updateNavigation();

        updateFilters();

        renderTasks();

    });

});


function updateNavigation() {

    navigationButtons.forEach(function(button) {

        button.classList.toggle(

            "active",

            button.dataset.view === currentView

        );

    });

}


/* =========================================
   14. MOTIVATIONAL MESSAGES
========================================= */

function updateMotivationalMessage() {

    const remaining = tasks.filter(function(task) {

        return !task.completed;

    }).length;


    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    if (tasks.length === 0) {

        motivationalMessage.textContent =
            "A fresh start is a beautiful thing. ♡";

    }

    else if (remaining === 0) {

        motivationalMessage.textContent =
            "You did it! Look at everything you accomplished. ♡";

    }

    else if (completed > 0) {

        motivationalMessage.textContent =
            "Look at you making progress! Keep going. ♡";

    }

    else {

        motivationalMessage.textContent =
            "Little steps matter. You've got this! ♡";

    }

}


/* =========================================
   15. DARK MODE
========================================= */

// Load previously selected theme.

const savedTheme = localStorage.getItem("dayflowTheme");


if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    themeToggle.textContent = "☀";

} else {

    themeToggle.textContent = "☾";

}


// Change theme when clicking the button.

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");


    const isDark = document.body.classList.contains("dark-mode");


    if (isDark) {

        themeToggle.textContent = "☀";

        localStorage.setItem("dayflowTheme", "dark");

    } else {

        themeToggle.textContent = "☾";

        localStorage.setItem("dayflowTheme", "light");

    }

});


/* =========================================
   16. START THE APPLICATION
========================================= */

// Display saved tasks when the page opens.

renderTasks();
