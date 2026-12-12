import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query, UseGuards } from "@nestjs/common/decorators";
import { UsersService } from "./users.service";
import { DefaultValuePipe, HttpStatus, ParseIntPipe, ValidationPipe } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { PaginationQueryDto } from "src/common/pagination/dto/pagination-query.dto";
import { AuthGuard } from "src/auth/auth.guard";


@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {

  constructor(private usersService: UsersService) {

  }

  @Get()
  getUsers(
    @Query() paginationQuery: PaginationQueryDto,) {
    return this.usersService.fetchUsers(paginationQuery);
  }

  @Get(':id')
  getUserProfile(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findUserById(id);
  }

  @Post('addUser')
  addUser(@Body(new ValidationPipe()) user: CreateUserDto) {
    return this.usersService.createUser(user);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.deleteUser(id);
  }

}