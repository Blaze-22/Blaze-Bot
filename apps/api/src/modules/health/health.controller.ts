import type { Request, Response } from "express";
import { HealthService } from "./health.service.js";

export class HealthController {
  static async getHealth(_req: Request, res: Response) {
    const health = await HealthService.getHealth();

    res.json({
      success: true,
      data: {
        service: "Blaze API",
        version: "0.1.0",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        ...health,
      },
    });
  }
}