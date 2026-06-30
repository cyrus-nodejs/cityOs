import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { StringValue } from "ms";
@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
constructor(config: ConfigService) {
  super({
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: config.getOrThrow<string>('REFRESH_TOKEN_SECRET'),
    passReqToCallback: true,
  });
}

  validate(req: any, payload: any) {
    return {
      ...payload,
      refreshToken: req.headers.authorization.replace(
        'Bearer ',
        '',
      ),
    };
  }
}