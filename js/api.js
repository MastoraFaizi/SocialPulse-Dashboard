// Base URL of our API
const BASE_URL = "https://jsonplaceholder.typicode.com";


// Fetch data from API
async function fetchData(endpoint) {
    try {
        const response = await fetch(`${BASE_URL}/${endpoint}`);

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}


// Get all posts
export async function getPosts() {
    return await fetchData("posts");
}


// Get all users
export async function getUsers() {
    return await fetchData("users");
}


// Get comments for a specific post
export async function getComments(postId) {
    return await fetchData(`comments?postId=${postId}`);
}


// Get all todos
export async function getTodos() {
    return await fetchData("todos");
}