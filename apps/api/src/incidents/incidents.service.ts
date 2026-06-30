

import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import {
  IncidentStatus,
  Prisma,
  Priority,
  Role,
} from '@prisma/client';

import {BedrockService} from '../ai/bedrock.service'
import { PrismaService } from '../prisma/prisma.service';
import {EventsGateway} from '../events/events.gateway'
import { CreateIncidentDto } from './dto/create-incident.dto';
import { UpdateIncidentStatusDto } from './dto/update-incident-status.dto';
import { AssignIncidentDto } from './dto/assign-incident.dto';

@Injectable()
export class IncidentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly events: EventsGateway,
    private readonly bedrock: BedrockService
  ) {}

  async create(
    reporterId: string,
    dto: CreateIncidentDto,
  ) {

    const ai =
    await this.bedrock.analyzeIncident(
        dto.title,
        dto.description,
    );


 const incident = await this.prisma.incident.create({
      data: {
        title: dto.title,
        description: dto.description,
        latitude: new Prisma.Decimal(dto.latitude),
        longitude: new Prisma.Decimal(dto.longitude),
        priority:ai.priority,
        status: IncidentStatus.REPORTED,
        aiSummary:ai.summary,
        reporter: {
          connect: {
            id: reporterId,
          },
        },

        category: {
          connect: {
            id: dto.categoryId,
          },
        },

        images: {
          create:
            dto.images?.map((url) => ({
              url,
            })) ?? [],
        },
      },

      include: {
        reporter: true,
        category: true,
        images: true,
      },
    });
    this.events.incidentCreated(incident);

    const department =
await this.prisma.department.findFirst({

    where:{
        name:ai.department,
    }

});

if(department){

await this.prisma.assignment.create({

    data:{
        incidentId:incident.id,
        departmentId:department.id,
    }

});

}

    return incident
  }

  async findAll() {
    return this.prisma.incident.findMany({
      include: {
        category: true,
        reporter: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
        images: true,
        assignments: {
          include: {
            officer: true,
            department: true,
          },
        },
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const incident =
      await this.prisma.incident.findUnique({
        where: {
          id,
        },

        include: {
          category: true,
          reporter: true,
          images: true,

          comments: {
            include: {
              user: true,
            },
          },

          assignments: {
            include: {
              officer: true,
              department: true,
            },
          },
        },
      });

    if (!incident) {
      throw new NotFoundException(
        'Incident not found.',
      );
    }

    return incident;
  }

  async updateStatus(
    incidentId: string,
    dto: UpdateIncidentStatusDto,
    role: Role,
  ) {
    if (
      role !== Role.ADMIN &&
      role !== Role.OFFICER
    ) {
      throw new ForbiddenException();
    }

    const incident = await this.prisma.incident.update({
      where: {
        id: incidentId,
      },

      data: {
        status: dto.status,
      },
    });
    return  incident
  }

  async assign(
    incidentId: string,
    dto: AssignIncidentDto,
    role: Role,
  ) {
    if (role !== Role.ADMIN) {
      throw new ForbiddenException();
    }

    const incident =
      await this.prisma.incident.findUnique({
        where: {
          id: incidentId,
        },
      });

    if (!incident) {
      throw new NotFoundException(
        'Incident not found.',
      );
    }

    

    await this.prisma.assignment.create({
      data: {
        incidentId,

        officerId: dto.officerId,

        departmentId:
          dto.departmentId,
      },
    });

    await this.prisma.incident.update({
      where: {
        id: incidentId,
      },

      data: {
        status:
          IncidentStatus.ASSIGNED,
      },
    });
this.events.incidentAssigned({
    incidentId,
    officerId: dto.officerId,
});
    return {
      success: true,
      message:
        'Incident assigned successfully.',
    };
  }

  async dashboard() {
    const [
      total,
      reported,
      assigned,
      progress,
      resolved,
      critical,
    ] = await Promise.all([
      this.prisma.incident.count(),

      this.prisma.incident.count({
        where: {
          status:
            IncidentStatus.REPORTED,
        },
      }),

      this.prisma.incident.count({
        where: {
          status:
            IncidentStatus.ASSIGNED,
        },
      }),

      this.prisma.incident.count({
        where: {
          status:
            IncidentStatus.IN_PROGRESS,
        },
      }),

      this.prisma.incident.count({
        where: {
          status:
            IncidentStatus.RESOLVED,
        },
      }),

      this.prisma.incident.count({
        where: {
          priority: Priority.CRITICAL,
        },
      }),
    ]);

    return {
      success: true,

      data: {
        total,

        reported,

        assigned,

        inProgress: progress,

        resolved,

        critical,
      },
    };
  }
}