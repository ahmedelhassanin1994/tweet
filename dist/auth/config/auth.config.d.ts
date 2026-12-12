export declare const authConfig: (() => {
    secret: string;
    expiresIn: string | number;
    refreshTokenExpiresIn: string | number;
    audience: string | undefined;
    issuer: string | undefined;
}) & import("@nestjs/config").ConfigFactoryKeyHost<{
    secret: string;
    expiresIn: string | number;
    refreshTokenExpiresIn: string | number;
    audience: string | undefined;
    issuer: string | undefined;
}>;
