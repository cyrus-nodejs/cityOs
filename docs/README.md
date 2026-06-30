# 🏙️ CityOS

> **AI-powered Smart City Incident Management Platform built with Next.js, Vercel, Amazon RDS PostgreSQL, Amazon Bedrock, and Amazon S3.**

CityOS is a cloud-native platform that modernizes how cities, municipalities, campuses, and large organizations manage public infrastructure incidents. Citizens can report issues, AI automatically analyzes each report, and incidents are routed to the appropriate department for rapid resolution.

Built for the **AWS + Vercel Hackathon**, CityOS demonstrates how modern cloud infrastructure and generative AI can transform public service operations through intelligent automation and real-time collaboration.

---

# 🚀 Live Demo

Frontend

```
https://your-vercel-url.vercel.app
```

API

```
https://your-api-url
```

Swagger

```
https://your-api-url/api
```

---

# ✨ Key Features

## 👤 Citizen Portal

* Secure Registration & Login
* Report Infrastructure Incidents
* GPS Location Capture
* Image Uploads
* Interactive City Map
* Real-time Incident Tracking

---

## 🚓 Officer Portal

* Assigned Incident Queue
* Incident Details
* Status Updates
* Resolution Evidence Upload
* Real-time Notifications

---

## 🏛️ Admin Operations Center

* Live Incident Dashboard
* AI-Assisted Prioritization
* Department Assignment
* Officer Management
* Interactive GIS Map
* Department Performance Analytics
* Real-time Operations Feed

---

## 🤖 AI Features

Powered by **Amazon Bedrock**

* Automatic Incident Classification
* AI Incident Summarization
* Priority Prediction
* Department Recommendation
* Intelligent Dispatch Assistance

---

# ☁️ AWS Services

* Amazon Bedrock
* Amazon RDS PostgreSQL
* Amazon S3
* AWS App Runner
* Amazon CloudWatch
* AWS Secrets Manager
* Amazon Location Service

---

# 🏗 Repository Structure

```text
city-os/
│
├── apps/
│   ├── api/
│   │   ├── prisma/
│   │   ├── src/
│   │   └── Dockerfile
│   │
│   └── web/
│       ├── app/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── public/
│       └── Dockerfile
│
├── scripts/
├── .github/
├── docker/
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
└── README.md
```

---

# 🏛 Architecture

```text
                    Citizens / Officers / Administrators
                                   │
                                   ▼
                     Next.js Frontend (Vercel)
                                   │
                      HTTPS + REST + WebSockets
                                   │
                                   ▼
                      NestJS Backend (AWS App Runner)
                                   │
                             Prisma ORM
                                   │
                                   ▼
                     Amazon RDS PostgreSQL
                                   │
          ┌────────────────────────┼────────────────────────┐
          │                        │                        │
          ▼                        ▼                        ▼
   Amazon Bedrock            Amazon S3              Socket.IO
 AI Classification        Incident Images            Realtime
```

---

# 🧠 Why This Architecture?

CityOS combines modern web technologies with managed AWS services to deliver a scalable and production-ready smart city platform.

* **Next.js** provides a modern React frontend deployed on Vercel.
* **NestJS** powers a modular backend API.
* **Amazon RDS PostgreSQL** stores transactional city operations data.
* **Prisma ORM** enables type-safe database access.
* **Amazon Bedrock** performs AI-powered incident analysis.
* **Amazon S3** securely stores uploaded incident images.
* **Socket.IO** delivers real-time updates across all user roles.

---

# ⚙ Technology Stack

## Frontend

* Next.js
* React
* Tailwind CSS
* TanStack Query
* React Leaflet
* Socket.IO Client

## Backend

* NestJS
* Prisma ORM
* PostgreSQL
* Swagger/OpenAPI
* Socket.IO

## Infrastructure

* Turborepo
* pnpm
* Docker
* GitHub Actions
* AWS

## Authentication

* JWT
* Refresh Tokens
* Role-Based Access Control (RBAC)

---

# 💼 Business Value

CityOS helps municipalities and organizations reduce incident response times by combining AI-assisted classification, automated routing, and real-time operational visibility.

Potential customers include:

* City Governments
* Local Councils
* Universities
* Residential Communities
* Enterprise Campuses
* Smart City Operators

The platform is designed as a scalable SaaS solution capable of supporting multiple organizations.

---

# 🚀 Getting Started

## Install dependencies

```bash
pnpm install
```

---

## Start local infrastructure

```bash
pnpm docker:up
```

---

## Apply database migrations

Development

```bash
pnpm db:migrate
```

Production

```bash
pnpm db:deploy
```

---

## Seed the database

```bash
pnpm db:seed
```

---

## Start development

```bash
pnpm dev
```

---

## Build

```bash
pnpm build
```

---

# 🧪 Demo Accounts

| Role    | Email                                               | Password     |
| ------- | --------------------------------------------------- | ------------ |
| Admin   | [admin@cityos.local](mailto:admin@cityos.local)     | Password123! |
| Officer | [officer@cityos.local](mailto:officer@cityos.local) | Password123! |
| Citizen | [citizen@cityos.local](mailto:citizen@cityos.local) | Password123! |

---

# 📡 API Documentation

Swagger

```
http://localhost:4000/api
```

---

# 🔄 Workflow

1. Citizen reports an incident.
2. GPS coordinates and photos are captured.
3. Images are securely stored in Amazon S3.
4. Amazon Bedrock analyzes the incident.
5. AI predicts priority and recommends the responsible department.
6. Administrators assign an officer.
7. Officers resolve the incident in the field.
8. WebSockets update all connected dashboards instantly.
9. Analytics refresh in real time.

---

# 🏆 Hackathon Highlights

* AI-powered incident analysis using Amazon Bedrock
* Amazon RDS PostgreSQL cloud database
* Secure media storage with Amazon S3
* Cloud-native deployment on AWS App Runner
* Frontend deployed with Vercel
* Real-time collaboration with Socket.IO
* Interactive GIS mapping
* JWT Authentication with Refresh Tokens
* Dockerized development environment
* Production-ready Turborepo monorepo architecture

---

# 📸 Screenshots

> Add screenshots here before submission.

* Citizen Portal
* Officer Dashboard
* Admin Operations Center
* AI Incident Analysis
* Interactive City Map

---

# 📄 License

MIT
