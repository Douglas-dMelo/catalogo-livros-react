import { useState } from "react";
import type { FormEvent } from "react";
import type { Book } from "../types/Book";

interface Props {
  onAdd: (book: Omit<Book, "_id">) => void;
}

const BookForm = ({ onAdd }: Props) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title || !author) return;

    onAdd({ title, author, status });

    setTitle("");
    setAuthor("");
    setStatus("Não lido");
  };

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <input
        style={styles.input}
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Autor"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <select
        style={styles.input}
        value={status}
        onChange={(e) => setStatus(e.target.value as "Lido" | "Não lido")}>
        <option>Lido</option>
        <option>Não lido</option>
      </select>

      <button style={styles.button}>+</button>
    </form>
  );
};

export default BookForm;

const styles = {
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    background: "var(--input-bg)",
    color: "var(--text-primary)",
  },
  button: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    background: "#667eea",
    color: "#fff",
    cursor: "pointer",
  },
};
