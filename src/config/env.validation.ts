import * as Joi from 'joi';

const envSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  DB_HOST: Joi.string().default('localhost'),
  DB_PORT: Joi.number().default(5432),
  DB_USERNAME: Joi.string().allow('').default('postgres'),
  DB_PASSWORD: Joi.string().allow('').default(''),
  DB_NAME: Joi.string().allow('').default('nestjs'),
  AUTO_LOAD: Joi.string().valid('true', 'false').default('false'),
  DB_SYNC: Joi.string().valid('true', 'false').default('false'),
  JWT_TOKEN_SECRET: Joi.string().allow('').required(),
  JWT_SECRET: Joi.string().allow('').required(),
  SECRET_KEY: Joi.string().allow('').required(),
  JWT_TOKEN_EXPIRATION: Joi.number().required().default(3600),
  REFRESH_TOKEN_JWT_TOKEN_EXPIRATION: Joi.number().required().default(86400),
  JWT_TOKEN_AUDIENCE: Joi.string().allow('').required().default(''),
  JWT_TOKEN_ISSUER: Joi.string().allow('').required().default(''),
});

export const envValidationSchema = envSchema.custom((value, helpers) => {
  const secretKey = value.SECRET_KEY || value.JWT_SECRET || 'default_shard_secret';
  return {
    ...value,
    SECRET_KEY: secretKey,
  };
});