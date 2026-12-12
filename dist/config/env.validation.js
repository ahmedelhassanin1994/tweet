"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.envValidationSchema = void 0;
const Joi = __importStar(require("joi"));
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
exports.envValidationSchema = envSchema.custom((value, helpers) => {
    const secretKey = value.SECRET_KEY || value.JWT_SECRET || 'default_shard_secret';
    return {
        ...value,
        SECRET_KEY: secretKey,
    };
});
//# sourceMappingURL=env.validation.js.map