// Import getTodos function from api.js
import { getTodos } from "./api.js";

// Store all todos
let allTodos = [];


// Load todos from API
export async function loadTodos() {
    const todosContainer = document.getElementById("todos-container");
    const todoStats = document.getElementById("todo-stats");

    try {
        allTodos = await getTodos();

        displayTodos(allTodos);
        displayTodoStats(allTodos);
        setupTodoFilters();

    } catch (error) {
        todosContainer.textContent = "Failed to load todos.";
        console.error(error);
    }
}


// Display todos on the page
function displayTodos(todos) {
    const todosContainer = document.getElementById("todos-container");

    todosContainer.innerHTML = "";

    todos.forEach(todo => {
        const todoCard = document.createElement("div");

        todoCard.className = "todo-card";

        todoCard.innerHTML = `
            <h3>${todo.title}</h3>
            <p>Status: ${todo.completed ? "Completed" : "Pending"}</p>
        `;

        todosContainer.appendChild(todoCard);
    });
}


// Display todo statistics
function displayTodoStats(todos) {
    const todoStats = document.getElementById("todo-stats");

    const completed = todos.filter(todo => todo.completed).length;
    const pending = todos.filter(todo => !todo.completed).length;

    todoStats.innerHTML = `
        <p>Completed Tasks: ${completed}</p>
        <p>Pending Tasks: ${pending}</p>
        <p>Total Tasks: ${todos.length}</p>
    `;
}

// Setup todo filters
function setupTodoFilters() {
    const allButton = document.getElementById("all-todos");
    const completedButton = document.getElementById("completed-todos");
    const pendingButton = document.getElementById("pending-todos");

    // Show all tasks
    allButton.addEventListener("click", () => {
        displayTodos(allTodos);
    });

    // Show completed tasks only
    completedButton.addEventListener("click", () => {
        const completedTodos = allTodos.filter(todo => todo.completed);
        displayTodos(completedTodos);
    });

    // Show pending tasks only
    pendingButton.addEventListener("click", () => {
        const pendingTodos = allTodos.filter(todo => !todo.completed);
        displayTodos(pendingTodos);
    });
}