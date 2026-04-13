// 📘 Define a estrutura de um livro na aplicação
export interface Book {
  _id?: string;
  title: string;
  author: string;
  status: "Lido" | "Não lido";
}
