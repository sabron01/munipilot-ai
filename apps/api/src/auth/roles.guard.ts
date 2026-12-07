import {
  type CanActivate,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { type Reflector } from "@nestjs/core";
import type { Request } from "express";
import type { UserRole } from "@pm/contracts";
import { REQUIRED_ROLES } from "./roles.decorator";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(context: ExecutionContext) {
    const allowed = this.reflector.getAllAndOverride<UserRole[]>(
      REQUIRED_ROLES,
      [context.getHandler(), context.getClass()],
    );
    if (!allowed?.length) throw new ForbiddenException();
    const request = context
      .switchToHttp()
      .getRequest<Request & { currentUser?: { role: UserRole } }>();
    if (!request.currentUser || !allowed.includes(request.currentUser.role))
      throw new ForbiddenException();
    return true;
  }
}
