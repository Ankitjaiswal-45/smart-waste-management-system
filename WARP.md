# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

The Smart Waste Management System is a futuristic, AI-powered frontend application built with Next.js 14 and React 18. It interfaces with IoT-enabled smart dustbins to provide real-time monitoring and management of urban waste segregation. The system features advanced AI-powered waste classification, predictive analytics, gamification, and global scalability capabilities.

## Architecture & Tech Stack

### Core Framework
- **Next.js 14** with App Router for SSR/SSG capabilities
- **React 18** with TypeScript for type-safe development
- **Tailwind CSS** with custom eco-friendly theme colors and animations
- **Node.js 18+** runtime requirement

### Key Dependencies
- **State Management**: Zustand for lightweight state management, React Query for server state
- **Real-time Communication**: Socket.io client for IoT device connectivity
- **Data Visualization**: Recharts, Chart.js with react-chartjs-2, D3.js for custom visualizations
- **Maps**: Mapbox GL JS with react-map-gl for interactive dustbin location mapping
- **UI Components**: Shadcn/ui built on Radix UI primitives, Framer Motion for animations
- **Forms**: React Hook Form with Zod validation
- **Testing**: Jest + React Testing Library, Cypress for e2e, Playwright for cross-browser

### Project Structure
The codebase follows a modular Next.js structure with TypeScript path aliases:
```
smart-waste-management-system/
├── src/                    # Main source code (via @/* alias)
│   ├── components/         # Reusable UI components (@/components/*)
│   ├── pages/             # Page components and routing (@/pages/*)  
│   ├── hooks/             # Custom React hooks (@/hooks/*)
│   ├── services/          # API services and integrations (@/services/*)
│   ├── store/             # State management (@/store/*)
│   ├── utils/             # Utility functions (@/utils/*)
│   └── types/             # TypeScript type definitions (@/types/*)
├── components/            # Legacy component location (being migrated to src/)
├── pages/                # Legacy pages (being migrated to src/)
├── public/               # Static assets
├── styles/               # Global styles and themes (@/styles/*)
├── assets/               # Images, icons, and media (@/assets/*)
├── documentation/        # Technical documentation
├── mobile-app/          # React Native mobile app (separate)
└── web-dashboard/       # Admin dashboard (separate)
```

## Development Commands

### Essential Commands
```bash
# Install dependencies (requires Node.js 18+ and npm 9+)
npm install

# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check without emitting files
npm run type-check
```

### Code Quality & Formatting
```bash
# Run ESLint for code quality
npm run lint

# Format code with Prettier
npm run format

# Set up Git hooks (run once after clone)
npm run prepare
```

### Testing Commands
```bash
# Run unit tests with Jest
npm test

# Run tests in watch mode during development
npm run test:watch

# Generate test coverage report
npm run test:coverage

# Open Cypress for interactive e2e testing
npm run e2e

# Run e2e tests headlessly (CI/CD)
npm run e2e:headless
```

### Single Test Execution
```bash
# Run a specific test file
npm test -- path/to/test.test.ts

# Run tests matching a pattern
npm test -- --testNamePattern="component name"

# Run a specific Cypress test
npx cypress run --spec "cypress/e2e/specific-test.cy.ts"
```

## Environment Configuration

The project uses extensive environment variables for configuration. Copy `.env.example` to `.env.local` for development:

### Required Environment Variables
```bash
# API endpoints
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=ws://localhost:3002
IOT_API_URL=http://localhost:3003
ANALYTICS_API_URL=http://localhost:3004

# Mapbox for interactive maps
MAPBOX_ACCESS_TOKEN=your_mapbox_access_token_here
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_public_mapbox_access_token_here

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here
JWT_SECRET=your_jwt_secret_here
```

### Feature Flags
```bash
# Control feature availability
ENABLE_AR_FEATURES=false
ENABLE_BLOCKCHAIN=false
ENABLE_AI_CLASSIFICATION=true
ENABLE_GAMIFICATION=true
```

## Architecture Patterns

### Component Architecture
The system uses a layered component architecture:
- **Base UI Components** (`components/ui/`): Shadcn/ui primitives
- **Layout Components** (`components/layout/`): Page structure components  
- **Feature Components** (`components/dashboard/`, `components/charts/`, `components/maps/`): Domain-specific components
- **Page Components** (`src/pages/`): Top-level route components

### State Management Strategy
- **Zustand Stores**: Application state (user preferences, UI state)
- **React Query**: Server state, caching, and synchronization with IoT APIs
- **Local Storage**: Persistent user settings and offline data
- **Real-time Updates**: Socket.io for live dustbin status updates

