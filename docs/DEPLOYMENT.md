# DEPLOYMENT.md

## Production Stack

Frontend
- Next.js 15
- AWS App Runner
- CloudFront

Backend
- NestJS
- AWS App Runner

Database
- Amazon RDS PostgreSQL

Storage
- Amazon S3

AI
- Amazon Bedrock (Nova Lite)

Maps
- Amazon Location Service

Secrets
- AWS Secrets Manager

Monitoring
- Amazon CloudWatch

Authentication
- JWT + Refresh Tokens

Realtime
- Socket.IO

Deployment Steps

1. Create RDS database.
2. Create S3 bucket.
3. Configure Secrets Manager.
4. Deploy API to App Runner.
5. Deploy Web to App Runner.
6. Run Prisma migrations.
7. Seed production demo data (optional).
8. Verify `/health` and `/version`.
9. Test login, uploads, AI classification, maps, and real-time updates.