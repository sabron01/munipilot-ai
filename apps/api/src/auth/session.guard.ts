import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import type { Request } from "express";
import { type AuthService } from "./auth.service";

@Injectable()
export class SessionGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}
  async canActivate(context: ExecutionContext) {
    const request = context
      .switchToHttp()
      .getRequest<Request & { currentUser?: unknown }>();
    const token = request.cookies?.pm_session as string | undefined;
    if (!token) throw new UnauthorizedException();
    try {
      request.currentUser = await this.auth.current(token);
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}
