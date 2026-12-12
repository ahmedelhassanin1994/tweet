"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authConfig = void 0;
const config_1 = require("@nestjs/config");
const normalizeExpiresIn = (value) => {
    if (!value) {
        return '1h';
    }
    const trimmed = value.trim();
    if (/^\d+$/.test(trimmed)) {
        return Number(trimmed);
    }
    return trimmed;
};
exports.authConfig = (0, config_1.registerAs)('auth', () => ({
    secret: process.env.JWT_TOKEN_SECRET || process.env.SECRET_KEY || process.env.JWT_SECRET || 'default_shard_secret',
    expiresIn: normalizeExpiresIn(process.env.JWT_TOKEN_EXPIRES_IN || process.env.JWT_EXPIRES_IN || process.env.JWT_TOKEN_EXPIRATION || '1h'),
    refreshTokenExpiresIn: normalizeExpiresIn(process.env.REFRESH_TOKEN_JWT_TOKEN_EXPIRATION || '24h'),
    audience: process.env.JWT_TOKEN_AUDIENCE,
    issuer: process.env.JWT_TOKEN_ISSUER,
}));
//# sourceMappingURL=auth.config.js.map