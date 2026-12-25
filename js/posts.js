// Import getPosts function from api.js
import { getPosts, getUsers } from "./api.js";

// Store all posts
let allPosts = [];

// Store current filter values
let currentSearch = "";
let currentAuthor = "all";


// Load posts from API
export async function loadPosts() {
    const postsGrid = document.getElementById("posts-grid");
    const loader = document.getElementById("posts-loader");
    const errorMessage = document.getElementById("posts-error");

    try {
        loader.hidden = false;
        errorMessage.textContent = "";

        const posts = await getPosts();
const users = await getUsers();
populateAuthorFilter(users);
        allPosts = posts.map(post => {
    const author = users.find(user => user.id === post.userId);

    return {
        ...post,
        authorName: author ? author.name : "Unknown Author"
    };
});

// Populate Author Filter
function populateAuthorFilter(users) {
    const authorFilter = document.getElementById("author-filter");

    users.forEach(user => {
        const option = document.createElement("option");

        option.value = user.id;
        option.textContent = user.name;

        authorFilter.appendChild(option);
    });
}

displayPosts(allPosts);

    } catch (error) {
        errorMessage.textContent = "Failed to load posts. Please try again.";
    } finally {
        loader.hidden = true;
    }
}


// Display posts on the page
function displayPosts(posts) {
    const postsGrid = document.getElementById("posts-grid");

    postsGrid.innerHTML = "";

    posts.forEach(post => {
        const postCard = document.createElement("div");

        postCard.className = "post-card";

       postCard.innerHTML = `
    <h3>${post.title}</h3>
    <p>${post.body}</p>
    <small>By: ${post.authorName}</small>

    <button class="view-post-button" data-id="${post.id}">
        View Details
    </button>
`;

        postsGrid.appendChild(postCard);
    });
}

// Apply Search and Author Filters
function applyFilters() {
    const filteredPosts = allPosts.filter(post => {

        const matchesSearch =
            post.title.toLowerCase().includes(currentSearch) ||
            post.body.toLowerCase().includes(currentSearch);

        const matchesAuthor =
            currentAuthor === "all" ||
            post.userId === Number(currentAuthor);

        return matchesSearch && matchesAuthor;
    });

    displayPosts(filteredPosts);
}


// Search posts
export function searchPosts(searchText) {
    currentSearch = searchText.toLowerCase();
    applyFilters();
}


// Filter posts by author
export function filterPostsByAuthor(authorId) {
    currentAuthor = authorId;
    applyFilters();
}

// Get a single post by its ID
export function getPostById(postId) {
    return allPosts.find(post => post.id === Number(postId));
}
