# Overview

This is a full-stack automotive service business website for J&L Auto Inc, built with React frontend and Express backend. The application features a marketing website with service information, gallery, contact forms, and an admin dashboard for content management. It uses Firebase for authentication and data storage, with a PostgreSQL database configured through Drizzle ORM for potential future use.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with three main routes: Home, Admin, and Admin Dashboard
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support
- **State Management**: TanStack Query for server state and React hooks for local state
- **Forms**: React Hook Form with Zod validation schemas

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Development Setup**: Uses Vite middleware in development for hot module replacement
- **Storage Interface**: Abstract storage layer with in-memory implementation for development
- **API Structure**: RESTful endpoints prefixed with `/api` (routes not yet implemented)

## Component Structure
- **Pages**: Home (marketing site), Admin (login), AdminDashboard (content management)
- **Sections**: Navigation, Hero, About, Services, Gallery, Contact, Footer
- **Reusable Components**: UI component library in `@/components/ui/`

## Data Models
The schema defines three main entities:
- **Users**: Authentication with username/password
- **Posts**: Gallery items with title, description, and image URL
- **Contact Inquiries**: Customer contact form submissions with service requests

## Authentication & Authorization
- **Firebase Authentication**: Email/password authentication for admin access
- **Route Protection**: Admin routes require authentication
- **Session Management**: Firebase handles session persistence

## External Dependencies

### Core Technologies
- **Frontend**: React, TypeScript, Vite, Wouter (routing)
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Drizzle ORM and Neon serverless driver
- **Authentication**: Firebase Auth
- **Cloud Storage**: Firebase Firestore and Storage

### UI & Styling
- **Component Library**: Radix UI primitives via Shadcn/ui
- **Styling**: Tailwind CSS with PostCSS
- **Icons**: Lucide React, React Icons
- **Forms**: React Hook Form, Hookform Resolvers
- **Validation**: Zod with Drizzle-Zod integration

### Development Tools
- **Build Tool**: Vite with React plugin
- **Development**: TSX for TypeScript execution
- **Database**: Drizzle Kit for migrations
- **Replit Integration**: Vite plugins for error overlay and development banner

### External Services
- **Firebase**: Authentication, Firestore database, Cloud Storage
- **Database**: Neon serverless PostgreSQL (configured but not actively used)
- **Image Hosting**: Unsplash for placeholder images