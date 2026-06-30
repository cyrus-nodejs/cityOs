// apps/api/src/incidents/dto/create-incident.dto.ts

import {
  IsEnum,
  IsLatitude,
  IsLongitude,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  IsArray,
  ArrayMaxSize,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';
import { Priority } from '@prisma/client';

export class CreateIncidentDto {
  @ApiProperty({
    example: 'Flooded Road',
  })
  @IsString()
  @MinLength(5)
  @MaxLength(120)
  title!: string;

  @ApiProperty({
    example: 'Major flooding blocking traffic.',
  })
  @IsString()
  @MinLength(20)
  @MaxLength(2000)
  description!: string;

  @ApiProperty({
    example: 'category-id',
  })
  @IsString()
  categoryId?: string;

  @ApiProperty({
    enum: Priority,
  })
  @IsEnum(Priority)
  priority!: Priority;

  @ApiProperty({
    example: 6.524379,
  })
  @IsLatitude()
  latitude!: number;

  @ApiProperty({
    example: 3.379206,
  })
  @IsLongitude()
  longitude!: number;

  @ApiProperty({
    required: false,
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(5)
  images?: string[];
}