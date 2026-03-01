import { Request, Response, NextFunction } from "express";
import { BookService } from "../services/book.service";
import { CreateBookDTO, UpdateBookDTO } from "../models/book.model";

const service = new BookService();

export class BookController {

    getAll(
        req: Request,
        res: Response,
        next: NextFunction
    ) {
        try {
            const books = service.getAll();
            res.status(200).json(books);
        } catch (error) {
            next(error);
        }
    }

    getById(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const book = service.getById(req.params.id);
            res.status(200).json(book);
        } catch (error) {
            next(error);
        }
    }

    create(
        req: Request<{}, {}, CreateBookDTO>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const book = service.create(req.body);
            res.status(201).json(book);
        } catch (error) {
            next(error);
        }
    }

    update(
        req: Request<{ id: string }, {}, UpdateBookDTO>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const book = service.update(req.params.id, req.body);
            res.status(200).json(book);
        } catch (error) {
            next(error);
        }
    }

    delete(
        req: Request<{ id: string }>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const deletedBook = service.delete(req.params.id);
            res.status(200).json(deletedBook);
        } catch (error) {
            next(error);
        }
    }
}