### Data Flow Pattern
```
IoT Devices → Backend API → WebSocket Server → Frontend Client
     ↓              ↓              ↓              ↓
Sensor Data → Database → Real-time Updates → UI Updates
```

## Custom Design System

### Eco-Friendly Theme Colors
The application uses custom colors defined in Tailwind config:
```css
eco: {
  500: '#22c55e',  /* Primary green */
  600: '#16a34a',  /* Darker green */
}

waste: {
  organic: '#22c55e',     /* Green for organic waste */
  recyclable: '#3b82f6',  /* Blue for recyclable */
  hazardous: '#ef4444',   /* Red for hazardous */
  general: '#6b7280',     /* Gray for general waste */
}

status: {
  empty: '#10b981',      /* Green - Empty dustbin */
  partial: '#f59e0b',    /* Yellow - Partial */
  full: '#ef4444',       /* Red - Full */
  overflow: '#dc2626',   /* Dark Red - Overflow */
  offline: '#6b7280',    /* Gray - Offline */
}
```

### Typography
- **Primary Font**: Inter for clean, readable text
- **Eco Font**: Poppins for friendly, approachable messaging
- **Font Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

## API Integration Patterns

### RESTful API Structure
- Standard CRUD operations for dustbin management
- Real-time WebSocket connections for live updates
- GraphQL planned for future efficient data fetching

### Authentication Flow
- JWT tokens for secure user authentication
- Role-based access control (citizens vs authorities)
- OAuth integration for social login capabilities

## Performance Considerations

### Next.js Optimizations
- App Router for improved performance and SEO
- Image optimization with Next.js Image component
- Code splitting and lazy loading for reduced bundle size
- Static generation where possible

### Real-time Data Handling
- Efficient WebSocket connection management
- Optimistic updates with rollback capability
- Debounced inputs to reduce API calls
- Intelligent caching with React Query

## Development Workflow

### Git Workflow
- Husky Git hooks ensure code quality before commits
- Lint-staged runs Prettier and ESLint on staged files
- TypeScript strict mode ensures type safety

### Routing Structure
- App Router with file-based routing
- Automatic redirects: `/admin` → `/dashboard/admin`, `/citizen` → `/dashboard/citizen`
- API routes proxy to backend services via rewrites

### Mock Data Support
For development without backend services:
```bash
USE_MOCK_DATA=true
MOCK_USER_COUNT=1000
MOCK_DUSTBIN_COUNT=500
```

## IoT Integration

### Real-time Device Communication
- WebSocket connections for live sensor data
- Configurable update intervals (default 30 seconds)
- Offline detection and recovery mechanisms
- Emergency alert system for hazardous waste detection

### Data Processing
- AI-powered waste classification with confidence scoring
- Predictive analytics for collection optimization
- Environmental impact tracking and carbon footprint calculation

## Global Deployment Features

### Internationalization
- Multi-language support (en, hi, es, fr, ar, zh)
- Cultural adaptations for different regions
- Timezone-aware scheduling and reporting

### Scalability Architecture
- Modular deployment from pilot to city-wide
- Cloud-native architecture for unlimited scaling
- Edge computing support for reduced latency
- Federated learning for privacy-preserving AI improvement

## Advanced Features

### Gamification System
- EcoPoints reward system with dynamic calculation
- Community challenges and leaderboards
- Achievement badges and social sharing
- Corporate partnership integration for real-world rewards

### AI and Machine Learning
- Computer vision for waste type recognition
- Predictive maintenance scheduling
- Route optimization algorithms
- Pattern recognition for behavioral analysis

### Environmental Impact Tracking
- Real-time carbon footprint calculation
- Landfill diversion metrics
- Recycling efficiency monitoring
- UN SDG alignment and reporting

## Security & Privacy

### Security Headers
Configured in next.config.js:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin

### Data Privacy
- GDPR compliance for international deployment
- End-to-end encryption for user data
- Role-based access control
- Audit trails for all system actions

## Troubleshooting

### Common Development Issues
- **Module Resolution**: Ensure TypeScript path aliases are correctly configured in tsconfig.json
- **Mapbox Issues**: Verify access tokens and add domains to next.config.js images array
- **WebSocket Connection**: Check NEXT_PUBLIC_SOCKET_URL environment variable
- **Build Failures**: Run `npm run type-check` to identify TypeScript errors

### Performance Monitoring
- Web Vitals monitoring enabled by default
- Sentry integration for error tracking
- Performance audits in CI/CD pipeline
