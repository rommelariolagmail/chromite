# Chromite

An Angular 20+ application implementing CQRS (Command Query Responsibility Segregation) pattern with Clean Architecture principles, featuring GraphQL integration and PrimeNG UI components.

## Prerequisites

- **Node.js** (v18+ recommended)
- **pnpm** package manager
- **.NET SDK** (for Visual Studio development)
- **Angular CLI** (`npm install -g @angular/cli`)

## IDE Setup

### Visual Studio Code / Cursor

1. **Install Recommended Extensions:**
   ```bash
   code --install-extension angular.ng-template
   code --install-extension esbenp.prettier-vscode
   code --install-extension ms-vscode.vscode-typescript-next
   code --install-extension bradlc.vscode-tailwindcss
   ```

2. **Configure Workspace Settings:**
   - Open the project in VS Code/Cursor
   - The `.vscode/` folder contains pre-configured tasks and launch configurations
   - ESLint and Prettier are configured for automatic formatting

3. **Development Tasks:**
   - Use `Ctrl+Shift+P` → "Tasks: Run Task" to access:
     - `npm: start` - Start development server
     - `npm: test` - Run unit tests

### Visual Studio (Windows)

1. **Open Solution:**
   - Open `chromite.sln` in Visual Studio 2022+
   - Ensure the JavaScript/TypeScript workload is installed

2. **Project Configuration:**
   - The project uses `Microsoft.VisualStudio.JavaScript.Sdk`
   - Startup command is configured as `pnpm start`
   - Build output folder: `dist\chromite\browser\`

3. **Development:**
   - Press `F5` or click "Start" to run the development server
   - IntelliSense is available for TypeScript and Angular components
   - Jasmine test framework is configured for unit testing

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd chromite
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Start development server:**
   ```bash
   pnpm start
   # or
   npm start
   ```

4. **Access the application:**
   - Frontend: http://127.0.0.1:52279
   - Ensure GraphQL backend is running on https://localhost:7102/graphql/

## Development Commands

| Command | Description |
|---------|-------------|
| `pnpm start` | Start development server |
| `pnpm build` | Build for production |
| `pnpm test` | Run unit tests |
| `pnpm run lint` | Run ESLint |
| `pnpm run format` | Format code with Prettier |
| `pnpm run watch` | Build and watch for changes |

## Architecture Overview

### CQRS Implementation
- **Commands**: Mutations for data modification
- **Queries**: Read operations for data retrieval
- **Handlers**: Process commands and queries
- **Mediator**: Central service for CQRS operations

### Directory Structure
```
src/app/
├── application/          # Application layer (CQRS)
│   ├── commands/        # Command objects
│   ├── queries/         # Query objects
│   ├── handlers/        # Command/Query handlers
│   └── services/        # Application services
├── domain/              # Domain layer
│   ├── entities/        # Domain entities
│   └── interfaces/      # Domain contracts
└── presentation/        # Presentation layer
    ├── layout/          # Layout components
    └── pages/           # Page components
```

### Technology Stack
- **Frontend**: Angular 20, PrimeNG, TailwindCSS
- **State Management**: CQRS with GraphQL
- **HTTP Client**: Apollo GraphQL
- **Testing**: Karma + Jasmine
- **Build Tools**: Angular CLI, ESLint, Prettier

## GraphQL Backend

The application expects a GraphQL backend running on:
- **Endpoint**: `https://localhost:7102/graphql/`
- **Headers**: `X-Brand-Code: brandA`

Ensure your backend is running before starting the frontend development server.
