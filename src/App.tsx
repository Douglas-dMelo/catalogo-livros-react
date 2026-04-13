import { useEffect, useState } from "react";
import type { Book } from "./types/Book";

import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

import { getBooks, createBook, deleteBook, updateBook } from "./services/api";

const App = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  // 🌙 tema
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  // 📥 carregar livros
  const fetchBooks = async () => {
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // ➕ adicionar
  const handleAddBook = async (book: Omit<Book, "_id">) => {
    try {
      await createBook(book);
      await fetchBooks();
    } catch (error) {
      console.error(error);
    }
  };

  // ❌ remover
  const handleDeleteBook = async (id: string) => {
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((b) => b._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  // 🔄 atualizar status (CORRIGIDO)
  const handleToggleStatus = async (book: Book) => {
    if (!book._id) return;

    const id = book._id; // ✅ resolve erro do TypeScript

    const updated: Book = {
      ...book,
      status: book.status === "Lido" ? "Não lido" : "Lido",
    };

    try {
      await updateBook(id, updated);
      await fetchBooks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.app}>
        <div style={styles.header}>
          <h1>📚 Catálogo de Livros</h1>

          <button
            style={styles.themeButton}
            onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <BookForm onAdd={handleAddBook} />

        <BookList
          books={books}
          onDelete={handleDeleteBook}
          onToggleStatus={handleToggleStatus}
        />
      </div>
    </div>
  );
};

export default App;

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  app: {
    width: "100%",
    maxWidth: "700px",
    background: "var(--bg-card)",
    color: "var(--text-primary)",
    borderRadius: "16px",
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  themeButton: {
    border: "none",
    background: "#667eea",
    color: "#fff",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
