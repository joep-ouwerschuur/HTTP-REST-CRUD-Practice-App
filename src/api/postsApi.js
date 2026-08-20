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
