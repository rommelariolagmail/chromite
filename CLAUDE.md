# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Primary Commands:**
- `pnpm start` or `ng serve --host=127.0.0.1` - Start development server on port 52279
- `pnpm run build` or `ng build` - Build the application
- `pnpm test` or `ng test` - Run unit tests with Karma/Jasmine
- `pnpm run lint` - Run ESLint on TypeScript files
- `pnpm run format` - Format code with Prettier
- `pnpm run watch` - Build and watch for changes in development mode

**Package Manager:**
- This project uses `pnpm` as the package manager (note pnpm-lock.yaml file)
- Uses pnpm overrides for specific dependency versions

## Architecture

This is an Angular 20+ application implementing a **CQRS (Command Query Responsibility Segregation)** pattern with **Clean Architecture** principles.

### Directory Structure:
```
src/app/
├── application/          # Application layer (CQRS)
│   ├── commands/        # Command objects
│   ├── queries/         # Query objects
│   ├── handlers/        # Command/Query handlers
│   └── services/        # Application services (mediator)
├── domain/              # Domain layer
│   ├── entities/        # Domain entities
│   └── interfaces/      # Domain contracts
└── presentation/        # Presentation layer
    ├── layout/          # Layout components (topbar, sidebar, etc.)
    ├── pages/           # Page components and routes
    └── services/        # Presentation services
```

### Key Architectural Patterns:

**CQRS Implementation:**
- `MediatorService` acts as the CQRS mediator using Apollo GraphQL
- Commands are mutations (`sendCommand()`)
- Queries are GraphQL queries (`sendQuery()`)
- Handlers process commands/queries and return observables

**GraphQL Integration:**
- Apollo Client configured in `app.config.ts`
- Backend endpoint: `https://localhost:7102/graphql/`
- Custom header: `X-Brand-Code: brandA`
- All data operations go through the mediator service

**UI Framework:**
- PrimeNG for UI components with Aura theme
- TailwindCSS for utility styling
- SCSS for component styles
- Theme switching support (`.app-dark` selector)

**Routing:**
- Lazy-loaded modules for `uikit`, `pages`, and `auth` routes
- Default layout with nested routing
- AppLayout component wraps main application routes

### Development Notes:

**Components:**
- Non-standalone components by default (schematics configured)
- SCSS as default style language
- Components follow presentation/pages structure

**Testing:**
- Karma + Jasmine test framework
- Test files use `.spec.ts` extension
- Background test task configured in VS Code

**Build Configuration:**
- Production bundle size limits: 500kB warning, 1MB error
- Component style limits: 4kB warning, 8kB error
- Source maps enabled in development mode
- Assets served from `public/` directory

**TypeScript:**
- Multiple tsconfig files for different contexts (app, spec)
- Strict type checking enabled
- Angular compiler optimizations

## GraphQL Backend Integration

The application expects a GraphQL backend running on `https://localhost:7102/graphql/` with support for wallet CRUD operations. The mediator service handles all GraphQL communication using Apollo Client.