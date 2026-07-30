import { prisma } from "../../lib/prisma.js";
import { logger } from "../../config/logger.js";

export class HealthService {
  static async getHealth() {
    try {
      await prisma.$queryRaw`SELECT 1`;

      return {
        status: "ok",
        database: "connected",
      };
    } catch (error) {
      logger.error(error, "Database health check failed");

      return {
        status: "degraded",
        database: "disconnected",
      };
    }
  }
}