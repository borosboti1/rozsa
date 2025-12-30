# Rozsa Restaurant Ordering System

A modern, full-stack restaurant ordering website built with Next.js, TypeScript, and PostgreSQL.

## Features

- **Modern UI**: Clean design with white, black, and #1FCCAF color scheme
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion animations
- **User Authentication**: Registration and login
- **Shopping Cart**: Real-time cart updates
- **Order Management**: Complete checkout flow
- **Admin Panel**: Manage products, categories, and orders
- **Self-hosted Database**: PostgreSQL with full data ownership

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Forms**: React Hook Form

## Setup Instructions

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd rozsa
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/rozsa_db"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. Set up the database:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. Create admin user (optional):
   ```bash
   npx prisma studio
   ```
   Or manually insert into database.

6. Run the development server:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000)

## Deployment

### Database Setup

1. Create a PostgreSQL database on your hosting provider
2. Update `DATABASE_URL` in environment variables
3. Run migrations:
   ```bash
   npx prisma migrate deploy
   ```

### Environment Variables

Set these in your hosting environment:
- `DATABASE_URL`: Your PostgreSQL connection string
- `NEXTAUTH_SECRET`: Random secret key
- `NEXTAUTH_URL`: Your production URL

### Build and Deploy

1. Build the application:
   ```bash
   npm run build
   ```

2. Deploy to your hosting provider (Vercel, Netlify, etc.)

## Admin Setup

1. Register a user account
2. Manually update the user's role to "admin" in the database:
   ```sql
   UPDATE "User" SET role = 'admin' WHERE email = 'your-admin-email@example.com';
   ```

## Usage

- **Customers**: Browse menu, add to cart, checkout, track orders
- **Admins**: Access `/admin` to manage products, categories, and orders

## Data Ownership

All data (users, products, orders) is stored in your PostgreSQL database. You have full control and ownership of all data.

## Support

The system is designed to be self-contained. After setup, no external dependencies or developer intervention required.
