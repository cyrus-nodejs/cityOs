

import {
  IncidentStatus,
  Priority,
  Role,
} from '@prisma/client';

import * as argon2 from 'argon2';

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const password = await argon2.hash(
    'Password123!',
  );

  // -----------------------------
  // Departments
  // -----------------------------

  const emergency =
    await prisma.department.upsert({
      where: {
        name: 'Emergency Response',
      },
      update: {},
      create: {
        name: 'Emergency Response',
      },
    });

  const sanitation =
    await prisma.department.upsert({
      where: {
        name: 'Sanitation',
      },
      update: {},
      create: {
        name: 'Sanitation',
      },
    });

  const roads =
    await prisma.department.upsert({
      where: {
        name: 'Road Maintenance',
      },
      update: {},
      create: {
        name: 'Road Maintenance',
      },
    });

  // -----------------------------
  // Categories
  // -----------------------------

  const flood =
    await prisma.category.upsert({
      where: {
        name: 'Flood',
      },
      update: {},
      create: {
        name: 'Flood',
      },
    });

  const waste =
    await prisma.category.upsert({
      where: {
        name: 'Waste',
      },
      update: {},
      create: {
        name: 'Waste',
      },
    });

  const road =
    await prisma.category.upsert({
      where: {
        name: 'Road Damage',
      },
      update: {},
      create: {
        name: 'Road Damage',
      },
    });

  // -----------------------------
  // Users
  // -----------------------------

  const admin =
    await prisma.user.upsert({
      where: {
        email: 'admin@cityos.local',
      },
      update: {},
      create: {
        firstName: 'System',
        lastName: 'Admin',
        email: 'admin@cityos.local',
        password,
        role: Role.ADMIN,
      },
    });

  const officer =
    await prisma.user.upsert({
      where: {
        email: 'officer@cityos.local',
      },
      update: {},
      create: {
        firstName: 'John',
        lastName: 'Officer',
        email: 'officer@cityos.local',
        password,
        role: Role.OFFICER,
        departmentId: emergency.id,
      },
    });

  const citizen =
    await prisma.user.upsert({
      where: {
        email: 'citizen@cityos.local',
      },
      update: {},
      create: {
        firstName: 'Jane',
        lastName: 'Citizen',
        email: 'citizen@cityos.local',
        password,
        role: Role.CITIZEN,
      },
    });

  // -----------------------------
  // Sample Incidents
  // -----------------------------

  await prisma.incident.createMany({
    data: [
      {
        title: 'Flooded Underpass',

        description:
          'Heavy rainfall has flooded the underpass making it inaccessible.',

        latitude: 6.524379,

        longitude: 3.379206,

        priority: Priority.CRITICAL,

        status:
          IncidentStatus.REPORTED,

        reporterId: citizen.id,

        categoryId: flood.id,
      },

      {
        title: 'Overflowing Waste Bin',

        description:
          'Waste collection point has overflowed for several days.',

        latitude: 6.529,

        longitude: 3.372,

        priority: Priority.MEDIUM,

        status:
          IncidentStatus.ASSIGNED,

        reporterId: citizen.id,

        categoryId: waste.id,
      },

      {
        title: 'Large Pothole',

        description:
          'Large pothole causing traffic congestion.',

        latitude: 6.532,

        longitude: 3.381,

        priority: Priority.HIGH,

        status:
          IncidentStatus.IN_PROGRESS,

        reporterId: citizen.id,

        categoryId: road.id,
      },
    ],
    skipDuplicates: true,
  });

  console.log('🌱 CityOS seed complete.');
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });