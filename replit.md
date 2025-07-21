# EasySnack - Campus Snack Ordering System

## Overview

EasySnack is a full-stack web application that allows students to order snacks remotely from campus vending machines, eliminating the need to wait in queues. The system features a modern React frontend with a Node.js/Express backend, integrated authentication via Replit Auth, and a comprehensive product and order management system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a monorepo structure with clear separation between client and server code:

**Frontend Architecture:**
- React with TypeScript using Vite as the build tool
- Component-based architecture using shadcn/ui components
- State management through React Context (CartProvider) and TanStack Query for server state
- Routing handled by Wouter (lightweight React router)
- Styling with Tailwind CSS using CSS variables for theming

**Backend Architecture:**
- Express.js server with TypeScript
- RESTful API design with clear route separation
- Middleware-based request handling with logging and error handling
- Session-based authentication using Replit's OpenID Connect

**Database Layer:**
- PostgreSQL database with Drizzle ORM for type-safe database operations
- Neon serverless database integration
- Schema-first approach with Zod validation

## Key Components

**Authentication System:**
- Replit Auth integration using OpenID Connect
- Session-based authentication with PostgreSQL session storage
- Protected routes with middleware-based authorization
- Admin role management for privileged operations

**Product Management:**
- Full CRUD operations for products
- Category-based organization (boissons, snacks, confiseries, etc.)
- Stock management with low-stock warnings
- Image support with fallback handling

**Shopping Cart System:**
- Client-side cart state management with localStorage persistence
- Real-time cart updates and quantity management
- Stock validation before order creation
- Sidebar-based cart interface

**Order Management:**
- Order creation with multiple items support
- Order history tracking for users
- Status management (pending, confirmed, ready, completed, cancelled)
- Admin dashboard for order oversight

**UI Components:**
- Comprehensive component library based on Radix UI primitives
- Consistent design system with CSS custom properties
- Responsive design with mobile-first approach
- Toast notifications and loading states

## Data Flow

1. **User Authentication:** Users authenticate via Replit Auth, creating/updating user records in PostgreSQL
2. **Product Browsing:** Products are fetched from the database and displayed with real-time stock information
3. **Cart Management:** Items are added to cart (stored in localStorage) with stock validation
4. **Order Creation:** Cart contents are submitted to create orders, updating product stock levels
5. **Order Tracking:** Users can view order history and status updates
6. **Admin Management:** Admins can manage products, view all orders, and update order statuses

## External Dependencies

**Authentication:**
- Replit Auth (OpenID Connect) for user authentication
- connect-pg-simple for session storage in PostgreSQL

**Database:**
- Neon serverless PostgreSQL for production database
- Drizzle ORM with drizzle-kit for migrations and schema management

**UI Framework:**
- React with TypeScript
- shadcn/ui component library built on Radix UI
- Tailwind CSS for styling
- Lucide React for icons

**State Management:**
- TanStack Query for server state management
- React Context for cart state
- Wouter for client-side routing

## Deployment Strategy

**Development Setup:**
- Vite dev server for frontend with HMR
- tsx for running TypeScript server code directly
- Environment variable configuration for database and auth

**Production Build:**
- Frontend built with Vite and served as static files
- Backend compiled with esbuild for Node.js runtime
- Database migrations handled via drizzle-kit
- Session storage in PostgreSQL for scalability

**Environment Configuration:**
- DATABASE_URL for PostgreSQL connection
- REPL_ID for Replit Auth integration
- SESSION_SECRET for session security
- NODE_ENV for environment-specific behavior

The application is designed for deployment on Replit with automatic environment provisioning, but can be adapted for other platforms with minimal configuration changes.