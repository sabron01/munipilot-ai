import type { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HealthModule } from "../src/health/health.module";
import { PrismaService } from "../src/prisma/prisma.service";

describe("GET /api/v1/health", () => {
  let app: INestApplication;
  let queryRaw: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    queryRaw = vi.fn();
    const moduleRef = await Test.createTestingModule({
      imports: [HealthModule],
    })
      .overrideProvider(PrismaService)
      .useValue({ $queryRaw: queryRaw })
      .compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix("api/v1");
    await app.init();
  });

  afterEach(async () => {
    if (app) {
      await app.close();
    }
  });

  it("reports the API and database as healthy when the query succeeds", async () => {
    queryRaw.mockResolvedValue([{ "?column?": 1 }]);

    const response = await request(app.getHttpServer())
      .get("/api/v1/health")
      .expect(200);

    expect(response.body).toMatchObject({
      status: "ok",
      database: "up",
    });
    expect(Number.isNaN(Date.parse(response.body.timestamp))).toBe(false);
  });

  it("returns 503 and reports the database as down when the query fails", async () => {
    queryRaw.mockRejectedValue(new Error("database unavailable"));

    const response = await request(app.getHttpServer())
      .get("/api/v1/health")
      .expect(503);

    expect(response.body).toMatchObject({
      status: "error",
      database: "down",
    });
    expect(Number.isNaN(Date.parse(response.body.timestamp))).toBe(false);
  });
});
