# DCMS - Driver Certification Management System

A comprehensive system for managing driver certification processes for the Island Traffic Authority Jamaica (ITA).

## System Overview

DCMS is a cloud-native application running on a local network with four distinct portals:

1. **Client Portal** - Public portal for driver candidates
2. **Driver Assessment Portal** - Administrative portal for processing applications
3. **Test Kiosk Portal** - For conducting driver tests
4. **Suspension Manager Portal** - For managing license suspensions

## Features

- Role-based access control with JWT authentication and MFA
- Document verification workflow
- Medical certification tracking
- License application processing
- Test engine with randomized questions
- Suspension and reinstatement management
- Comprehensive audit logging

## Technical Stack

- **Backend**: NestJS with TypeScript, Prisma ORM, PostgreSQL, Redis
- **Frontend**: React with Vite (4 separate builds)
- **Storage**: MinIO (S3-compatible)
- **Authentication**: JWT (RS256) + MFA (TOTP)
- **Deployment**: Docker Compose

## Getting Started

1. Clone the repository
2. Copy the environment file:
   ```
   cp .env.example .env
   ```
3. Start the application:
   ```
   docker compose up --build
   ```

## Access URLs

- **Client Portal**: http://localhost:3000
- **Admin Portal**: http://localhost:3001
- **Kiosk Portal**: http://localhost:3002
- **Suspension Portal**: http://localhost:3003

## Default Users

The system is seeded with the following users:

- **Admin**: admin@ita.gov.jm / admin123
- **DAO**: dao@ita.gov.jm / dao123
- **Examiner**: examiner@ita.gov.jm / examiner123
- **Suspension Officer**: suspension@ita.gov.jm / suspension123

## License Ladder & Rules

| Licence / Upgrade | Min Age | Prerequisite | Medical | Waiting | Override |
|---|---|---|---|---|---|
| Provisional (Learner) | 17 | None | MC1 | — | Manager/Admin |
| Class A (Motorcycle) | 17 | None | MC1 | — | Manager/Admin |
| Class B (≤ 7000 kg personal) | 17 | Provisional ≥ 6 m | MC1 | 6 m | Manager/Admin |
| Class C (≤ 7000 kg commercial) | 18 | Class B issued | MC2 | **0 m** | Manager/Admin |
| Class C (> 7000 kg) | 18 | Class B ≥ 36 m | MC2 | 36 m | Manager/Admin |
| All Class C upgrades | 18 | Valid Class B/C | MC2 | — | Manager/Admin |