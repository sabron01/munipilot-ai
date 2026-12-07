import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import cookieParser from "cookie-parser";
import { correlationMiddleware } from "./common/correlation.middleware";
import { ErrorFilter } from "./common/error.filter";

async function bootstrap(): Promise<void> {
  const required = ["DATABASE_URL", "SESSION_SECRET"];
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length)
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
  if ((process.env.SESSION_SECRET?.length ?? 0) < 32)
    throw new Error("SESSION_SECRET must contain at least 32 characters.");
  if (
    /^(replace|change|example|password)/i.test(process.env.SESSION_SECRET ?? "")
  )
    throw new Error(
      "SESSION_SECRET must be replaced with a unique random value.",
    );
  const databaseUrl = new URL(process.env.DATABASE_URL ?? "");
  if (
    decodeURIComponent(databaseUrl.password).length < 24 ||
    /^(replace|change|example|password)/i.test(
      decodeURIComponent(databaseUrl.password),
    )
  ) {
    throw new Error(
      "The database password must be a unique value of at least 24 characters.",
    );
  }
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api/v1");
  app.use(cookieParser());
  app.use(correlationMiddleware);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new ErrorFilter());
  await app.listen(process.env.API_PORT ?? 3001);
}

void bootstrap();
