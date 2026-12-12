import { Injectable, Inject, RequestTimeoutException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from '../users/users.service';
import type { ConfigType } from '@nestjs/config';
import { authConfig } from './config/auth.config';
import { Users } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { UserAlreadyExistsException } from 'src/customException/user-already-exists-exception';
import { Profile } from 'src/profile/profile.entity';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { HashingProvider } from './provider/hashing.provider';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Injectable()
export class AuthService {

  constructor(
    private readonly usersService: UsersService,
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
    @Inject(authConfig.KEY)
    private readonly authConfigration: ConfigType<typeof authConfig>,
    @Inject(HashingProvider)
    private readonly hashingProvider: HashingProvider,
    private readonly jwtService: JwtService
  ) {

  }

  isAuthenticated: boolean = false;

  async login(loginDto: LoginDto) {
    console.log(process.env.NODE_ENV || 'production');
    console.log(process.env.DB_PASSWORD || 'xxxxx');

    try {
      const user = await this.usersService.findUserByUserName(loginDto.username ?? '');
      if (!user) {
        throw new UserAlreadyExistsException('username', loginDto.username ?? '');
      }

      const isPasswordValid = await this.hashingProvider.comparePassword(loginDto.password ?? '', user.password);
      if (!isPasswordValid) {
        throw new UserAlreadyExistsException('password', loginDto.password ?? '');
      }

      this.isAuthenticated = true;
      const genrateToken = await this.genrateAccessToken(user);

      return { message: 'Login successful', date: user, sucess: true, genrateToken };
    } catch (error) {
      console.log(error);
      throw new RequestTimeoutException('an error occurred while logging in');
    }
  }

  public async createUser(userDto: CreateUserDto) {
    try {

      const existingUserWithUsername = await this.usersRepository.findOne({
        where: [
          { username: userDto.username },
        ],
      });

      if (existingUserWithUsername) {
        throw new UserAlreadyExistsException('username', userDto.username?.toString() ?? '');
      }


      const existingUserWithEmail = await this.usersRepository.findOne({
        where: [
          { email: userDto.email },
        ],
      });

      if (existingUserWithEmail) {
        throw new UserAlreadyExistsException('email', userDto.email?.toString() ?? '');
      }


      const hashedPassword = await this.hashingProvider.hashPassword(userDto.password);
      const newUser = this.usersRepository.create({
        ...userDto,
        password: hashedPassword,
      });

      if (userDto.profile) {
        const profile = this.profileRepository.create(userDto.profile);
        newUser.profile = profile;
        profile.user = newUser;
      }

      const savedUser = await this.usersRepository.save(newUser);

      const result: Partial<Users> = {
        ...savedUser,
        profile: savedUser.profile
          ? {
            ...savedUser.profile,
            user: undefined,
          }
          : undefined,
      };

      delete (result as any).password;

      return result;
    }
    catch (error: any) {
      // handle DB connection issues
      if (error?.code === 'ECONNREFUSED') {
        throw new RequestTimeoutException(
          'An error occurred while connecting to the database',
        );
      }

      // IMPORTANT: rethrow everything else (including BadRequestException)
      throw error;
    }

  }

  public async signToken(payload: any, expiresIn?: number | string): Promise<string> {
    const signOptions: any = {
      secret: this.authConfigration.secret,
      expiresIn: expiresIn || this.authConfigration.expiresIn || '1h',
      audience: this.authConfigration.audience,
      issuer: this.authConfigration.issuer,
    };

    if (expiresIn !== undefined) {
      signOptions.expiresIn = expiresIn;
    }

    return this.jwtService.signAsync(payload, signOptions);
  }

  private async refreshAccessToken(refreshToken: RefreshTokenDto){
    try {
      const decodedToken = await this.jwtService.verifyAsync(refreshToken.refreshToken, {
        secret: this.authConfigration.secret,
        audience: this.authConfigration.audience,
        issuer: this.authConfigration.issuer,
      });

      const userId = decodedToken.sub;
      const user = await this.usersService.findUserById(userId);

      if (!user) {
        throw new Error('User not found');
      }

     return this.genrateAccessToken(user);

    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }

  private async genrateAccessToken(user: Users) {
    const accessToken = await this.signToken(
      { sub: user.id, email: user.email },
      this.authConfigration.expiresIn,
    );

    // refresh token generation
    const refreshToken = await this.signToken(
      { sub: user.id, email: user.email },
      this.authConfigration.refreshTokenExpiresIn,
    );

    return { accessToken, refreshToken };
  }

}
