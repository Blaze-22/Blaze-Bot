import cors from "cors";
import express from "express";
import helmet from "helmet";

import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { router } from "./routes/index.js";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Register all routes
app.use(router);

// 404 handler (must come after routes)
app.use(notFoundHandler);

// Global error handler (must be last)
app.use(errorHandler);