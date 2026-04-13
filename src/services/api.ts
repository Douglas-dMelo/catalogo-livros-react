import type { Book } from "../types/Book";

// 🔗 Endpoint da API (CRUDCRUD)
const BASE_URL =
  "https://crudcrud.com/api/3531cf678a60498c90274310f4fd3b7b/books";

// 🧠 Trata resposta da API e evita erro de JSON inválido
const handleResponse = async <T>(response: Response): Promise<T> => {
  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch {
    console.error("Resposta inválida da API:", text);
    throw new Error("API não retornou JSON válido");
  }
};

// 📥 Buscar livros
export const getBooks = async (): Promise<Book[]> => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Erro ao buscar livros");
  }

  return handleResponse<Book[]>(response);
};

// ➕ Criar livro
export const createBook = async (book: Omit<Book, "_id">): Promise<Book> => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(book),
  });

  if (!response.ok) {
    throw new Error("Erro ao criar livro");
  }

  return handleResponse<Book>(response);
};

// ❌ Deletar livro
export const deleteBook = async (id: string): Promise<void> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erro ao deletar livro");
  }
};

// 🔄 Atualizar livro (IMPORTANTE: sem _id no body)
export const updateBook = async (id: string, book: Book): Promise<void> => {
  const { _id, ...bookWithoutId } = book;

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookWithoutId),
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar livro");
  }
};
