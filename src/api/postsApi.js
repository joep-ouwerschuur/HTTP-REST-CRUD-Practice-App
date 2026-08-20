const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const posts = await response.json();

  return posts;
}

export async function createPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  })

  if (!response.ok) {
    throw new Error("Failed to create post")
  }

  const newPost = await response.json()

  return newPost;
}

export async function updatePost(id, changes) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(changes)
  })

  if (!response.ok) {
    throw new Error("Failed to update post")
  }

  const updatedPost = await response.json()

  return updatedPost;
}

export async function deletePost(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete post")
  }
}