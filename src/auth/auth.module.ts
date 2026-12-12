import { forwardRef, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from '../users/users.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from '../users/user.entity';
import { Profile } from '../profile/profile.entity';
import { authConfig } from './config/auth.config';
import { HashingProvider } from './provider/hashing.provider';
import { BcryptProvider } from './provider/bcrypt.provider';
import { JwtModule } from '@nestjs/jwt';
import { AuthGuard } from './auth.guard';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    AuthGuard,
    {
      provide: HashingProvider,
      useClass: BcryptProvider,
    },
  ],
  exports: [AuthService, AuthGuard, JwtModule, ConfigModule],
  imports: [
    forwardRef(() => UserModule),
    TypeOrmModule.forFeature([Users, Profile]),
    ConfigModule.forFeature(authConfig),
    JwtModule.registerAsync( authConfig.asProvider()),
  ],
})
export class AuthModule {}
