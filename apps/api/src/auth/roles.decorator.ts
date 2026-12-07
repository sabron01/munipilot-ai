import { SetMetadata } from "@nestjs/common";
import type { UserRole } from "@pm/contracts";

export const REQUIRED_ROLES = "required_roles";
export const RequireRoles = (...roles: UserRole[]) =>
  SetMetadata(REQUIRED_ROLES, roles);
