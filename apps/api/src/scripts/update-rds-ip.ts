import * as https from "node:https";
import { IncomingMessage } from "node:http";
import {
  EC2Client,
  DescribeSecurityGroupsCommand,
  AuthorizeSecurityGroupIngressCommand,
  RevokeSecurityGroupIngressCommand,
} from "@aws-sdk/client-ec2";

const REGION = "eu-north-1a";
const SECURITY_GROUP_ID = "sg-02ccc6857364324cc"; 

const PORT = 5432;

function getPublicIp(): Promise<string> {
  return new Promise((resolve, reject) => {
    https
      .get("https://checkip.amazonaws.com", (res: IncomingMessage) => {
        let data = "";

        res.on("data", (chunk) => {
          data += chunk;
        });

        res.on("end", () => {
          resolve(data.trim());
        });
      })
      .on("error", reject);
  });
}

async function main() {
  const ip = await getPublicIp();

  console.log(`Current IP: ${ip}`);

  const client = new EC2Client({
    region: REGION,
  });

  const result = await client.send(
    new DescribeSecurityGroupsCommand({
      GroupIds: [SECURITY_GROUP_ID],
    }),
  );

  const group = result.SecurityGroups?.[0];

  if (!group) {
    throw new Error("Security group not found");
  }

  // Remove old postgres IP rules
  for (const rule of group.IpPermissions ?? []) {
    if (
      rule.FromPort === PORT &&
      rule.ToPort === PORT
    ) {
      for (const range of rule.IpRanges ?? []) {
        if (range.CidrIp) {
          console.log(
            `Removing old rule ${range.CidrIp}`,
          );

          await client.send(
            new RevokeSecurityGroupIngressCommand({
              GroupId: SECURITY_GROUP_ID,
              IpPermissions: [
                {
                  IpProtocol: "tcp",
                  FromPort: PORT,
                  ToPort: PORT,
                  IpRanges: [
                    {
                      CidrIp: range.CidrIp,
                    },
                  ],
                },
              ],
            }),
          );
        }
      }
    }
  }

  // Add current IP
  await client.send(
    new AuthorizeSecurityGroupIngressCommand({
      GroupId: SECURITY_GROUP_ID,
      IpPermissions: [
        {
          IpProtocol: "tcp",
          FromPort: PORT,
          ToPort: PORT,
          IpRanges: [
            {
              CidrIp: `${ip}/32`,
            },
          ],
        },
      ],
    }),
  );

  console.log(
    `✅ RDS access updated: ${ip}/32`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});