// apps/api/src/aws/s3.service.ts

import {
  Injectable,
} from '@nestjs/common';

import {
  S3Client,
  PutObjectCommand,
} from '@aws-sdk/client-s3';

import { randomUUID } from 'crypto';

@Injectable()
export class S3Service {
  private readonly client = new S3Client({
    region: process.env.AWS_REGION,

    credentials: {
      accessKeyId:
        process.env.AWS_ACCESS_KEY_ID!,

      secretAccessKey:
        process.env.AWS_SECRET_ACCESS_KEY!,
    },
  });

  async upload(
    buffer: Buffer,
    filename: string,
    contentType: string,
  ): Promise<string> {
    const key = `${randomUUID()}-${filename}`;

    await this.client.send(
      new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: key,
        Body: buffer,
        ContentType: contentType,
      }),
    );

    return `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
  }
}