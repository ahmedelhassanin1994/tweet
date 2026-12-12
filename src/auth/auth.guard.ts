import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  Inject,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { authConfig } from './config/auth.config';
import * as config from '@nestjs/config';
import { Reflector } from '@nestjs/core';


@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService,
    @Inject(authConfig.KEY)
     private readonly authConfigration: config.ConfigType<typeof authConfig>,
     private readonly reflector: Reflector
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // read the allowAnonymous metadata
    const allowAnonymous = this.reflector.get<boolean>('allowAnonymous', context.getHandler());
    if (allowAnonymous) {
      return true; // Allow access without authentication
    }

    const request = context.switchToHttp().getRequest<any>();
    const authHeader = request.headers.authorization;

    if (!authHeader || typeof authHeader !== 'string') {
      throw new UnauthorizedException('Token missing');
    }

    const [scheme, token] = authHeader.trim().split(/\s+/);
    const normalizedToken = scheme?.toLowerCase() === 'bearer' ? token : authHeader.trim();

    if (!normalizedToken) {
      throw new UnauthorizedException('Token missing');
    }

    try {
      request.user = await this.jwtService.verifyAsync(normalizedToken, {
        secret: this.authConfigration.secret,
        audience: this.authConfigration.audience,
        issuer: this.authConfigration.issuer,
      });
      return true;
    } catch (error) {
      console.warn('JWT verification failed:', error instanceof Error ? error.message : error);
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}