# Financial Products Subscription Platform

## Overview

This is a full-stack web application for managing financial product subscriptions with integrated payment processing through Adumo Online. The platform allows users to browse financial products, configure subscription plans, and complete secure payment transactions. Built with React, Express, and PostgreSQL, the application emphasizes trust, security, and a professional fintech-focused user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework:** React with TypeScript
- **Routing:** Wouter (lightweight client-side routing)
- **State Management:** TanStack Query (React Query) for server state
- **Form Management:** React Hook Form with Zod validation
- **UI Components:** Radix UI primitives with shadcn/ui design system
- **Styling:** Tailwind CSS with custom design tokens

**Design Philosophy:**
The frontend follows a fintech-inspired design system (components.json, design_guidelines.md) emphasizing clarity, professionalism, and trust. The color palette uses deep professional blues, financial greens for success states, and careful typography choices (Inter/Manrope) for readability. The design references Stripe, PayPal, and Wise for best practices in payment UX.

**Key Pages:**
- Home: Product browsing and selection
- Subscribe: Multi-step subscription form with payment details
- Success/Failure: Transaction result pages with reference tracking

**Component Structure:**
The application uses a component-driven architecture with reusable UI primitives from shadcn/ui stored in `client/src/components/ui/`. Form validation is centralized using Zod schemas shared between client and server.

### Backend Architecture

**Technology Stack:**
- **Runtime:** Node.js with Express.js
- **Language:** TypeScript with ESM modules
- **Database ORM:** Drizzle ORM
- **Database:** PostgreSQL (via Neon serverless driver)
- **Authentication:** JWT tokens for payment verification
- **Session Management:** Connect-pg-simple for PostgreSQL-backed sessions

**API Design:**
RESTful API endpoints handling:
- `GET /api/products` - Retrieve available financial products
- `POST /api/initialize-payment` - Create subscription and generate Adumo payment form

**Data Flow:**
1. Client requests product list or submits subscription form
2. Server validates input using shared Zod schemas
3. For payments: server creates subscription record, generates JWT token, and returns HTML form for Adumo redirect
4. Adumo processes payment and redirects to success/failure URLs
5. Transaction references tracked for reconciliation

**Storage Strategy:**
The application uses a storage abstraction layer (IStorage interface) with in-memory implementation for development and database-backed implementation for production. This allows easy testing and migration between storage backends.

### Database Schema

**Tables:**
- **products**: Financial product catalog with pricing, features, and metadata
- **subscriptions**: Customer subscription records with payment details and status tracking

**Key Fields:**
- Products include name, description, price, currency (ZAR), features array, recommendation flag, and icon type
- Subscriptions track product relationship, frequency (DAILY/WEEKLY/MONTHLY), collection days, date ranges, customer information, merchant references, amounts, and status

**Design Decisions:**
- Uses PostgreSQL UUID generation for primary keys
- Decimal type for monetary values to ensure precision
- Text arrays for product features (flexible, queryable)
- Status field for subscription lifecycle management (pending, active, cancelled, etc.)
- Timestamps for audit trails

### External Dependencies

**Payment Gateway: Adumo Online**
- Integration Type: Virtual payment form redirect
- Environment: Staging API (https://staging-apiv3.adumoonline.com)
- Authentication: JWT tokens signed with merchant secret
- Required Credentials: ADUMO_MERCHANT_ID, ADUMO_APPLICATION_ID, ADUMO_JWT_SECRET
- Payment Flow: Server-side form generation → Client redirect → Adumo processing → Success/failure callback
- Security: JWT validation, HTML escaping for XSS prevention

**Database: Neon PostgreSQL**
- Serverless PostgreSQL platform
- Connection via @neondatabase/serverless driver
- Environment Variable: DATABASE_URL
- Migration Management: Drizzle Kit for schema migrations
- Connection pooling handled by Neon platform

**Third-Party UI Libraries:**
- Radix UI: Accessible component primitives
- Lucide React: Icon system
- React Icons: Additional icon sets (payment card logos)
- Tailwind CSS: Utility-first styling framework
- shadcn/ui: Pre-built component library following design system

**Development Tools:**
- Vite: Build tool and development server with HMR
- Replit-specific plugins: Runtime error overlay, cartographer, dev banner
- TypeScript: Type safety across client, server, and shared code
- ESBuild: Production bundling for server code

**Form Validation:**
- Zod: Schema validation shared between client and server
- @hookform/resolvers: React Hook Form integration with Zod
- drizzle-zod: Generate Zod schemas from Drizzle ORM models