# Visionalign Architecture Guide

This document describes the high-level architecture and design patterns used in Visionalign.

## Overview

Visionalign follows a clean, layered architecture with clear separation of concerns:

```
┌─────────────────────────────────────┐
│      UI Layer (Components)          │
│  ├─ App (Root Orchestrator)         │
│  ├─ TodoList, TodoItem              │
│  ├─ AddTodo                         │
│  └─ WeeklyBilan                     │
└────────────────┬────────────────────┘
                 │ injects
                 ▼
┌─────────────────────────────────────┐
│    Service Layer (Business Logic)   │
│  ├─ TaskService                     │
│  └─ VisionService                   │
└────────────────┬────────────────────┘
                 │ manages
                 ▼
┌─────────────────────────────────────┐
│   Data & State Management           │
│  ├─ Angular Signals                 │
│  ├─ Computed Properties             │
│  └─ localStorage Persistence        │
└─────────────────────────────────────┘
```

## Service Layer

### TaskService

**Responsibility**: Manage all task-related operations and state.

```typescript
// State Management
private readonly tasksSignal = signal<Task[]>([]);
public readonly tasks = this.tasksSignal.asReadonly();

// Computed Statistics
public readonly totalTasks: Signal<number>
public readonly completedTasks: Signal<number>
public readonly completionRate: Signal<number>
public readonly totalFocus: Signal<number>
public readonly averageFocus: Signal<number>
public readonly performanceEmoji: Signal<string>

// CRUD Operations
addTask(input: CreateTaskInput): void
toggleTask(id: number): void
deleteTask(id: number): void
updateTask(id: number, partial: Partial<Task>): void
getTask(id: number): Task | undefined
getStatistics(): TaskStatistics
clearAllTasks(): void
```

**Storage**: `localStorage.getItem('visionalign_tasks')`

**Key Features**:
- Automatic localStorage persistence via `effect()`
- Computed statistics updated reactively
- Read-only signal exposure to prevent external mutations
- Complete CRUD interface

### VisionService

**Responsibility**: Manage user visions (long-term and short-term).

```typescript
// State Management
private readonly visionLTSignal = signal<string>('');
private readonly visionCTSignal = signal<string>('');

public readonly visionLT = this.visionLTSignal.asReadonly();
public readonly visionCT = this.visionCTSignal.asReadonly();

// Operations
setVisionLT(vision: string): void
setVisionCT(vision: string): void
areBothVisionsFilled(): boolean
getVisions(): Vision
clearVisions(): void
```

**Storage**: 
- `localStorage.getItem('visionalign_visionLT')`
- `localStorage.getItem('visionalign_visionCT')`

**Key Features**:
- Minimum 5 characters validation
- Automatic sync to localStorage
- Read-only signal exposure

## State Management with Angular Signals

### Why Signals?

Angular Signals provide:
- **Reactive**: Automatic updates cascade through computed properties
- **Performance**: Fine-grained change detection
- **Type Safety**: Full TypeScript support
- **Simplicity**: Less boilerplate than RxJS for simple state

### Signal Pattern Used

```typescript
// 1. Private mutable signal for internal changes
private readonly stateSignal = signal<State>(initialState);

// 2. Public read-only signal exposed to consumers
public readonly state = this.stateSignal.asReadonly();

// 3. Computed derived properties
public readonly derived = computed(() => {
  return transform(this.state());
});

// 4. Automatic persistence via effect
private syncToStorage(): void {
  effect(() => {
    localStorage.setItem('key', JSON.stringify(this.state()));
  });
}
```

**Benefits**:
- Consumers cannot mutate state directly
- Changes flow through services
- Computed properties stay in sync automatically
- localStorage updates happen reactively

## Component Architecture

### Root Component (App)

The App component serves as an orchestrator:

```typescript
export class App {
  // 1. Inject services
  private readonly taskService = inject(TaskService);
  private readonly visionService = inject(VisionService);

  // 2. Expose service signals directly
  public readonly tasks = this.taskService.tasks;
  public readonly totalFocus = this.taskService.totalFocus;

  // 3. Create derived computed properties
  public readonly visionsRemplies = computed(() => 
    this.visionService.areBothVisionsFilled()
  );

  // 4. Delegate operations to services
  public addNewTask(data: { text: string; focus: number }): void {
    this.taskService.addTask(data);
  }
}
```

