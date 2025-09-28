import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { UserRole } from 'src/schemas/user.schema';
import { JwtService } from '@nestjs/jwt';
import { Types } from 'mongoose';
import { CreateUserDto } from 'src/users/dto/create.dto';
import { Response } from 'express';

export type TokenPayload = {
  userId: Types.ObjectId;
  email: string | undefined;
  role: UserRole | undefined;
};

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(
    email: string,
    password: string,
    response: Response,
  ): Promise<any> {
    const user = await this.usersService.findAndVerifyUserPassword(
      email,
      password,
    );
    const tokenPayload: TokenPayload = {
      userId: user._id,
      email: user.email,
      role: user.role,
    };

    const expiresToken = new Date(Date.now() + 3600000 * 24);

    const token = await this.jwtService.signAsync(tokenPayload, {
      secret: process.env.JWT_TOKEN_SECRET,
      expiresIn: '24h',
    });
    const { password: _, ...result } = user.toObject();
    void _;

    response.cookie('token', token, {
      expires: expiresToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return {
      result,
      token,
    };
  }

  async register(data: CreateUserDto) {
    const user = await this.usersService.createUser(data);
    return user;
  }

  async getUser(userId: Types.ObjectId) {
    const user = await this.usersService.findUserById(userId);
    if (user) {
      const { password: _, ...result } = user.toObject();
      void _;
      return result;
    }
    return user;
  }
}
