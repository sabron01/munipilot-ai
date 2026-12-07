import type { ErrorCode, OperationalStatus, UserRole } from "@pm/contracts";
export interface I18nDictionary {
    nav: {
        dashboard: string;
        projects: string;
        documents: string;
        map: string;
        residuals: string;
        meeting: string;
        reports: string;
        settings: string;
        users: string;
        audit: string;
        logout: string;
    };
    roles: Record<UserRole, string>;
    operationalStatus: Record<OperationalStatus, string>;
    errors: Record<ErrorCode, string>;
    auth: {
        loginTitle: string;
        username: string;
        password: string;
        signIn: string;
        signingIn: string;
        sessionExpired: string;
        loggedOut: string;
        invalidCredentials: string;
        accountDisabled: string;
        rateLimited: string;
        forbidden: string;
    };
}
//# sourceMappingURL=types.d.ts.map