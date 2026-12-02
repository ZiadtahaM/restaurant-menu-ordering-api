# Restaurant Menu Ordering API

## Live Demo

https://restaurant-menu-ordering-api.vercel.app/menu (API; seeded menu data)

A REST API for managing restaurant menus and customer orders.

## What it does
This application provides endpoints to query available menu items and place new orders. It connects to a PostgreSQL database using Prisma ORM to persist menu and order data.

## Tech
- Node.js
- Express
- TypeScript
- PostgreSQL
- Prisma

## Architecture
```mermaid
flowchart TD
    A[Client] -->|HTTP POST/GET| B[Express server]
    B -->|Prisma queries| C[(PostgreSQL database)]
```

## Getting started
```bash
npm install
npx prisma generate
npm run dev
```
