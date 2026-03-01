export interface Book {
    id: string;
    title: string;
    author: string;
    publishedYear: number;
    createdAt: Date;
    updatedAt: Date;
}

export type CreateBookDTO = Omit<Book, "id" | "createdAt" | "updatedAt">;

export type UpdateBookDTO = Partial<CreateBookDTO>;