import type { ErrorCode } from "./errors";
import type { UserRole } from "./enums";
/** Constantes de pagination (§12.1 API-C1). */
export declare const DEFAULT_PAGE_SIZE = 50;
export declare const MAX_PAGE_SIZE = 200;
/** Enveloppe paginée DTO-Page<T> (§11.1). */
export interface PageDto<T> {
    items: T[];
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}
/** Détail d'erreur DTO-ErrorDetail (§11.1). */
export interface ErrorDetailDto {
    field?: string;
    code: ErrorCode | string;
    message: string;
}
/** Enveloppe d'erreur normalisée DTO-ErrorResponse (§11.1). */
export interface ErrorResponseDto {
    error: {
        code: ErrorCode;
        message: string;
        details?: ErrorDetailDto[];
        correlationId: string;
    };
}
/** Requête d'ouverture de session (§10.2 API-ACC-01). */
export interface LoginRequestDto {
    username: string;
    password: string;
}
/** Profil de l'utilisateur courant (§10.2 API-ACC-03). */
export interface CurrentUserDto {
    id: string;
    username: string;
    displayName: string;
    role: UserRole;
}
/** Réponse d'ouverture de session (§10.2 API-ACC-01, SEC-S5 : aucun jeton exposé). */
export interface LoginResponseDto {
    user: CurrentUserDto;
}
/** Réponse de la sonde de santé (§10.12 API-SYS-01). */
export interface HealthResponseDto {
    status: "ok" | "error";
    database: "up" | "down";
    timestamp: string;
}
//# sourceMappingURL=dtos.d.ts.map