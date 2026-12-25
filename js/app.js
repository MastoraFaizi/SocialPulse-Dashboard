// Import functions from posts.js
import {
    loadPosts,
    getPostById,
    searchPosts,
    filterPostsByAuthor
} from "./posts.js";

// Import functions from users.js
import { loadUsers, getUserById, getUserPosts } from "./users.js";

// Import functions from todos.js
import { loadTodos } from "./todos.js";

// Import functions from api.js
import { getComments } from "./api.js";

const postsGrid = document.getElementById("posts-grid");
const detailsSection = document.getElementById("details-section");
const backButton = document.getElementById("back-button");


// Get main sections
const postsSection = document.getElementById("posts-section");
const usersSection = document.getElementById("users-section");
const todosSection = document.getElementById("todos-section");
const profileSection = document.getElementById("profile-section");

// Handle clicks on View Profile buttons
const usersContainer = document.getElementById("users-container");

usersContainer.addEventListener("click", async (event) => {

    if (event.target.classList.contains("view-profile-button")) {

        const userId = event.target.dataset.id;
        const user = getUserById(userId);

        const profileContainer = document.getElementById("profile-container");

        try {
            const userPosts = await getUserPosts(userId);

            profileContainer.innerHTML = `
                <h3>${user.name}</h3>
                <p>Email: ${user.email}</p>
                <p>Phone: ${user.phone}</p>
                <p>Website: ${user.website}</p>
                <p>City: ${user.address.city}</p>
                <p>Company: ${user.company.name}</p>

                <div class="profile-posts">
                    <h4>Posts by ${user.name}</h4>

                    <div class="profile-posts-grid">
                        ${userPosts.map(post => `
                            <div class="profile-post-card">
                                <h5>${post.title}</h5>
                                <p>${post.body}</p>
                            </div>
                        `).join("")}
                    </div>
                </div>
            `;

            showSection(profileSection);

        } catch (error) {
            profileContainer.textContent = "Failed to load user posts.";
            console.error(error);
        }
    }
});


// Get navigation buttons
const postsTab = document.getElementById("posts-tab");
const usersTab = document.getElementById("users-tab");
const todosTab = document.getElementById("todos-tab");

// Search posts
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", (event) => {
    searchPosts(event.target.value);
});

// Filter posts by author
const authorFilter = document.getElementById("author-filter");

authorFilter.addEventListener("change", (event) => {
    filterPostsByAuthor(event.target.value);
});

const profileBackButton = document.getElementById("profile-back-button");
 
// Clear Search and Author Filters
const clearFiltersButton = document.getElementById("clear-filters");

clearFiltersButton.addEventListener("click", () => {
    searchInput.value = "";
    authorFilter.value = "all";

    searchPosts("");
    filterPostsByAuthor("all");
});


// Show one section and hide the others
function showSection(section) {
    postsSection.hidden = true;
    usersSection.hidden = true;
    todosSection.hidden = true;
    detailsSection.hidden = true;
    profileSection.hidden = true;

    section.hidden = false;
}

backButton.addEventListener("click", () => {
    showSection(postsSection);
});

// Profile Back button
profileBackButton.addEventListener("click", () => {
    showSection(usersSection);
});

// Posts tab click event
postsTab.addEventListener("click", () => {
    showSection(postsSection);
});


// Users tab click event
usersTab.addEventListener("click", () => {
    showSection(usersSection);
});


// Todos tab click event
todosTab.addEventListener("click", () => {
    showSection(todosSection);
});

// Handle clicks on View Details buttons
postsGrid.addEventListener("click", async function (event) {
    if (event.target.classList.contains("view-post-button")) {
        const postId = event.target.dataset.id;

        const post = getPostById(postId);
        const comments = await getComments(postId);

        document.getElementById("post-details").innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.body}</p>
            <small>By: ${post.authorName}</small>
        `;

        const commentsContainer = document.getElementById("comments-container");

        commentsContainer.innerHTML = "<h3>Comments</h3>";

        comments.forEach(comment => {
            commentsContainer.innerHTML += `
                <div class="comment">
                    <h4>${comment.name}</h4>
                    <p>${comment.body}</p>
                    <small>${comment.email}</small>
                </div>
            `;
        });

        showSection(detailsSection);
    }
});

// Load dashboard data when the page starts
loadPosts();
loadUsers();
loadTodos();