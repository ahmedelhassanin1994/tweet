"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    database: {
        autoLoadEntities: process.env.AUTO_LOAD === 'true',
        synchronize: process.env.DB_SYNC === 'true',
        host: process.env.DB_HOST || '/tmp',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || 'postgres',
        name: process.env.DB_NAME || 'postgres',
    },
});
//# sourceMappingURL=database.config.js.map