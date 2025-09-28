import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { Public } from 'src/decorators/public.decorator';
import { CreateUserDto } from 'src/users/dto/create.dto';
import { AuthService, TokenPayload } from './auth.service';
import { Request, Response } from 'express';
import { UserDocument } from 'src/schemas/user.schema';
import { LoginUserDto } from 'src/users/dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  async login(
    @Body() data: LoginUserDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const response = await this.authService.signIn(
      data.email,
      data.password,
      res,
    );
    return response as { user: UserDocument; token: string };
  }

  @Public()
  @Post('register')
  async register(@Body() data: CreateUserDto) {
    const response = await this.authService.register(data);
    return response;
  }

  @Get('me')
  async getUser(@Req() req: Request) {
    const user = req.user as TokenPayload;
    return this.authService.getUser(user.userId);
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });
    return { message: 'Logged out successfully' };
  }
}
