import express from "express";
import bookRoutes from "./routes/book.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(express.json());

app.use("/api/v1/books", bookRoutes);

app.use(errorHandler);

export default app;