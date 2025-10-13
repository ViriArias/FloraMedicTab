# Catálogo de Plantas Medicinales de Tabasco

## Overview

This is an educational web application showcasing a catalog of 15 medicinal plants from Tabasco, Mexico. The application provides detailed information about each plant including traditional uses, preparation methods, geographic locations, and scientific validation. It features a modern, botanical-themed design with dark mode support, 3D model viewing capabilities, and an image gallery system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React Single-Page Application**
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: Shadcn UI component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system

**Design System**
- Custom color palette with dark/light mode support
- Typography using Google Fonts: Playfair Display (headings), Inter (body), Crimson Text (scientific names)
- Consistent spacing using Tailwind's spacing scale
- Component variants defined using class-variance-authority

**Key Features**
- Search functionality for filtering plants by name, scientific name, or traditional use
- Plant detail modal with tabs for different information sections
- 3D model viewer integration using Google's model-viewer
- Image gallery with lightbox functionality
- Theme toggle (light/dark mode) with localStorage persistence
- Responsive design for mobile and desktop

### Backend Architecture

**Express.js Server**
- **Runtime**: Node.js with ES modules
- **Framework**: Express with TypeScript
- **Development**: Vite middleware for HMR (Hot Module Replacement)
- **Static Assets**: Express static middleware for serving uploaded assets from `/attached_assets`

**Current Implementation**
- Memory-based storage (MemStorage class) for user data
- Placeholder CRUD interface (IStorage) designed for future database integration
- Basic user authentication schema defined but not yet implemented
- No active API routes currently registered

**Build & Deployment**
- Development: tsx for TypeScript execution with hot reload
- Production: Vite builds frontend, esbuild bundles backend
- Single build output with static frontend and Node.js server

### Data Storage Solutions

**Database Configuration**
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Provider**: Neon Database (serverless PostgreSQL)
- **Schema Location**: `/shared/schema.ts` for shared types between frontend/backend
- **Migration System**: Drizzle Kit for schema migrations in `/migrations` directory

**Current Schema**
- Users table with id, username, and password fields
- Zod schemas for validation (insertUserSchema)
- TypeScript types generated from schema

**Data Architecture Decision**
- Plant data currently stored as static TypeScript objects in `/client/src/data/plants.ts`
- Rationale: Simple catalog with no user-generated content requirements yet
- Future consideration: Move to database when user contributions or admin panel is needed

### External Dependencies

**UI & Styling**
- Radix UI: Accessible component primitives (dialogs, popovers, etc.)
- Tailwind CSS: Utility-first styling framework
- Lucide React: Icon library
- Google Fonts: Playfair Display, Inter, Crimson Text

**3D Visualization**
- @google/model-viewer: WebGL-based 3D model viewer for plant models
- Supports GLB/GLTF format files

**Database & Backend**
- Neon Database: Serverless PostgreSQL with WebSocket support
- Drizzle ORM: Type-safe database queries and schema management
- Express: Web server framework
- ws: WebSocket library for Neon database connection

**Development Tools**
- Vite: Frontend build tool and dev server
- tsx: TypeScript execution for development
- esbuild: Backend bundling for production
- Replit-specific plugins for development experience

**Form Handling**
- React Hook Form: Form state management
- Zod: Schema validation
- @hookform/resolvers: Integration between React Hook Form and Zod

**Asset Management**
- Images stored in `/attached_assets` directory
- 3D models (.glb files) stored in `/attached_assets`
- Static file serving via Express middleware