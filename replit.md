# E.L.F. Christmas Lighting Business Website

## Overview

A comprehensive business website for E.L.F. Christmas Lighting, a Seattle-based premium Christmas light installation service. The application provides a complete online presence with service information, portfolio gallery, customer reviews, and quote request functionality with automated email notifications. Built as a full-stack application with modern React frontend and Express backend, designed to convert visitors into customers through professional presentation and streamlined quote collection.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and component reusability
- **Build System**: Vite for fast development and optimized production builds
- **UI Framework**: Shadcn/UI with Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom design system matching Christmas/holiday branding
- **State Management**: TanStack Query for server state and form handling with React Hook Form
- **Component Structure**: Modular section-based components (Hero, Services, Gallery, Reviews, Quote form)

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type consistency
- **API Design**: RESTful API structure with /api prefix routing
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations
- **Email Notifications**: SendGrid integration for instant lead notifications to leads@elfschristmaslighting.com
- **Development Tools**: Hot reload with Vite integration for seamless full-stack development

### Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured for production (Neon Database)
- **Development Storage**: In-memory storage implementation for rapid development
- **Schema Management**: Centralized schema definitions in shared directory with Zod validation

### Authentication and Authorization
- **Session Management**: Connect-pg-simple for PostgreSQL-backed sessions
- **User Schema**: Basic user authentication structure with username/password
- **Security**: Prepared for secure session handling and user management

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL for production data storage
- **Connection**: @neondatabase/serverless for optimized serverless connections

### UI and Design System
- **Shadcn/UI**: Complete component library built on Radix UI primitives
- **Radix UI**: Accessible, unstyled UI components for dialogs, forms, navigation
- **Lucide React**: Consistent icon system throughout the application
- **Google Fonts**: Custom typography with Playfair Display, Inter, and Dancing Script

### Development and Build Tools
- **Vite**: Fast build tool with HMR and optimized bundling
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **ESBuild**: Fast JavaScript bundler for server-side code
- **TypeScript**: Full-stack type safety and development experience

### Form and Data Handling
- **React Hook Form**: Performant form state management with validation
- **Hookform Resolvers**: Integration between React Hook Form and Zod validation
- **TanStack Query**: Server state management, caching, and synchronization
- **Date-fns**: Date manipulation and formatting utilities

### Email Services
- **SendGrid**: Email notification system for quote requests
- **From Address**: leads@elfschristmaslighting.com (verified sender)
- **Notifications**: Formatted HTML and plain text emails with customer details
- **Quote Data**: Name, contact info, budget, preferences, uploaded photos

### Asset Management
- **Static Assets**: Organized image assets in attached_assets directory
- **Image Optimization**: Vite-based asset processing and optimization
- **Christmas Theming**: Custom holiday-themed imagery and design elements
- **File Uploads**: Property photos uploaded via quote form, stored in uploads directory

## Quote Request Workflow

When a customer submits a quote request:
1. **Form Validation**: Client-side and server-side validation of all required fields
2. **Database Storage**: Quote saved to PostgreSQL database with unique ID
3. **Email Notification**: Automated SendGrid email sent to leads@elfschristmaslighting.com
4. **Customer Experience**: Success message displayed, form reset for next customer

The system ensures reliable lead capture with database backup even if email delivery fails.