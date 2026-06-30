// apps/api/src/analytics/analytics.service.ts

import { Injectable } from '@nestjs/common';

import {
  IncidentStatus,
  Prisma,
} from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async dashboard() {
    const [
      status,
      priorities,
      categories,
      departments,
      monthly,
    ] = await Promise.all([
      this.statusBreakdown(),
      this.priorityBreakdown(),
      this.categoryBreakdown(),
      this.departmentPerformance(),
      this.monthlyTrend(),
    ]);

    return {
      status,
      priorities,
      categories,
      departments,
      monthly,
    };
  }

  private async statusBreakdown() {
    return this.prisma.incident.groupBy({
      by: ["status"],

      _count: {
        id: true,
      },
    });
  }

  private async priorityBreakdown() {
    return this.prisma.incident.groupBy({
      by: ["priority"],

      _count: {
        id: true,
      },
    });
  }

  private async categoryBreakdown() {
    return this.prisma.incident.groupBy({
      by: ["categoryId"],

      _count: true,
    });
  }

  private async departmentPerformance() {
    return this.prisma.assignment.groupBy({
      by: ["departmentId"],

      _count: true,
    });
  }

  private async monthlyTrend() {
    return this.prisma.$queryRaw<
      {
        month: string;
        total: number;
      }[]
    >(Prisma.sql`

      SELECT
        DATE_TRUNC('month',"createdAt") AS month,
        COUNT(*)::int AS total

      FROM "Incident"

      GROUP BY month

      ORDER BY month

    `);
  }
}