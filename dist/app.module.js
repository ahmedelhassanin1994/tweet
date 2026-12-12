"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const users_module_1 = require("./users/users.module");
const auth_module_1 = require("./auth/auth.module");
const typeorm_1 = require("@nestjs/typeorm");
const health_controller_1 = require("./health.controller");
const health_service_1 = require("./health.service");
const profile_module_1 = require("./profile/profile.module");
const tweet_module_1 = require("./tweet/tweet.module");
const hashtag_module_1 = require("./hashtag/hashtag.module");
const config_1 = require("@nestjs/config");
const database_config_1 = __importDefault(require("./config/database.config"));
const app_config_1 = __importDefault(require("./config/app.config"));
const env_validation_1 = require("./config/env.validation");
const pagination_module_1 = require("./common/pagination/pagination.module");
const auth_guard_1 = require("./auth/auth.guard");
const core_1 = require("@nestjs/core");
const auth_config_1 = require("./auth/config/auth.config");
const jwt_1 = require("@nestjs/jwt");
const ENV = process.env.NODE_ENV;
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: !ENV ? '.env' : `.env.${ENV.trim()}`,
                load: [app_config_1.default, database_config_1.default],
                validationSchema: env_validation_1.envValidationSchema,
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (configService) => ({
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
            users_module_1.UserModule,
            auth_module_1.AuthModule,
            profile_module_1.ProfileModule,
            tweet_module_1.TweetModule,
            hashtag_module_1.HashtagModule,
            pagination_module_1.PaginationModule,
            config_1.ConfigModule.forFeature(auth_config_1.authConfig),
            jwt_1.JwtModule.registerAsync(auth_config_1.authConfig.asProvider()),
        ],
        controllers: [app_controller_1.AppController, health_controller_1.HealthController],
        providers: [app_service_1.AppService, health_service_1.HealthService, { provide: core_1.APP_GUARD, useClass: auth_guard_1.AuthGuard }],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map