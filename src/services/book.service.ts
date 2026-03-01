import { books } from "../data/book.store";
import { Book, CreateBookDTO, UpdateBookDTO } from "../models/book.model";
import { HttpError } from "../utils/http-error";
import { randomUUID } from "crypto";

export class BookService {

    getAll(): Book[] {
        return books;
    }

    getById(id: string): Book {
        const book = books.find(b => b.id === id);
        if (!book) {
            throw new HttpError(404, "Book not found");
        }
        return book;
    }

    create(data: CreateBookDTO): Book {
        const newBook: Book = {
            id: randomUUID(),
            ...data,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        books.push(newBook);
        return newBook;
    }

    update(id: string, data: UpdateBookDTO): Book {
        const book = this.getById(id);

        Object.assign(book, data, { updatedAt: new Date() });

        return book;
    }

    delete(id: string): Book {
        const index = books.findIndex(b => b.id === id);
        if (index === -1) {
            throw new HttpError(404, "Book not found");
        }

        const deletedBook = books[index];
        books.splice(index, 1);

        return deletedBook;
    }
}