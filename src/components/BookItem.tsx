import type { Book } from "../types/Book";
import type { CSSProperties } from "react";

interface Props {
  book: Book;
  onDelete: (id: string) => void;
  onToggleStatus: (book: Book) => void;
}

const BookItem = ({ book, onDelete, onToggleStatus }: Props) => {
  return (
    <div style={styles.container}>
      <div>
        <strong>{book.title}</strong>
        <p style={styles.author}>{book.author}</p>
        <span style={styles.status(book.status)}>{book.status}</span>
      </div>

      <div>
        <button
          style={{ ...styles.button, background: "#4caf50" }}
          onClick={() => onToggleStatus(book)}>
          ✓
        </button>

        <button
          style={{ ...styles.button, background: "#e53935" }}
          onClick={() => book._id && onDelete(book._id)}>
          ✕
        </button>
      </div>
    </div>
  );
};

export default BookItem;

const styles: {
  container: CSSProperties;
  author: CSSProperties;
  button: CSSProperties;
  status: (status: string) => CSSProperties;
} = {
  container: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    borderRadius: "12px",
    background: "var(--bg-card)",
    marginBottom: "10px",
  },
  author: {
    color: "var(--text-secondary)",
  },
  button: {
    border: "none",
    marginLeft: "5px",
    padding: "6px",
    borderRadius: "6px",
    color: "#fff",
    cursor: "pointer",
  },
  status: (status: string) => ({
    fontSize: "12px",
    fontWeight: "bold",
    color: status === "Lido" ? "green" : "orange",
  }),
};
