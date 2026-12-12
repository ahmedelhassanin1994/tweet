import { createParamDecorator, ExecutionContext, SetMetadata } from "@nestjs/common";
import { ActiveUserType } from "../interfaces/active-user-type.interfaces";

export const ActiveUser = createParamDecorator((field: keyof ActiveUserType | undefined, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  const user = request.user as ActiveUserType;
  
  if (field) {
    return request.user[field];
  }
  return request.user;
});

export const ActiveUserId = createParamDecorator((field: keyof ActiveUserType | undefined, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  if (field) {
    return request.user[field];
  }
  return request.user.sub;
});
