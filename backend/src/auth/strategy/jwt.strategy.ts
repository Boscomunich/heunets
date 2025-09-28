import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { Injectable } from '@nestjs/common';
import { Request } from 'express';
import { TokenPayload } from '../auth.service';
function cookieExtractor(req: Request): string | null {
  if (req && req.cookies) {
    return (req.cookies['token'] as string) ?? null;
  }
  return null;
}
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: cookieExtractor,
      secretOrKey: process.env.JWT_TOKEN_SECRET!,
    });
  }
  validate(payload: TokenPayload) {
    return payload;
  }
}
