import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { authConfig } from './config/auth.config';
import * as config from '@nestjs/config';
import { Reflector } from '@nestjs/core';
export declare class AuthGuard implements CanActivate {
    private readonly jwtService;
    private readonly authConfigration;
    private readonly reflector;
    constructor(jwtService: JwtService, authConfigration: config.ConfigType<typeof authConfig>, reflector: Reflector);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
