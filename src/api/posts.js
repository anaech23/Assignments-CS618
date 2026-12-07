const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL ||
  'https://blog-backend-134263622082.us-east5.run.app/api/v1'

export const getPosts = async (queryParams) => {
  const url = `${BACKEND_URL}/posts?` + new URLSearchParams(queryParams)
  console.log('Fetching posts from:', url)
  const res = await fetch(url)

  if (!res.ok) {
    console.error('getPosts status:', res.status, await res.text())
    throw new Error('Failed to fetch posts')
  }

  return await res.json()
}

export const getPostById = async (postId) => {
  const res = await fetch(`${BACKEND_URL}/posts/${postId}`)
  if (!res.ok) {
    return null
  }
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

export const createPost = async (token, post) => {
  const res = await fetch(`${BACKEND_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(post),
  })

  if (!res.ok) throw new Error('Failed to create post')

  return await res.json()
}
