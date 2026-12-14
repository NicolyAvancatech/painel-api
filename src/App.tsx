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
const LIMIT = 10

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
  const [postId, setPostId] = useState('1')
  const [searchedPost, setSearchedPost] = useState<Post | null>(null)
  const [searchingPost, setSearchingPost] = useState(false)
  const [searchError, setSearchError] = useState('')

  // GET: carrega as 10 primeiras publicações quando a página abre.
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

  // GET: consulta uma publicação pelo número informado, por exemplo /posts/1.
  async function handleSearchPost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearchError('')
    setSearchedPost(null)
    const id = Number(postId)

    if (!Number.isInteger(id) || id < 1 || id > 100) {
      setSearchError('Digite um número de publicação entre 1 e 100.')
      return
    }

    try {
      setSearchingPost(true)
      const response = await fetch(`${API_URL}/posts/${id}`)
      if (!response.ok) {
        throw new Error(`Não foi possível consultar a publicação (status ${response.status}).`)
      }
      const data: Post = await response.json()
      if (!data.id) throw new Error('Publicação não encontrada.')
      setSearchedPost(data)
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : 'Erro inesperado na consulta.')
    } finally {
      setSearchingPost(false)
    }
  }

  // POST: envia os dados preenchidos no formulário para a API.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSuccess('')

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
      setSuccess(`Publicação enviada com sucesso! A API respondeu com status ${response.status} e ID ${created.id}.`)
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
        <h1>Painel de <span>Publicações</span></h1>
        <p>Um espaço para consultar, criar e explorar publicações usando a API JSONPlaceholder.</p>
      </header>

      <section className="intro-strip" aria-label="Resumo do projeto">
        <div><strong>10</strong><span>publicações carregadas</span></div>
        <div><strong>GET</strong><span>consulta de dados</span></div>
        <div><strong>POST</strong><span>envio de publicação</span></div>
      </section>

      <section className="layout">
        <form className="panel composer" onSubmit={handleSubmit} noValidate>
          <div className="section-heading"><span className="section-icon">＋</span><div><h2>Nova publicação</h2><p>Compartilhe uma ideia com o mural.</p></div></div>

          <label htmlFor="author">Nome do autor</label>
          <input id="author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Seu nome" />

          <label htmlFor="title">Título</label>
          <input
            id="title"
            value={title}
            onChange={(e) => { setTitle(e.target.value); if (titleError) setTitleError('') }}
            placeholder="Mínimo de 3 caracteres"
            aria-invalid={titleError ? true : undefined}
            aria-describedby={titleError ? 'title-error' : undefined}
          />
          {titleError && <p id="title-error" className="msg msg-error" role="alert">{titleError}</p>}

          <label htmlFor="body">Texto da publicação</label>
          <textarea id="body" rows={4} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Escreva sua mensagem..." />

          <button className="primary-button" type="submit" disabled={sending}>
            {sending ? 'Enviando publicação...' : 'Publicar no mural'}
          </button>
          {sending && <p className="msg" role="status">Enviando seus dados para a API...</p>}
          {success && <p className="msg msg-ok" role="status">{success}</p>}
          {error && <p className="msg msg-error" role="alert">{error}</p>}
        </form>

        <div className="feed-column">
          <section className="panel search-panel">
            <div className="section-heading"><span className="section-icon">⌕</span><div><h2>Consultar publicação</h2><p>Busque um registro pelo seu ID.</p></div></div>
            <form className="search-form" onSubmit={handleSearchPost}>
              <label className="sr-only" htmlFor="post-id">Número da publicação</label>
              <input id="post-id" type="number" min="1" max="100" value={postId} onChange={(e) => setPostId(e.target.value)} placeholder="Ex.: 1" />
              <button type="submit" className="secondary-button" disabled={searchingPost}>{searchingPost ? 'Buscando...' : 'Consultar'}</button>
            </form>
            {searchingPost && <p className="msg" role="status">Consultando /posts/{postId}...</p>}
            {searchError && <p className="msg msg-error" role="alert">{searchError}</p>}
            {searchedPost && (
              <article className="single-result">
                <span className="result-label">RESULTADO · GET /posts/{searchedPost.id}</span>
                <h3>{searchedPost.title}</h3>
                <p>{searchedPost.body}</p>
                <small>Autor da API: usuário {searchedPost.userId} · ID {searchedPost.id}</small>
              </article>
            )}
          </section>

          <section className="feed">
            <div className="feed-title"><div><span className="eyebrow">DO JSONPLACEHOLDER</span><h2>Publicações recentes</h2></div><span className="count-pill">{posts.length} itens</span></div>
            {loading && <p className="msg loading-message" role="status">Carregando publicações da API...</p>}
            {!loading && error && <p className="msg msg-error" role="alert">Não foi possível carregar o mural. {error}</p>}
            {!loading && posts.length === 0 && !error && <p className="empty-state">Nenhuma publicação encontrada.</p>}
            <ul>
              {posts.map((post) => (
                <li key={`${post.id}-${post.title}`} className="post-card">
                  <div className="post-topline"><span>PUBLICAÇÃO</span><span>#{post.id}</span></div>
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                  <footer><span className="avatar">{(post.author ?? `U${post.userId}`).charAt(0).toUpperCase()}</span><span>Por <strong>{post.author ?? `Usuário ${post.userId}`}</strong></span></footer>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </section>

      <footer className="page-footer">Painel de Publicações · Desenvolvido com React, TypeScript e Vite</footer>
    </main>
  )
}

export default App
