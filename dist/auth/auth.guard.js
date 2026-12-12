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
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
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
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthGuard = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const auth_config_1 = require("./config/auth.config");
const config = __importStar(require("@nestjs/config"));
const core_1 = require("@nestjs/core");
let AuthGuard = class AuthGuard {
    jwtService;
    authConfigration;
    reflector;
    constructor(jwtService, authConfigration, reflector) {
        this.jwtService = jwtService;
        this.authConfigration = authConfigration;
        this.reflector = reflector;
    }
    async canActivate(context) {
        const allowAnonymous = this.reflector.get('allowAnonymous', context.getHandler());
        if (allowAnonymous) {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;
        if (!authHeader || typeof authHeader !== 'string') {
            throw new common_1.UnauthorizedException('Token missing');
        }
        const [scheme, token] = authHeader.trim().split(/\s+/);
        const normalizedToken = scheme?.toLowerCase() === 'bearer' ? token : authHeader.trim();
        if (!normalizedToken) {
            throw new common_1.UnauthorizedException('Token missing');
        }
        try {
            request.user = await this.jwtService.verifyAsync(normalizedToken, {
                secret: this.authConfigration.secret,
                audience: this.authConfigration.audience,
                issuer: this.authConfigration.issuer,
            });
            return true;
        }
        catch (error) {
            console.warn('JWT verification failed:', error instanceof Error ? error.message : error);
            throw new common_1.UnauthorizedException('Invalid or expired token');
        }
    }
};
exports.AuthGuard = AuthGuard;
exports.AuthGuard = AuthGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(auth_config_1.authConfig.KEY)),
    __metadata("design:paramtypes", [jwt_1.JwtService, void 0, core_1.Reflector])
], AuthGuard);
//# sourceMappingURL=auth.guard.js.map