# Project Structure

This project follows a component-based architecture with clear separation of concerns.

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.types.ts
│   │   ├── Button.css
│   │   ├── Button.stories.tsx
│   │   ├── Button.test.tsx
│   │   └── index.ts
│   ├── Card/
│   ├── Input/
│   └── index.ts        # Barrel export for all components
│
├── layouts/            # Layout components
│   ├── MainLayout/
│   │   ├── MainLayout.tsx
│   │   ├── MainLayout.types.ts
│   │   ├── MainLayout.css
│   │   └── index.ts
│   └── index.ts
│
├── pages/              # Page-level components
│   ├── Home/
│   │   ├── Home.tsx
│   │   └── index.ts
│   └── index.ts
│
├── hooks/              # Custom React hooks
│   ├── useLocalStorage/
│   │   ├── useLocalStorage.ts
│   │   └── index.ts
│   └── index.ts
│
├── store/              # Zustand state management stores
│   ├── useCounterStore.ts
│   └── index.ts
│
├── services/           # API services and external integrations
│   ├── api/
│   │   ├── client.ts
│   │   └── index.ts
│   └── index.ts
│
├── providers/          # React context providers
│   ├── QueryProvider.tsx
│   └── index.ts
│
├── utils/              # Utility functions
│   ├── formatDate.ts
│   └── index.ts
│
├── types/              # TypeScript type definitions
│   └── index.ts
│
├── constants/          # Application constants
│   └── index.ts
│
├── test/               # Test setup and utilities
│   └── setup.ts
│
├── assets/             # Static assets (images, fonts, etc.)
├── App.tsx             # Root component
├── main.tsx            # Application entry point
└── index.css           # Global styles with Tailwind directives
```

## Component Structure

Each component follows this structure:

```
ComponentName/
├── ComponentName.tsx      # Component implementation
├── ComponentName.types.ts # TypeScript types/interfaces
├── ComponentName.css      # Component styles (using Tailwind)
├── ComponentName.stories.tsx # Storybook stories
├── ComponentName.test.tsx    # Unit tests
└── index.ts                 # Barrel export
```

## Path Aliases

The project uses path aliases for cleaner imports:

- `@/` → `src/`

Example:
```typescript
import { Button } from '@/components';
import { useCounterStore } from '@/store';
import { formatDate } from '@/utils';
```

## Technologies

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **TanStack Query** - Server state management
- **Vitest** - Testing framework
- **Storybook** - Component documentation

## Usage Examples

### Creating a New Component

1. Create component folder: `src/components/MyComponent/`
2. Add files following the component structure above
3. Export from `src/components/index.ts`

### Using State Management

```typescript
import { useCounterStore } from '@/store';

function MyComponent() {
  const { count, increment } = useCounterStore();
  return <button onClick={increment}>{count}</button>;
}
```

### Using TanStack Query

```typescript
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/services';

function MyComponent() {
  const { data, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: () => apiClient.get('/users'),
  });
  
  if (isLoading) return <div>Loading...</div>;
  return <div>{JSON.stringify(data)}</div>;
}
```

### Running Tests

```bash
npm run test          # Run tests in watch mode
npm run test:ui       # Run tests with UI
npm run test:coverage # Run tests with coverage
```

### Running Storybook

```bash
npm run storybook     # Start Storybook dev server
npm run build-storybook # Build Storybook for production
```