**Key Principles**:
- Thin orchestration layer (not business logic)
- All operations delegate to services
- Template directly binds to service signals

### UI Components

Stateless presentation components:

```typescript
@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule]
})
export class TodoItemComponent {
  @Input() public todo!: Task;
  @Output() public toggle = new EventEmitter<void>();
  @Output() public remove = new EventEmitter<void>();

  public onToggle(): void {
    this.toggle.emit();
  }
}
```

**Characteristics**:
- Pure functions from inputs to outputs
- No service dependencies
- Standalone components
- Simple event emitters for communication

## Data Flow

### Adding a Task

```
User Types in Template
    ▼
AddTodoComponent emits (add)
    ▼
App.addNewTask() receives event
    ▼
App calls TaskService.addTask()
    ▼
TaskService updates tasksSignal
    ▼
Effect detects change
    ▼
localStorage automatically updates
    ▼
Computed properties recalculate
    ▼
App template re-renders via Signals
    ▼
Todo appears in TodoListComponent
```

### Loading Data on Startup

```
App initializes
    ▼
TaskService constructor called
    ▼
initializeFromStorage() runs
    ▼
localStorage data parsed and loaded
    ▼
tasksSignal.set() updates state
    ▼
Services are ready for injection
    ▼
Components receive initialized signals
```

## Type System

### Core Types

```typescript
// Task model
interface Task {
  id: number;
  text: string;
  focus: number;
  done: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Input for creating tasks
interface CreateTaskInput {
  text: string;
  focus: number;
}

// Aggregated statistics
interface TaskStatistics {
  total: number;
  completed: number;
  completionRate: number;
  totalFocus: number;
  averageFocus: number;
}

// Vision data
interface Vision {
  short: string;
  long: string;
}
```

**Type Safety**:
- No `any` types allowed (ESLint enforces)
- All data structures explicitly typed
- Component inputs/outputs typed
- Service methods have return types

## Code Quality Standards

### ESLint Configuration

Applied rules:
- `@typescript-eslint/no-explicit-any`: Strict typing
- `@typescript-eslint/explicit-member-accessibility`: Public/private/protected required
- `@typescript-eslint/no-unused-vars`: Clean code
- `eqeqeq`: Strict equality
- `no-console`: Limited console usage
- `curly`: Always use braces

### Prettier Formatting

- 100 character line length
- Semicolons required
- Single quotes for strings
- 2-space indentation

### Testing Strategy

```
Unit Tests (Service level)
├─ TaskService methods (addTask, toggleTask, etc.)
├─ Computed properties (completionRate, etc.)
├─ localStorage persistence
└─ Error cases

Integration Tests (Component level)
├─ App orchestration
├─ Service injection
└─ Signal propagation
```

## Deployment Architecture

### Build Process

```
npm run build
    ▼
Angular compiler (esbuild)
    ▼
Type checking
    ▼
Tree-shaking & minification
    ▼
dist/todo-app/
    ├─ browser/     (Client bundle)
    └─ server/      (SSR bundle)
```

### SSR (Server-Side Rendering)

- Express server in `src/server.ts`
- Pre-renders initial HTML on server
- Improves SEO and First Contentful Paint
- Uses `isPlatformBrowser()` to detect environment

### Vercel Deployment

- Automatic deployment on push to `main`
- Uses Edge Functions for optimal performance
- Environment variables from GitHub Secrets
- CI/CD via GitHub Actions

---

## Performance Considerations

### Change Detection

- Angular Signals: Fine-grained tracking
- OnPush strategy: When applicable
- Computed: Only recalculate if dependencies change

### Bundle Size

- Tree-shaking unused code
- Lazy loading routes when needed
- Minimal dependencies (Angular, Tailwind only)

### Runtime Performance

- localStorage caching
- Signal memoization
- Avoid unnecessary computed recalculations

## Future Improvements

Potential enhancements:

1. **State Management**: Consider NgRx for complex state
2. **API Integration**: Backend persistence instead of localStorage
3. **Testing**: Increase coverage to 90%+
4. **Accessibility**: WCAG AA compliance audit
5. **PWA**: Offline support and app installation
6. **Analytics**: Track user behavior and usage patterns
7. **Internationalization**: Multi-language support

---

**Last Updated**: December 2026
