import { BadRequestException, ConflictException, HttpException, HttpStatus, Injectable, NotFoundException, RequestTimeoutException } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateUserDto } from "./dto/create-user.dto";
import { Users } from "./user.entity";
import { Profile } from "src/profile/profile.entity";
import { UserAlreadyExistsException } from '../customException/user-already-exists-exception';
import { ConfigService } from "@nestjs/config";
import { PaginationProvidor } from "src/common/pagination/pagination.providor";
import { PaginationQueryDto } from "src/common/pagination/dto/pagination-query.dto";

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
    private readonly configService: ConfigService,
    private readonly paginationProvider: PaginationProvidor
  ) { }

  async fetchUsers(paginationQuery: PaginationQueryDto) {
    try {
      const response: any = await this.paginationProvider.getPaginationQueryDto(
        paginationQuery,
        this.usersRepository,
      );

      response.data = response.data.map(({ password, ...user }: any) => user);

      return response;
    } catch (error) {
      throw new RequestTimeoutException('an error occurred while fetching users');
    }
  }

  async getUserByid(id: number) {
    try {
      const user = await this.usersRepository.findOne({
        where: { id },
        relations: {
          profile: true,
        },
      });
      if (!user) {
        throw new NotFoundException('User not found');
      }
      return user;
    } catch (error: any) {
      if (error == 'ECONNREFUSED') {
        throw new RequestTimeoutException('an error occurred while fetching user');
      }
      console.log(error);
    }

  }

  async deleteUser(id: number) {
    const user = await this.usersRepository.findOne({
      where: { id },
      relations: {
        profile: true,
      },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await this.usersRepository.delete(user.id);
    await this.profileRepository.delete(user.profile?.id ?? 0);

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


      const newUser = this.usersRepository.create(userDto);

      if (userDto.profile) {
        const profile = this.profileRepository.create(userDto.profile);
        newUser.profile = profile;
        profile.user = newUser;
      }

      await this.usersRepository.save(newUser);

      return newUser; // always return something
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

  public async findUserById(id: number) {
    try {
      const user = await this.usersRepository.findOneBy({
        id
      });
      if (!user) {
        throw new HttpException({ message: `the user with id ${id} was not found` ,status: HttpStatus.NOT_FOUND }, HttpStatus.NOT_FOUND,{ description: `the user with id ${id} was not found` });
      }
      return user;

    } catch (error: any) {
      // DB connection error
    if (error?.code === 'ECONNREFUSED') {
      throw new RequestTimeoutException(
        'An error occurred while fetching user',
      );
    }

    // DB constraint error
    if (error?.code === '23505') {
      throw new BadRequestException(
        'An error occurred while fetching user',
      );
    }

    // 🔥 IMPORTANT: rethrow everything else (including NotFoundException)
    throw error;
    console.log(error);
    }}


      public async findUserByUserName(username: string) {
    try {
      const user = await this.usersRepository.findOneBy({
        username
      });
      if (!user) {
        throw new HttpException({ message: `the user with username ${username} was not found` ,status: HttpStatus.NOT_FOUND }, HttpStatus.NOT_FOUND,{ description: `the user with username ${username} was not found` });
      }
      return user;

    } catch (error: any) {
      // DB connection error
    if (error?.code === 'ECONNREFUSED') {
      throw new RequestTimeoutException(
        'An error occurred while fetching user',
      );
    }

    // DB constraint error
    if (error?.code === '23505') {
      throw new BadRequestException(
        'An error occurred while fetching user',
      );
    }

    // 🔥 IMPORTANT: rethrow everything else (including NotFoundException)
    throw error;
    console.log(error);
    }}
}