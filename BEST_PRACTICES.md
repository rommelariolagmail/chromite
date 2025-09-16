# Best Practices

This document outlines TypeScript, Angular, and development best practices for the Chromite project to ensure maintainable, performant, and accessible code.

## TypeScript Best Practices

### Type Safety
- **Use strict type checking** - Ensure `strict: true` is enabled in `tsconfig.json`
- **Prefer type inference** when the type is obvious from context
- **Avoid `any` type** - Use `unknown` when type is uncertain
- **Use union types** for values that can be one of several types
- **Leverage utility types** like `Partial<T>`, `Required<T>`, `Pick<T, K>`

```typescript
// ✅ Good - Type inference
const userName = 'john_doe'; // string inferred

// ✅ Good - Explicit typing when needed
function processUser(user: User): UserResult {
  return { id: user.id, name: user.name };
}

// ❌ Avoid
function processData(data: any): any {
  return data;
}

// ✅ Better
function processData(data: unknown): ProcessedData {
  // Type guards and validation
  if (isValidData(data)) {
    return transformData(data);
  }
  throw new Error('Invalid data');
}
```

## Angular Best Practices

### Components Architecture
- **Always use standalone components** over NgModules
- **Do NOT set `standalone: true`** inside Angular decorators (it's the default)
- **Use signals for state management** instead of traditional properties
- **Implement lazy loading** for feature routes
- **Keep components small** and focused on a single responsibility

```typescript
// ✅ Good - Standalone component with signals
@Component({
  selector: 'app-user-profile',
  template: `
    <div class="user-profile">
      <h2>{{ fullName() }}</h2>
      <p>Posts: {{ postCount() }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserProfileComponent {
  firstName = input.required<string>();
  lastName = input.required<string>();
  posts = input<Post[]>([]);

  fullName = computed(() => `${this.firstName()} ${this.lastName()}`);
  postCount = computed(() => this.posts().length);
}
```

### Modern Angular Patterns
- **Use `input()` and `output()` functions** instead of decorators
- **Use `computed()` for derived state**
- **Set `changeDetection: ChangeDetectionStrategy.OnPush`**
- **Prefer inline templates** for small components
- **Use Reactive forms** instead of Template-driven forms

```typescript
// ✅ Modern Angular component
@Component({
  selector: 'app-task-item',
  template: `
    <div [class.completed]="task().completed">
      <input
        type="checkbox"
        [checked]="task().completed"
        (change)="toggleComplete()"
      />
      <span>{{ task().title }}</span>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskItemComponent {
  task = input.required<Task>();
  taskToggled = output<Task>();

  toggleComplete() {
    this.taskToggled.emit({ ...this.task(), completed: !this.task().completed });
  }
}
```

### Host Bindings and Listeners
- **Do NOT use `@HostBinding` and `@HostListener` decorators**
- **Put host bindings inside the `host` object** of the component decorator

```typescript
// ❌ Avoid
@Component({
  selector: 'app-button'
})
export class ButtonComponent {
  @HostBinding('class.active') isActive = false;
  @HostListener('click', ['$event']) onClick(event: Event) {}
}

// ✅ Good
@Component({
  selector: 'app-button',
  host: {
    '[class.active]': 'isActive()',
    '(click)': 'handleClick($event)'
  }
})
export class ButtonComponent {
  isActive = signal(false);

  handleClick(event: Event) {
    // Handle click
  }
}
```

## State Management

### Signals Best Practices
- **Use signals for local component state**
- **Use `computed()` for derived state**
- **Keep state transformations pure and predictable**
- **Do NOT use `mutate()` on signals** - use `update()` or `set()` instead

```typescript
// ✅ Good signal usage
export class ShoppingCartComponent {
  private items = signal<CartItem[]>([]);

  // Computed derived state
  totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  itemCount = computed(() => this.items().length);

  // State updates
  addItem(item: CartItem) {
    this.items.update(current => [...current, item]);
  }

  removeItem(id: string) {
    this.items.update(current => current.filter(item => item.id !== id));
  }
}
```

## Templates Best Practices

### Modern Template Syntax
- **Keep templates simple** and avoid complex logic
- **Use native control flow** (`@if`, `@for`, `@switch`) instead of structural directives
- **Use the async pipe** to handle observables
- **Do NOT use `ngClass`** - use `class` bindings instead
- **Do NOT use `ngStyle`** - use `style` bindings instead

```typescript
@Component({
  template: `
    <!-- ✅ Good - Native control flow -->
    @if (user(); as currentUser) {
      <div class="user-info">
        <h3>{{ currentUser.name }}</h3>

        @for (post of currentUser.posts; track post.id) {
          <article
            [class.featured]="post.featured"
            [style.background-color]="post.featured ? '#f0f8ff' : 'white'"
          >
            {{ post.title }}
          </article>
        }

        @switch (currentUser.status) {
          @case ('active') {
            <span class="status-active">Active</span>
          }
          @case ('inactive') {
            <span class="status-inactive">Inactive</span>
          }
          @default {
            <span class="status-unknown">Unknown</span>
          }
        }
      </div>
    }
  `
})
export class UserDashboardComponent {
  user = signal<User | null>(null);
}
```

## Services Best Practices

### Service Design
- **Design services around single responsibility**
- **Use `providedIn: 'root'` for singleton services**
- **Use `inject()` function** instead of constructor injection
- **Return observables for async operations**
- **Implement proper error handling**

```typescript
// ✅ Good service design
@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private usersCache = signal<User[]>([]);

  // Public computed state
  users = this.usersCache.asReadonly();

  async loadUsers(): Promise<void> {
    try {
      const users = await firstValueFrom(
        this.http.get<User[]>('/api/users')
      );
      this.usersCache.set(users);
    } catch (error) {
      console.error('Failed to load users:', error);
      throw error;
    }
  }

  getUserById(id: string): Observable<User | null> {
    return this.http.get<User>(`/api/users/${id}`).pipe(
      catchError(error => {
        console.error(`Failed to load user ${id}:`, error);
        return of(null);
      })
    );
  }
}
```

## Images and Assets

### Optimized Images
- **Use `NgOptimizedImage` for all static images**
- **Note**: `NgOptimizedImage` does not work for inline base64 images

```typescript
@Component({
  template: `
    <!-- ✅ Good - Optimized image -->
    <img
      ngSrc="/assets/hero-image.jpg"
      alt="Hero image"
      width="800"
      height="600"
      priority
    />

    <!-- For base64 images, use regular img tag -->
    <img [src]="base64ImageData" alt="Profile picture" />
  `
})
export class ImageComponent {
  base64ImageData = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABA...';
}
```

## CQRS Implementation (Project Specific)

### Command and Query Handlers
- **Separate commands from queries** clearly
- **Use the MediatorService** for all CQRS operations
- **Handle errors gracefully** in handlers
- **Return typed observables**

```typescript
// ✅ Good CQRS handler
@Injectable()
export class GetWalletsHandler {
  private mediator = inject(MediatorService);

  getWallets(query: GetWalletsQuery): Observable<WalletsResult> {
    const graphqlQuery = `
      query GetWallets($includeDeleted: Boolean!) {
        wallets(includeDeleted: $includeDeleted) {
          data {
            id
            name
            balance
            currency
          }
        }
      }
    `;

    return this.mediator.sendQuery<WalletsResult>(graphqlQuery, {
      includeDeleted: query.includeDeleted
    }).pipe(
      catchError(error => {
        console.error('Failed to fetch wallets:', error);
        throw error;
      })
    );
  }
}
```

## Testing Guidelines

### Component Testing
- **Test component behavior**, not implementation details
- **Use signals in tests** appropriately
- **Mock dependencies** properly
- **Test accessibility** features

```typescript
describe('TaskItemComponent', () => {
  let component: TaskItemComponent;
  let fixture: ComponentFixture<TaskItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskItemComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskItemComponent);
    component = fixture.componentInstance;
  });

  it('should toggle task completion', () => {
    const mockTask = { id: '1', title: 'Test task', completed: false };
    fixture.componentRef.setInput('task', mockTask);

    spyOn(component.taskToggled, 'emit');

    component.toggleComplete();

    expect(component.taskToggled.emit).toHaveBeenCalledWith({
      ...mockTask,
      completed: true
    });
  });
});
```

## Performance Considerations

- **Use OnPush change detection** for all components
- **Implement lazy loading** for routes
- **Use trackBy functions** with `@for` loops
- **Minimize DOM manipulations**
- **Optimize bundle size** with tree shaking

## Accessibility

- **Use semantic HTML elements**
- **Provide proper ARIA labels**
- **Ensure keyboard navigation**
- **Test with screen readers**
- **Maintain proper color contrast**

Following these best practices will ensure the Chromite codebase remains maintainable, performant, and accessible as it grows.