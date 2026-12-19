# Contributing to Visionalign

We appreciate your interest in contributing! This guide will help you get started.

## Code Standards

### TypeScript
- **Strict Mode**: All code must be TypeScript strict mode compatible
- **No `any` types**: Use proper typing instead
- **Explicit return types**: All functions and methods must declare return types
- **Accessibility modifiers**: Use `public`, `private`, `protected` explicitly on class members

### Formatting
- Run `npm run format` before committing
- Use Prettier with the existing `.prettierrc` configuration
- Maximum line length: 100 characters (Prettier enforces this)

### Linting
- Run `npm run lint` to check for violations
- Run `npm run lint:fix` to automatically fix issues
- All ESLint violations must be fixed before committing

## Development Workflow

### 1. Create a Branch
```bash
git checkout -b feat/feature-name
# or
git checkout -b fix/bug-name
```

Branch naming convention:
- `feat/`: New features
- `fix/`: Bug fixes
- `refactor/`: Code refactoring
- `docs/`: Documentation updates
- `test/`: Test additions
- `chore/`: Build, CI/CD, dependencies

### 2. Make Changes
```bash
# Install dependencies if needed
npm install

# Run dev server
npm start

# Check code quality
npm run lint:fix
npm run format

# Run tests
npm test
```

### 3. Commit Your Changes
```bash
git commit -m "feat: add new feature"
```

Commit message format:
- Use conventional commits: `type: description`
- Keep descriptions concise and clear
- Reference issues if applicable: `fix: resolve #123`

Allowed types:
- `feat`: New feature
- `fix`: Bug fix
- `refactor`: Code refactoring
- `test`: Test additions/updates
- `docs`: Documentation changes
- `chore`: Dependencies, build, CI/CD
- `perf`: Performance improvements

### 4. Push and Create Pull Request
```bash
git push origin feat/feature-name
```

Then create a pull request on GitHub.

## Pull Request Requirements

Before submitting a PR, ensure:

- [ ] Code passes linting: `npm run lint`
- [ ] Code is formatted: `npm run format`
- [ ] All tests pass: `npm test`
- [ ] Build succeeds: `npm run build`
- [ ] No new warnings introduced
- [ ] Updated documentation if needed
- [ ] Clear PR description explaining changes

## Testing

### Unit Tests
```bash
npm test                    # Run all tests in watch mode
npm test -- --run          # Run once and exit
npm test -- file.spec.ts   # Run specific test file
npm run test:ui            # Run with Vitest UI
npm run test:coverage      # With coverage report
```

### Coverage Goals
- Services: 90%+
- Components: 80%+
- Overall: 85%+

Write tests for:
- New features
- Bug fixes
- Edge cases
- Error scenarios

## Project Structure

```
src/
├── app/
│   ├── core/services/     # Business logic
│   ├── shared/models/     # Shared types
│   ├── components/        # UI components
│   ├── app.ts             # Root component
│   └── app.config.ts      # Configuration
├── main.ts                # Entry point
└── server.ts              # SSR server
```

## Service Architecture

When creating new services:

1. **Location**: `src/app/core/services/`
2. **Naming**: `feature.service.ts`
3. **Injectable**: Use `@Injectable({ providedIn: 'root' })`
4. **State**: Use Angular Signals for reactive state
5. **Methods**: All public methods must have JSDoc comments
6. **Storage**: Use `localStorage` with provider pattern

Example:
```typescript
@Injectable({ providedIn: 'root' })
export class FeatureService {
  private readonly stateSignal = signal<State>(initialState);
  public readonly state = this.stateSignal.asReadonly();

  public addItem(item: Item): void {
    // Implementation
  }
}
```

## Component Architecture

When creating new components:

1. **Location**: `src/app/components/feature-name/`
2. **Standalone**: Use `standalone: true`
3. **Signals**: Inject services and use their signals
4. **OnPush**: Consider `ChangeDetectionStrategy.OnPush` for performance
5. **Naming**: Component class: `FeatureComponent`, File: `feature.ts`

Example:
```typescript
@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [CommonModule],
  template: `...`,
})
export class FeatureComponent {
  private readonly service = inject(FeatureService);
  public readonly data = this.service.data;
}
```

## Documentation

- Comment public APIs with JSDoc
- Keep README.md up-to-date
- Add inline comments for complex logic
- Document any breaking changes

Example JSDoc:
```typescript
/**
 * Adds a new item to the collection
 * @param item - The item to add
 * @throws {Error} If item is invalid
 */
public addItem(item: Item): void {
  // Implementation
}
```

## Questions?

- Check [README.md](./README.md) for general info
- Review existing code for patterns
- Create an issue to discuss major changes
- Reach out in pull request comments

---

**Thank you for contributing to Visionalign! 🎯**
