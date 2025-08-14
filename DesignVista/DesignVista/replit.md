# Overview

This is a full-stack TypeScript web application built with React and Express that serves as a personal portfolio website for a DevOps Engineer. The application showcases professional experience, projects, skills, and contact information through a modern, responsive interface. The project is structured as a monorepo with separate client and server directories, featuring a professional landing page with sections for hero content, about information, project showcases, skills display, and contact details.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system variables and responsive design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation schemas

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API structure with route registration system
- **Development**: Hot reload setup with Vite middleware integration
- **Storage**: Abstract storage interface with in-memory implementation (MemStorage class)
- **Database ORM**: Drizzle ORM configured for PostgreSQL with schema definitions

## Build and Development
- **Build System**: Vite for frontend bundling, esbuild for server compilation
- **Development**: Integrated development server with HMR and error overlay
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Package Management**: npm with lockfile for consistent dependencies

## Styling and Design System
- **CSS Framework**: Tailwind CSS with PostCSS processing
- **Component Library**: shadcn/ui with consistent design tokens
- **Theming**: CSS custom properties for light/dark mode support
- **Typography**: Custom font stack with Google Fonts integration
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

# External Dependencies

## Database and ORM
- **Drizzle ORM**: PostgreSQL database integration with type-safe queries
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Database Migrations**: Drizzle Kit for schema management and migrations

## UI and Styling
- **Radix UI**: Comprehensive set of accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: External font hosting for typography

## Development Tools
- **Vite**: Fast build tool with HMR and plugin ecosystem
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins and runtime error handling

## Validation and Forms
- **Zod**: Schema validation library for type-safe data parsing
- **React Hook Form**: Performant form library with validation integration
- **Drizzle Zod**: Integration between Drizzle ORM and Zod for schema validation

## Utility Libraries
- **TanStack Query**: Server state management and caching
- **Date-fns**: Date manipulation and formatting utilities
- **clsx**: Conditional CSS class concatenation
- **class-variance-authority**: Type-safe CSS class variants