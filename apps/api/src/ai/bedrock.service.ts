// apps/api/src/ai/bedrock.service.ts

import {
  Injectable,
} from '@nestjs/common';

import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from '@aws-sdk/client-bedrock-runtime';

@Injectable()
export class BedrockService {
  private readonly client =
    new BedrockRuntimeClient({
      region: process.env.AWS_REGION,
    });

  async analyzeIncident(
    title: string,
    description: string,
  ) {
    const prompt = `
You are an emergency response AI.

Return ONLY JSON.

{
 "priority":"LOW|MEDIUM|HIGH|CRITICAL",
 "department":"Emergency Response|Road Maintenance|Sanitation",
 "summary":"short summary"
}

Title:
${title}

Description:
${description}
`;

    const response =
      await this.client.send(
        new InvokeModelCommand({
          modelId:
            process.env.BEDROCK_MODEL_ID!,

          contentType:
            "application/json",

          accept:
            "application/json",

          body: JSON.stringify({
            inputText: prompt,
          }),
        }),
      );

    const body = JSON.parse(
      Buffer.from(
        response.body,
      ).toString(),
    );

    return JSON.parse(body.results[0].outputText);
  }
}