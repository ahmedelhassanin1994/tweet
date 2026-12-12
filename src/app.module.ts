import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';
import { ProfileModule } from './profile/profile.module';
import { Profile } from './profile/profile.entity';
import { TweetModule } from './tweet/tweet.module';
import { HashtagModule } from './hashtag/hashtag.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import databaseConfig from './config/database.config';
import appConfig from './config/app.config';
import { envValidationSchema } from './config/env.validation';
import { PaginationModule } from './common/pagination/pagination.module';
import { AuthGuard } from './auth/auth.guard';
import { APP_GUARD } from '@nestjs/core';
import { authConfig } from './auth/config/auth.config';
import { JwtModule } from '@nestjs/jwt';

const ENV= process.env.NODE_ENV;

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: !ENV ? '.env' : `.env.${ENV.trim()}`,
      load: [appConfig, databaseConfig],
      validationSchema: envValidationSchema,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        entities: [__dirname + '/**/*.entity.{js,ts}'],
        autoLoadEntities: configService.get('database.autoLoadEntities'),
        synchronize: configService.get('database.synchronize'),
        host: configService.get('database.host'),
        port: configService.get('database.port'),
        password: configService.get('database.password'),
        username: configService.get('database.username'),
        database: configService.get('database.name'),
        extra: {
          socketPath: '/tmp/.s.PGSQL.5432',
        },
        retryAttempts: 1,
        retryDelay: 1000,
        keepConnectionAlive: true,
      }),
    }),
    UserModule,
    AuthModule,
    ProfileModule,
    TweetModule,
    HashtagModule,
    PaginationModule,
    ConfigModule.forFeature(authConfig),
    JwtModule.registerAsync(authConfig.asProvider()),
  ],
  controllers: [AppController, HealthController],
  providers: [AppService, HealthService,{provide:APP_GUARD, useClass: AuthGuard}],
})
export class AppModule {}
