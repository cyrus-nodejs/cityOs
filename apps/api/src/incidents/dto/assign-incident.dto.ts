

import {
  ApiProperty,
} from '@nestjs/swagger';

import {
  IsString,
} from 'class-validator';

export class AssignIncidentDto {
  @ApiProperty()
  @IsString()
  officerId!: string;

  @ApiProperty()
  @IsString()
  departmentId!: string;
}