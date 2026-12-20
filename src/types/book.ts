export type Book = {
  id: string;
  title: string;
  author: string;
  genre: string;
};

export type CreateBook = Omit<Book, "id">;

export type UpdateBook = Partial<Omit<Book, "id">>;
