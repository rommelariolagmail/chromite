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

This project follows **Clean Architecture** principles with **CQRS pattern**, creating clear separation of concerns and maintainable code structure.

### CQRS Implementation
- **Commands**: Mutations for data modification (Create, Update, Delete operations)
- **Queries**: Read operations for data retrieval (Get, List operations)
- **Handlers**: Process commands and queries, contain business logic
- **Mediator**: Central service coordinating CQRS operations via GraphQL

### Front-End Developer Guide: Project Structure

#### 🗂️ Complete Directory Structure
```
src/
├── app/
│   ├── application/              # 🧠 Business Logic Layer (CQRS)
│   │   ├── commands/            # ✍️  Write operations (Create/Update/Delete)
│   │   │   ├── delete-wallet.command.ts
│   │   │   ├── update-wallet.command.ts
│   │   │   └── upsert-wallet.command.ts
│   │   ├── queries/             # 📖 Read operations (Get/List)
│   │   │   └── get-wallet.query.ts
│   │   ├── handlers/            # ⚙️  Business logic processors
│   │   │   ├── delete-wallet.handler.ts
│   │   │   ├── get-wallets.handler.ts
│   │   │   ├── update-wallet.handler.ts
│   │   │   └── upsert-wallet.handler.ts
│   │   └── services/            # 🔄 Application services
│   │       └── mediator.service.ts  # CQRS mediator with GraphQL
│   │
│   ├── domain/                   # 🏗️  Core Business Domain
│   │   ├── entities/            # 📦 Domain models (business objects)
│   │   │   └── Wallet.ts
│   │   └── interfaces/          # 📋 Contracts and abstractions
│   │       └── IWallet.ts
│   │
│   └── presentation/             # 🎨 UI Layer (Angular Components)
│       ├── layout/              # 🖼️  App shell and navigation
│       │   ├── component/       # Layout building blocks
│       │   │   ├── app.layout.ts        # Main layout wrapper
│       │   │   ├── app.topbar.ts        # Header/navigation bar
│       │   │   ├── app.sidebar.ts       # Side navigation menu
│       │   │   ├── app.menu.ts          # Menu logic
│       │   │   ├── app.menuitem.ts      # Individual menu items
│       │   │   ├── app.footer.ts        # Footer component
│       │   │   ├── app.configurator.ts  # Theme configurator
│       │   │   └── app.floatingconfigurator.ts
│       │   └── service/         # Layout-specific services
│       │       └── layout.service.ts
│       │
│       └── pages/               # 📄 Feature pages and components
│           ├── auth/            # 🔐 Authentication pages
│           │   ├── access.ts
│           │   ├── error.ts
│           │   ├── login.ts
│           │   └── auth.routes.ts
│           │
│           ├── dashboard/       # 📊 Dashboard and widgets
│           │   ├── dashboard.ts
│           │   └── components/  # Dashboard widgets
│           │       ├── statswidget.ts
│           │       ├── revenuestreamwidget.ts
│           │       ├── recentsaleswidget.ts
│           │       ├── notificationswidget.ts
│           │       └── bestsellingwidget.ts
│           │
│           ├── crud/            # 🛠️  CRUD operations demo
│           │   ├── crud.ts      # Main CRUD component
│           │   └── crud.html    # Template file
│           │
│           ├── uikit/           # 🎛️  UI component demonstrations
│           │   ├── buttondemo.ts
│           │   ├── formlayoutdemo.ts
│           │   ├── inputdemo.ts
│           │   ├── tabledemo.ts
│           │   ├── chartdemo.ts
│           │   ├── panelsdemo.ts
│           │   ├── overlaydemo.ts
│           │   ├── menudemo.ts
│           │   ├── messagesdemo.ts
│           │   ├── miscdemo.ts
│           │   ├── filedemo.ts
│           │   ├── listdemo.ts
│           │   ├── treedemo.ts
│           │   ├── mediademo.ts
│           │   ├── timelinedemo.ts
│           │   └── uikit.routes.ts
│           │
│           ├── service/         # 📡 Shared presentation services
│           │   ├── customer.service.ts
│           │   ├── product.service.ts
│           │   ├── photo.service.ts
│           │   ├── country.service.ts
│           │   ├── node.service.ts
│           │   └── icon.service.ts
│           │
│           ├── pages.routes.ts  # Feature routing
│           ├── notfound/        # 404 error page
│           └── empty/           # Placeholder page
│
├── assets/                      # 🎭 Static assets and styling
│   ├── styles.scss             # Global styles entry point
│   ├── tailwind.css            # TailwindCSS utilities
│   ├── code.scss               # Code highlighting styles
│   ├── fyb.scss                # Custom theme styles
│   ├── layout/                 # Layout-specific styles
│   │   ├── layout.scss         # Main layout styles
│   │   ├── _core.scss          # Core layout foundations
│   │   ├── _menu.scss          # Navigation menu styles
│   │   ├── _topbar.scss        # Header/topbar styles
│   │   ├── _footer.scss        # Footer styles
│   │   ├── _main.scss          # Main content area
│   │   ├── _mixins.scss        # SCSS mixins and utilities
│   │   ├── _typography.scss    # Typography definitions
│   │   ├── _utils.scss         # Utility classes
│   │   ├── _responsive.scss    # Responsive breakpoints
│   │   ├── _preloading.scss    # Loading states
│   │   └── variables/          # Theme variables
│   │       ├── _common.scss    # Shared variables
│   │       ├── _light.scss     # Light theme variables
│   │       └── _dark.scss      # Dark theme variables
│   └── flags/                  # Country flag assets
│       ├── flags.scss
│       └── flags_responsive.png
│
├── main.ts                     # 🚀 Application bootstrap
├── index.html                  # 📄 Root HTML template
└── ...configuration files
```

#### 🎯 Key Concepts for Front-End Developers

**1. CQRS Pattern in Practice:**
```typescript
// ✅ Query Example - Reading data
export class GetWalletsHandler {
  getWallets(query: GetWalletsQuery): Observable<Wallet[]> {
    return this.mediator.sendQuery(graphqlQuery, variables);
  }
}

// ✅ Command Example - Writing data
export class UpdateWalletHandler {
  updateWallet(command: UpdateWalletCommand): Observable<Wallet> {
    return this.mediator.sendCommand(graphqlMutation, variables);
  }
}
```

**2. Component Structure:**
```typescript
// ✅ Modern Angular 20+ Component
@Component({
  selector: 'app-wallet-list',
  template: `
    @if (wallets().length > 0) {
      @for (wallet of wallets(); track wallet.id) {
        <div class="wallet-card">{{ wallet.name }}</div>
      }
    } @else {
      <p>No wallets found</p>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WalletListComponent {
  wallets = signal<Wallet[]>([]);

  constructor(private handler: GetWalletsHandler) {}
}
```

**3. Data Flow Architecture:**
```
UI Component → Handler → Mediator → GraphQL → Backend
     ↓              ↓         ↓          ↓
  User Action → Command → Apollo Client → API
```

**4. Styling Architecture:**
- **Global Styles**: `src/assets/styles.scss` (entry point)
- **Component Styles**: Scoped SCSS files alongside components
- **Layout Styles**: `src/assets/layout/` (shell styling)
- **Utilities**: TailwindCSS for rapid prototyping
- **Theming**: PrimeNG Aura theme with dark/light mode support

**5. Routing Strategy:**
- **Lazy Loading**: Feature modules loaded on demand
- **Nested Routes**: Layout wrapper with child routes
- **Route Guards**: Authentication and authorization
- **Route Configuration**: Centralized in `*.routes.ts` files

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
