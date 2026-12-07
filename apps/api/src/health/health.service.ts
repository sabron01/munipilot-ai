import { Inject, Injectable, Logger } from "@nestjs/common";
import type { HealthResponseDto } from "@pm/contracts";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async check(): Promise<HealthResponseDto> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return {
        status: "ok",
        database: "up",
        timestamp: new Date().toISOString(),
      };
    } catch {
      this.logger.warn("Database health check failed");
      return {
        status: "error",
        database: "down",
        timestamp: new Date().toISOString(),
      };
    }
  }
}
