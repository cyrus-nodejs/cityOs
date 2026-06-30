
import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Prisma, Role } from '@prisma/client';
import * as argon2 from 'argon2';
import { StringValue } from "ms";

import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  
  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: {
        email: dto.email.toLowerCase(),
      },
    });

    if (existing) {
      throw new BadRequestException('Email already exists.');
    }

    const password = await argon2.hash(dto.password);

    const user = await this.prisma.user.create({
      data: {
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email.toLowerCase(),
        password,
        role: Role.CITIZEN,
      },
    });

    return {
      success: true,
      message: 'Account created successfully.',
      data: {
        id: user.id,
        email: user.email,
      },
    };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: dto.email.toLowerCase(),
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    const valid = await argon2.verify(
      user.password,
      dto.password,
    );

    if (!valid) {
      throw new UnauthorizedException('Invalid credentials.');
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = await this.jwt.signAsync(payload, {
      secret: this.config.getOrThrow<string>('JWT_SECRET'),
      expiresIn: this.config.getOrThrow<StringValue>(
        'JWT_EXPIRES_IN',
      ),
    });

    const refreshToken = await this.jwt.signAsync(payload, {
      secret: this.config.getOrThrow<string>(
        'REFRESH_TOKEN_SECRET',
      ),
      expiresIn: this.config.getOrThrow<StringValue>(
        'REFRESH_TOKEN_EXPIRES_IN',
      ),
    });

    await this.prisma.refreshToken.upsert({
      where: {
        userId: user.id,
      },
      create: {
        userId: user.id,
        token: await argon2.hash(refreshToken),
        expiresAt: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000,
        ),
      },
      update: {
        token: await argon2.hash(refreshToken),
        expiresAt: new Date(
          Date.now() + 7 * 24 * 60 * 60 * 1000,
        ),
      },
    });

    return {
      success: true,
      data: {
        accessToken,
        refreshToken,
        tokenType: 'Bearer',
        expiresIn: 900,
        serverTime: new Date().toISOString(),
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
        },
      },
    };
  }

  async refresh(dto: RefreshTokenDto) {
    let payload: {
      sub: string;
      email: string;
      role: Role;
    };

    try {
      payload = await this.jwt.verifyAsync(dto.refreshToken, {
        secret: this.config.getOrThrow<string>(
          'REFRESH_TOKEN_SECRET',
        ),
      });
    } catch {
      throw new UnauthorizedException(
        'Invalid refresh token.',
      );
    }

    const stored = await this.prisma.refreshToken.findUnique({
      where: {
        userId: payload.sub,
      },
    });

    if (!stored) {
      throw new UnauthorizedException(
        'Refresh token not found.',
      );
    }

    if (stored.expiresAt < new Date()) {
      await this.prisma.refreshToken.delete({
        where: {
          userId: payload.sub,
        },
      });

      throw new UnauthorizedException(
        'Refresh token expired.',
      );
    }

    const valid = await argon2.verify(
      stored.token,
      dto.refreshToken,
    );

    if (!valid) {
      throw new UnauthorizedException(
        'Invalid refresh token.',
      );
    }

    const accessToken = await this.jwt.signAsync(
      {
        sub: payload.sub,
        email: payload.email,
        role: payload.role,
      },
      {
        secret: this.config.getOrThrow<string>(
          'JWT_SECRET',
        ),
        expiresIn: this.config.getOrThrow<StringValue>(
          'JWT_EXPIRES_IN',
        ),
      },
    );

    return {
      success: true,
      data: {
        accessToken,
        tokenType: 'Bearer',
        expiresIn: 900,
        serverTime: new Date().toISOString(),
      },
    };
  }

  async profile(userId: string) {
    return this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      omit: {
        password: true,
      } as Prisma.UserOmit,
    });
  }

  async logout(userId: string) {
    await this.prisma.refreshToken.deleteMany({
      where: {
        userId,
      },
    });

    return {
      success: true,
      message: 'Logged out successfully.',
    };
  }
}