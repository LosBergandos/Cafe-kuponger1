# Overview

This is a full-stack TypeScript application for managing café coupons in a Swedish school café system. The app allows users to create accounts for students/staff and track their lunch and coffee coupon usage. It's built with a React frontend using shadcn/ui components and an Express.js backend with PostgreSQL database integration through Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript and Vite for fast development and building
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design tokens and a warm café-themed color scheme
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Framework**: Express.js with TypeScript for the REST API server
- **Database Layer**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful endpoints for user management and coupon operations
- **Development**: Hot reload with Vite middleware integration in development mode

### Data Storage
- **Database**: PostgreSQL with Neon serverless driver for cloud deployment
- **Schema**: Simple user table with ID, name, and coupon counters (lunch/coffee)
- **Migrations**: Drizzle Kit for database schema management and migrations
- **Fallback**: In-memory storage implementation for development/testing scenarios

### Key Design Decisions
- **Monorepo Structure**: Shared schema types between client and server for consistency
- **Type Safety**: End-to-end TypeScript with Zod schemas for runtime validation
- **Component Architecture**: Modular UI components with clear separation of concerns
- **Error Handling**: Comprehensive error boundaries and user-friendly error messages
- **Accessibility**: Built-in accessibility features through Radix UI components

## External Dependencies

### Database & ORM
- **PostgreSQL**: Primary database with Neon serverless hosting
- **Drizzle ORM**: Type-safe database operations and schema management
- **Drizzle Kit**: Database migration and schema generation tools

### UI & Styling
- **shadcn/ui**: Pre-built component library with Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Radix UI**: Accessible, unstyled UI primitives for complex components
- **Class Variance Authority**: Type-safe component variant management

### Development Tools
- **Vite**: Fast build tool and development server with HMR
- **TypeScript**: Static typing for both frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds
- **TSX**: TypeScript execution for development server

### Runtime Libraries
- **TanStack Query**: Server state management and data fetching
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation and type inference
- **Wouter**: Lightweight routing library
- **Date-fns**: Date manipulation utilities