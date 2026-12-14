import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Post = {
  id: number
  userId: number
  title: string
  body: string
  author?: string
}

const API_URL = 'https://jsonplaceholder.typicode.com'
const LIMIT = 5

function App() {
  const [posts, setPosts] = useState<Post[]>([])
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [author, setAuthor] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [titleError, setTitleError] = useState('')

  // GET: consulta inicial, roda uma vez quando o componente aparece
  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true)
        setError('')
        const response = await fetch(`${API_URL}/posts?_limit=${LIMIT}`)
        if (!response.ok) {
          throw new Error(`Não foi possível carregar as publicações (status ${response.status}).`)
        }
        const data: Post[] = await response.json()
        setPosts(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro inesperado ao carregar.')
      } finally {
        setLoading(false)
      }
    }
    loadPosts()
  }, [])

  // POST: envio do formulário
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')

    // Validação: título com pelo menos 3 caracteres
    if (title.trim().length < 3) {
      setTitleError('O título precisa ter pelo menos 3 caracteres.')
      return
    }
    setTitleError('')

    try {
      setSending(true)
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
          userId: 1,
          author: author.trim() || 'Anônimo',
        }),
      })
      if (!response.ok) {
        throw new Error(`Não foi possível publicar (status ${response.status}).`)
      }
      const created: Post = await response.json()
      setPosts((current) => [created, ...current])
      setSuccess(
        `Publicação criada com sucesso! A API respondeu com status ${response.status} e id ${created.id}. (Dado de demonstração: some ao atualizar a página.)`,
      )
      setTitle('')
      setBody('')
      setAuthor('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro inesperado ao publicar.')
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="page">
      <header className="masthead">
        <h1>Mural do Código</h1>
        <p>
          Um painel de publicações feito com React, TypeScript e Vite. Leia o que a API
          devolve e publique a sua própria nota.
        </p>
      </header>

      <section className="layout">
        <form className="composer" onSubmit={handleSubmit} noValidate>
          <h2>Nova publicação</h2>

          <label htmlFor="author">Nome do autor</label>
          <input
            id="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Como você quer assinar?"
          />

          <label htmlFor="title">Título</label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Mínimo de 3 caracteres"
            aria-invalid={titleError ? true : undefined}
            aria-describedby={titleError ? 'title-error' : undefined}
          />
          {titleError && (
            <p id="title-error" className="msg msg-error" role="alert">
              {titleError}
            </p>
          )}

          <label htmlFor="body">Texto</label>
          <textarea
            id="body"
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Escreva sua publicação"
          />

          <button type="submit" disabled={sending}>
            {sending ? 'Publicando…' : 'Publicar no mural'}
          </button>

          {success && (
            <p className="msg msg-ok" role="status">
              {success}
            </p>
          )}
          {error && (
            <p className="msg msg-error" role="alert">
              {error}
            </p>
          )}
        </form>

        <div className="feed">
          <h2>Publicações recentes</h2>
          {loading && <p className="msg">Carregando publicações…</p>}
          {!loading && posts.length === 0 && !error && (
            <p className="msg">Nenhuma publicação ainda. Escreva a primeira.</p>
          )}
          <ul>
            {posts.map((post) => (
              <li key={post.id} className="card">
                <h3>{post.title}</h3>
                <p>{post.body}</p>
                <footer>
                  Por {post.author ?? `Autor ${post.userId}`} · publicação {post.id}
                </footer>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default App
