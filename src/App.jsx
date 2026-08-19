import { useEffect, useState } from 'react'
import { getPosts } from "./api/postsApi"
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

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

  return (
    <main>
      <h1>Posts Manager</h1>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      <p>{posts.length} posts loaded</p>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
