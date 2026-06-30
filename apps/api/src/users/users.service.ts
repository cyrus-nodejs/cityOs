import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '@prisma/client'
@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  create(data: any) {
    return this.prisma.user.create({
      data,
    });
  }

   officers() {
    return this.prisma.user.findMany({
      where: {
        role: Role.OFFICER,
      },

      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,

        department: {
          select: {
            id: true,
            name: true,
          },
        },
      },

      orderBy: {
        firstName: 'asc',
      },
    });
  }
}