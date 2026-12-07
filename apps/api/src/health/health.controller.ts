import { Controller, Get, HttpStatus, Inject, Res } from "@nestjs/common";
import type { HealthResponseDto } from "@pm/contracts";
import type { Response } from "express";
import { HealthService } from "./health.service";

@Controller("health")
export class HealthController {
  constructor(
    @Inject(HealthService) private readonly healthService: HealthService,
  ) {}

  @Get()
  async check(
    @Res({ passthrough: true }) response: Response,
  ): Promise<HealthResponseDto> {
    const health = await this.healthService.check();
    if (health.database === "down") {
      response.status(HttpStatus.SERVICE_UNAVAILABLE);
    }
    return health;
  }
}
