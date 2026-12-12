"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('appConfig', () => ({
    environment: {
        environment: process.env.NODE_ENV || 'production',
        name: 'Test'
    },
}));
//# sourceMappingURL=app.config.js.map