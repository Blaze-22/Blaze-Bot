import { app } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";

const server = app.listen(env.PORT, () => {
  logger.info(
    `🚀 Blaze API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`,
  );
});

const shutdown = (signal: string) => {
  logger.info(`${signal} received. Shutting down...`);

  server.close(() => {
    logger.info("HTTP server closed.");
    process.exit(0);
  });
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));