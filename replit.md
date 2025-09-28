# Trivia Battle Game

## Overview

This is a real-time multiplayer trivia battle game built with React, TypeScript, and Express. Players join rooms, answer trivia questions to earn charges, and use those charges to attack opponents who answered incorrectly. The game features a gaming-inspired dark theme with health bars, animated attacks, and competitive gameplay mechanics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development
- **Styling**: Tailwind CSS with a custom gaming-focused design system featuring dark mode primary colors
- **UI Components**: Radix UI primitives with shadcn/ui components for consistent, accessible interface elements
- **State Management**: React hooks for local state, TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Build Tool**: Vite with hot module replacement and development tooling

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful endpoints with JSON responses, prefixed with `/api`
- **Development**: Hot reload with Vite integration for seamless full-stack development

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database queries
- **Schema**: Zod integration for runtime validation and type inference
- **Migrations**: Drizzle Kit for database schema management
- **Storage Interface**: Abstracted storage layer supporting both in-memory (development) and PostgreSQL (production)

### Game Architecture
- **Game States**: Multi-phase game flow (lobby → question → attacking → results → ended)
- **Real-time Features**: Prepared for WebSocket integration for live game updates
- **Player Management**: Health/charge system with elimination mechanics
- **Animation System**: CSS keyframe animations for battle effects (tomato throws, fart clouds, hit effects)

### Design System
- **Color Palette**: Gaming-focused dark theme with vibrant accent colors (green for health, red for damage, orange for charges)
- **Typography**: Inter for UI text, Orbitron for gaming displays and scores
- **Component Library**: Consistent spacing using Tailwind's 4-based scale, hover/active states for interactivity
- **Responsive Design**: Mobile-first approach with grid layouts for player cards

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Hook Form with Zod resolvers
- **Database**: Neon PostgreSQL serverless database with connection pooling
- **ORM**: Drizzle ORM with PostgreSQL driver and Zod schema validation
- **HTTP Client**: TanStack Query for server state management and caching

### UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **Styling**: Tailwind CSS with PostCSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts (Inter, Orbitron) loaded via CDN

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Replit Integration**: Vite plugins for error overlays, cartographer, and dev banner
- **Session Storage**: connect-pg-simple for PostgreSQL-backed Express sessions
- **Utilities**: date-fns for date manipulation, clsx and class-variance-authority for conditional styling

### Game-Specific Features
- **Animations**: CSS-based battle animations with keyframes
- **Carousel**: Embla Carousel React for potential UI carousels
- **Command Interface**: cmdk for potential command palette functionality
- **Toast Notifications**: Radix UI Toast for user feedback