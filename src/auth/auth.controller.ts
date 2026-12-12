import { Body, Controller, Get, HttpCode, HttpStatus, Post, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { AllowAnonymous } from './decorators/allow_anonymous_decorators';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {
  }


  @AllowAnonymous()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }
  @AllowAnonymous()
  @Post('signup')
  @HttpCode(HttpStatus.OK)
  addUser(@Body(new ValidationPipe()) user: CreateUserDto) {
    return this.authService.createUser(user);
  }
  @AllowAnonymous()
  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  public async refreshToken(@Body() refreshTokenDto: RefreshTokenDto) {
    return (this.authService as any).refreshAccessToken(refreshTokenDto);
  }
}
