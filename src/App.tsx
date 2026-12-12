import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import "./App.css";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL + "?_limit=5");

        if (!response.ok) {
          throw new Error("A API não conseguiu carregar as publicações.");
        }

        const data: Post[] = await response.json();
        setPosts(data);
      } catch (err) {
        setError("Não foi possível carregar os dados. Verifique a conexão e tente novamente.");
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (title.trim() === "" || body.trim() === "") {
      setError("Preencha o título e o texto antes de enviar.");
      return;
    }

    try {
      setSending(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          body: body,
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error("A API não aceitou o envio.");
      }

      const createdPost: Post = await response.json();
      setPosts((currentPosts) => [
        { ...createdPost, id: Date.now() },
        ...currentPosts,
      ]);
      setTitle("");
      setBody("");
      setMessage("A API respondeu ao POST. Como esta é uma API de demonstração, o dado não fica salvo permanentemente.");
    } catch (err) {
      setError("Não foi possível enviar a publicação. Tente novamente.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="container">
      <header>
        <p className="eyebrow">REACT + API</p>
        <h1>Painel de publicações</h1>
        <p>Consulte publicações e envie uma nova para uma API de demonstração.</p>
      </header>

      <form className="post-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Título</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ex.: Minha primeira publicação"
        />

        <label htmlFor="body">Texto</label>
        <textarea
          id="body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Escreva uma mensagem"
          rows={4}
        />

        <button type="submit" disabled={sending}>
          {sending ? "Enviando..." : "Enviar para a API"}
        </button>
      </form>

      {message && <p className="message">{message}</p>}
      {error && <p className="error">{error}</p>}

      <section>
        <h2>Publicações consultadas</h2>
        {loading && <p>Carregando dados da API...</p>}
        {!loading && !error && posts.length === 0 && (
          <p>Nenhuma publicação encontrada.</p>
        )}

        <div className="post-list">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <p className="post-id">Publicação #{post.id}</p>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
