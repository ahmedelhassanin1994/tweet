"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActiveUserId = exports.ActiveUser = void 0;
const common_1 = require("@nestjs/common");
exports.ActiveUser = (0, common_1.createParamDecorator)((field, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    if (field) {
        return request.user[field];
    }
    return request.user;
});
exports.ActiveUserId = (0, common_1.createParamDecorator)((field, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    if (field) {
        return request.user[field];
    }
    return request.user.sub;
});
//# sourceMappingURL=active-user.decorators.js.map