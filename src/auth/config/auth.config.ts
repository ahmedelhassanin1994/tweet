import { registerAs } from '@nestjs/config';

const normalizeExpiresIn = (value?: string) => {
  if (!value) {
    return '1h';
  }

  const trimmed = value.trim();
  if (/^\d+$/.test(trimmed)) {
    return Number(trimmed);
  }

  return trimmed;
};

export const authConfig = registerAs('auth', () => ({
  secret: process.env.JWT_TOKEN_SECRET || process.env.SECRET_KEY || process.env.JWT_SECRET || 'default_shard_secret',
  expiresIn: normalizeExpiresIn(process.env.JWT_TOKEN_EXPIRES_IN || process.env.JWT_EXPIRES_IN || process.env.JWT_TOKEN_EXPIRATION || '1h'),
  refreshTokenExpiresIn: normalizeExpiresIn(process.env.REFRESH_TOKEN_JWT_TOKEN_EXPIRATION || '24h'),
  audience: process.env.JWT_TOKEN_AUDIENCE,
  issuer: process.env.JWT_TOKEN_ISSUER,
}));