import { hash } from "argon2";
import { ForbiddenException, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import type { ExecutionContext } from "@nestjs/common";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthService } from "../src/auth/auth.service";
import { RolesGuard } from "../src/auth/roles.guard";
import { PrismaService } from "../src/prisma/prisma.service";

describe("AuthService", () => {
  const user = {
    id: 7n,
    username: "admin",
    display_name: "Test Admin",
    role: "admin",
    is_active: true,
    password_hash: "",
  };
  const prisma = {
    appUser: { findFirst: vi.fn() },
    appSession: {
      updateMany: vi.fn(),
      create: vi.fn(),
      findUnique: vi.fn(),
    },
  };
  let service: AuthService;

  beforeEach(async () => {
    user.password_hash = await hash("A-long-test-password");
    prisma.appUser.findFirst.mockResolvedValue(user);
    prisma.appSession.updateMany.mockResolvedValue({ count: 0 });
    prisma.appSession.create.mockResolvedValue({ id: 11n });
    prisma.appSession.findUnique.mockReset();
    service = new AuthService(prisma as unknown as PrismaService);
  });

  afterEach(() => vi.clearAllMocks());

  it("creates an opaque eight-hour session and resolves the current user", async () => {
    const start = Date.now();
    const session = await service.login("admin", "A-long-test-password", "127.0.0.1");
    expect(session.token).toHaveLength(43);
    expect(session.user).toEqual({
      id: "7",
      username: "admin",
      displayName: "Test Admin",
      role: "admin",
    });
    const createArg = prisma.appSession.create.mock.calls[0]?.[0];
    expect(createArg.data.token_hash).not.toBe(session.token);
    expect(createArg.data.expires_at.getTime()).toBeGreaterThanOrEqual(
      start + 8 * 60 * 60 * 1000,
    );
    expect(createArg.data.expires_at.getTime()).toBeLessThanOrEqual(
      Date.now() + 8 * 60 * 60 * 1000,
    );

    prisma.appSession.findUnique.mockResolvedValue({
      revoked_at: null,
      expires_at: new Date(Date.now() + 1000),
      user,
    });
    expect(await service.current(session.token)).toEqual(session.user);
  });

  it("rejects disabled accounts and invalid passwords with the same authentication error", async () => {
    prisma.appUser.findFirst.mockResolvedValueOnce({
      ...user,
      is_active: false,
    });
    await expect(
      service.login("admin", "A-long-test-password", "127.0.0.1"),
    ).rejects.toBeInstanceOf(UnauthorizedException);
    await expect(
      service.login("admin", "wrong-password", "127.0.0.1"),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});

describe("RolesGuard", () => {
  it("denies an authenticated profile outside the route allowlist", () => {
    const reflector = new Reflector();
    vi.spyOn(reflector, "getAllAndOverride").mockReturnValue(["admin"]);
    const handler = () => undefined;
    const context = {
      getHandler: () => handler,
      getClass: () => class Controller {},
      switchToHttp: () => ({
        getRequest: () => ({ currentUser: { role: "viewer" } }),
      }),
    } as unknown as ExecutionContext;
    expect(() => new RolesGuard(reflector).canActivate(context)).toThrow(
      ForbiddenException,
    );
  });
});
