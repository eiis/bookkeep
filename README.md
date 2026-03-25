# Bookkeeping App

A full-stack personal bookkeeping application with a React Native mobile app, NestJS backend, and Vue 3 admin panel.

## Architecture

```
MySQL (Docker, port 3308)
  └── NestJS Backend (port 3000)
        ├── Admin Panel - Vue 3 + Naive UI (port 5173)
        └── Mobile App - React Native (port 8081)
              └── Android Emulator (emulator-5554)
```

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Mobile   | React Native, TypeScript            |
| Admin    | Vue 3, Naive UI, Vite, vue-i18n     |
| Backend  | NestJS, TypeORM, JWT, Passport      |
| Database | MySQL 8 (Docker)                    |

## Project Structure

```
packages/
  ├── mobile/    # React Native mobile app
  ├── admin/     # Vue 3 admin panel
  └── backend/   # NestJS REST API
```

## Prerequisites

- Node.js >= 20
- Docker & Docker Compose
- Android SDK (for mobile development)

## Quick Start

```bash
# Install dependencies
npm install

# Start MySQL
docker-compose up -d

# Start backend (port 3000)
npm run backend:dev

# Start admin panel (port 5173)
cd packages/admin && npm run dev

# Start mobile Metro bundler (port 8081)
cd packages/mobile && npx react-native start
```

## API Endpoints

| Module        | Endpoint                          | Method |
|---------------|-----------------------------------|--------|
| Auth          | `/api/v1/auth/register`           | POST   |
|               | `/api/v1/auth/login`              | POST   |
|               | `/api/v1/auth/profile`            | GET    |
| Users         | `/api/v1/users/profile`           | PATCH  |
|               | `/api/v1/users/password`          | PATCH  |
| Categories    | `/api/v1/categories`              | GET    |
|               | `/api/v1/categories`              | POST   |
|               | `/api/v1/categories/:id`          | PATCH  |
|               | `/api/v1/categories/:id`          | DELETE |
| Transactions  | `/api/v1/transactions`            | GET    |
|               | `/api/v1/transactions`            | POST   |
|               | `/api/v1/transactions/:id`        | PATCH  |
|               | `/api/v1/transactions/:id`        | DELETE |
| Statistics    | `/api/v1/statistics/monthly`      | GET    |
|               | `/api/v1/statistics/category`     | GET    |
|               | `/api/v1/statistics/trend`        | GET    |
| Admin         | `/api/v1/admin/dashboard`         | GET    |
|               | `/api/v1/admin/users`             | GET    |
|               | `/api/v1/admin/users/:id`         | GET    |
|               | `/api/v1/admin/transactions`      | GET    |
|               | `/api/v1/admin/categories`        | GET    |
|               | `/api/v1/admin/transactions/:id`  | DELETE |
|               | `/api/v1/admin/categories/:id`    | PATCH  |
|               | `/api/v1/admin/categories/:id`    | DELETE |

## Admin Panel

The admin panel supports **Chinese / English** internationalization (i18n). Toggle the language via the button in the top-right header.

## License

MIT
