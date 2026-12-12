"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllowAnonymous = void 0;
const common_1 = require("@nestjs/common");
const AllowAnonymous = () => {
    return (0, common_1.SetMetadata)('allowAnonymous', true);
};
exports.AllowAnonymous = AllowAnonymous;
//# sourceMappingURL=allow_anonymous_decorators.js.map