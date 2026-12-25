// Import getUsers function from api.js
import { getUsers, getPosts } from "./api.js";

// Store all users
let allUsers = [];


// Load users from API
export async function loadUsers() {
    const usersContainer = document.getElementById("users-container");

    try {
        allUsers = await getUsers();

        displayUsers(allUsers);

    } catch (error) {
        usersContainer.textContent = "Failed to load users.";
        console.error(error);
    }
}


// Display users on the page
function displayUsers(users) {
    const usersContainer = document.getElementById("users-container");

    usersContainer.innerHTML = "";

    users.forEach(user => {
        const userCard = document.createElement("div");

        userCard.className = "user-card";

        userCard.innerHTML = `
            <h3>${user.name}</h3>
            <p>Username: @${user.username}</p>
            <p>Email: ${user.email}</p>
            <p>City: ${user.address.city}</p>

            <button class="view-profile-button" data-id="${user.id}">
                View Profile
            </button>
        `;

        usersContainer.appendChild(userCard);
    });
}

// Get posts written by a specific user
export async function getUserPosts(userId) {
    const posts = await getPosts();

    return posts.filter(post => post.userId === Number(userId));
}

// Get a single user by ID
export function getUserById(userId) {
    return allUsers.find(user => user.id === Number(userId));
}
