import { randomBytes, createHash } from "node:crypto";
import {
  Injectable,
  UnauthorizedException,
  HttpException,
} from "@nestjs/common";
import { Logger } from "@nestjs/common";
import { verify } from "argon2";
import { type PrismaService } from "../prisma/prisma.service";

type LoginAttempt = { count: number; blockedUntil: number };
@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly attempts = new Map<string, LoginAttempt>();
  constructor(private readonly prisma: PrismaService) {}
  async login(username: string, password: string, address: string) {
    const keys = [
      `username:${username.trim().toLowerCase()}`,
      `address:${address}`,
    ];
    const attempts = keys.map((key) => this.attempts.get(key));
    if (
      attempts.some((attempt) => attempt && attempt.blockedUntil > Date.now())
    )
      throw new HttpException("Too many authentication attempts.", 429);
    const user = await this.prisma.appUser.findFirst({
      where: { username: { equals: username.trim(), mode: "insensitive" } },
    });
    let valid = false;
    if (user) {
      try {
        valid = await verify(user.password_hash, password);
      } catch {
        valid = false;
      }
    }
    if (!user || !user.is_active || !valid) {
      keys.forEach((key, index) => {
        const count = (attempts[index]?.count ?? 0) + 1;
        this.attempts.set(key, {
          count,
          blockedUntil:
            count >= 5
              ? Date.now() + Math.min(15 * 60_000, 30_000 * 2 ** (count - 5))
              : 0,
        });
      });
      this.logger.warn(
        `Authentication rejected for ${username.trim().slice(0, 60)} from ${address}`,
      );
      throw new UnauthorizedException("Identifiant ou mot de passe incorrect.");
    }
    keys.forEach((key) => this.attempts.delete(key));
    const token = randomBytes(32).toString("base64url");
    const tokenHash = createHash("sha256").update(token).digest("hex");
    await this.prisma.appSession.updateMany({
      where: { user_id: user.id, revoked_at: null },
      data: { revoked_at: new Date() },
    });
    await this.prisma.appSession.create({
      data: {
        user_id: user.id,
        token_hash: tokenHash,
        expires_at: new Date(Date.now() + 8 * 60 * 60 * 1000),
        ip_address: address.slice(0, 64),
      },
    });
    this.logger.log(
      `Authentication succeeded for ${user.username} from ${address}`,
    );
    return {
      token,
      user: {
        id: user.id.toString(),
        username: user.username,
        displayName: user.display_name,
        role: user.role,
      },
    };
  }
  async current(token: string) {
    const tokenHash = createHash("sha256").update(token).digest("hex");
    const session = await this.prisma.appSession.findUnique({
      where: { token_hash: tokenHash },
      include: { user: true },
    });
    if (
      !session ||
      session.revoked_at ||
      session.expires_at <= new Date() ||
      !session.user.is_active
    )
      throw new UnauthorizedException();
    return {
      id: session.user.id.toString(),
      username: session.user.username,
      displayName: session.user.display_name,
      role: session.user.role,
    };
  }
  async logout(token: string | undefined) {
    if (!token) return;
    const tokenHash = createHash("sha256").update(token).digest("hex");
    await this.prisma.appSession.updateMany({
      where: { token_hash: tokenHash, revoked_at: null },
      data: { revoked_at: new Date() },
    });
  }
}
