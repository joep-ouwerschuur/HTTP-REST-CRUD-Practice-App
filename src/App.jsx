import { useEffect, useState } from 'react'
import { deletePost,updatePost, getPosts, createPost } from "./api/postsApi"
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")

  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true)
        setError(null)

        const postsFromApi = await getPosts()

        setPosts(postsFromApi.slice(0, 10))
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadPosts()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()

    const post = {
      title: title,
      body: body,
      userId: 1,
    }

    try {

      setError(null)

      const newPost = await createPost(post)

      setPosts((currentPosts) => [newPost, ...currentPosts])
      setTitle("")
      setBody("")
    } catch (error) {
      setError(error.message)
    }
  }

  async function handleUpdate(id) {
    try {
      setError(null)

      const newTitle = prompt("Enter new title")

      if (!newTitle) {
        return
      }

      const updatedPost = await updatePost(id, {
        title: newTitle,
      })

      setPosts((currentPosts) => 
        currentPosts.map((post) => 
          post.id == id ? updatedPost : post
        )
      )
    } catch (error) {
      setError(error.message)
    }
  }

  async function handleDelete(id) {
    try {
      setError(null)

      await deletePost(id)

      setPosts((currentPosts) =>
        currentPosts.filter((post) => post.id !== id)
      )
    } catch (error) {
      setError(error.message)
    }
  }




  return (
    <main>
      <h1>Posts Manager</h1>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <p>{posts.length} posts loaded</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Title"
        />

        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder='Body'
        />

        <button type="submit">Add post</button>
      </form>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <button onClick={() => handleUpdate(post.id)}>
              Edit title
            </button>
            <button onClick={() => handleDelete(post.id)}>
              DELETE
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
