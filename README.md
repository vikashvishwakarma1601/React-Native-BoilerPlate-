# BoilerPlate - React Native App Template

> A clean and minimal boilerplate for React Native applications

This is a simple boilerplate template created by **Vikash Vishwakarma** for
starting new React Native projects with Expo.

## Getting Started

```bash
yarn install
yarn start
```

To build for different platforms:

```bash
yarn build:ios:sim # build for ios simulator
yarn build:ios:device # build for ios device
yarn build:ios:prod # build for ios production
yarn build:android:sim # build for android simulator
yarn build:android:device # build for android device
yarn build:android:prod # build for android production
```

## Code Quality & Formatting

This boilerplate includes comprehensive code quality tools and automated
formatting:

### ESLint Configuration

- **Import Order**: Automatically organizes imports with proper grouping and
  spacing
- **Absolute Imports**: Enforces use of `@/` prefix for internal imports
- **React Best Practices**: Prevents common React/React Native anti-patterns
- **TypeScript Support**: Full TypeScript linting with strict rules

### Prettier Configuration

- **Print Width**: 80 characters
- **Single Quotes**: Consistent quote style
- **Semicolons**: Disabled for cleaner code
- **Trailing Commas**: Always enabled for better diffs
- **Bracket Spacing**: Enabled for readability

### Import Organization

Imports are automatically organized in this order:

1. **React** imports (first)
2. **React Native** imports
3. **Expo** imports
4. **External libraries** (alphabetically)
5. **Internal imports** with `@/` prefix (alphabetically)

### Git Hooks

- **Pre-commit**: Automatically formats and fixes linting issues
- **Pre-push**: Runs full linting and TypeScript checks
- **Blocking**: Prevents commits with major linting errors

### IDE Integration

- **VS Code**: Configured for auto-formatting on save
- **Real-time Linting**: Shows warnings and errors as you type
- **Auto-fix**: Automatically fixes many issues on save

### Available Scripts

```bash
npm run lint          # Fix linting issues automatically
npm run lint:check     # Check for linting issues
npm run format         # Format all files with Prettier
npm run format:check   # Check if files are formatted correctly
npm run compile        # Run TypeScript compilation check
```

## Context Management

This boilerplate includes comprehensive context management patterns and
examples:

### Context Templates

- **Simple State Context**: For basic state management with `useState`
- **Complex State Context**: For advanced state management with `useReducer`
- **Template File**: Copy-paste template for creating new contexts

### Available Context Examples

- **UserContext**: Simple authentication state management
- **ExampleContext**: Complex state with async operations and reducer pattern

### Context Usage Patterns

#### 1. Simple State Context (useState)

```typescript
// For basic state that doesn't need complex logic
const [state, setState] = useState(initialState)

const actions = {
  updateValue: (value: string) => {
    setState((prev) => ({ ...prev, value }))
  },
}
```

#### 2. Complex State Context (useReducer)

```typescript
// For complex state with multiple actions and async operations
const [state, dispatch] = useReducer(reducer, initialState)

const actions = {
  fetchData: async () => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const data = await api.getData()
      dispatch({ type: 'SET_DATA', payload: data })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message })
    }
  },
}
```

### Provider Setup

```typescript
// Wrap your app with context providers
export function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <ExampleProvider>
          <YourAppContent />
        </ExampleProvider>
      </UserProvider>
    </ThemeProvider>
  )
}
```

### Using Contexts in Components

```typescript
import { useUser } from '@/context/UserContext'

function MyComponent() {
  const { state, actions } = useUser()

  return (
    <View>
      <Text>{state.isLoggedIn ? 'Welcome!' : 'Please login'}</Text>
      <Button onPress={actions.login} title="Login" />
    </View>
  )
}
```

### Context Best Practices

- **Provider Order**: Theme → Auth → Feature → Navigation
- **Error Boundaries**: Wrap providers with error boundaries
- **Type Safety**: Always define proper TypeScript interfaces
- **Custom Hooks**: Create custom hooks for context consumption
- **Performance**: Use `useMemo` for expensive computations in providers

### `./assets` directory

This directory is designed to organize and store various assets, making it easy
for you to manage and use them in your application. The assets are further
categorized into subdirectories, including `icons` and `images`:

```tree
assets
├── icons
└── images
```

**icons** This is where your icon assets will live. These icons can be used for
buttons, navigation elements, or any other UI components. The recommended format
for icons is PNG, but other formats can be used as well.

**images** This is where your images will live, such as background images,
logos, or any other graphics. You can use various formats such as PNG, JPEG, or
GIF for your images.

How to use your `icon` or `image` assets:

```typescript
import { Image } from 'react-native';

const MyComponent = () => {
  return (
    <Image source={require('assets/images/my_image.png')} />
  );
};
```

## Styling Conventions

This boilerplate follows consistent styling patterns inspired by the Udhari app:

### Style Naming

- All style objects use the `$` prefix (e.g., `$container`, `$title`, `$button`)
- Styles are defined as `ThemedStyle<ViewStyle>` or `ThemedStyle<TextStyle>`
- Use the `themed()` function to apply styles: `style={themed($container)}`

### Example Usage

```typescript
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

function MyComponent() {
  const { themed } = useAppTheme()

  return (
    <View style={themed($container)}>
      <Text style={themed($title)}>Hello World</Text>
    </View>
  )
}

const $container: ThemedStyle<ViewStyle> = ({ colors, spacing }) => ({
  backgroundColor: colors.background,
  padding: spacing.lg,
})

const $title: ThemedStyle<TextStyle> = ({ colors, typography }) => ({
  color: colors.text,
  fontSize: 18,
  fontFamily: typography.primary.medium,
})
```

### Theme Access

The theme provides access to:

- `colors` - Color palette (background, text, primary, etc.)
- `spacing` - Consistent spacing values (xs, sm, md, lg, xl)
- `typography` - Font families and weights
- `radii` - Border radius values
- `timing` - Animation timing values

## Project Structure

```
app/
├── components/     # Reusable UI components
├── screens/       # Screen components
├── navigators/    # Navigation configuration
├── theme/         # Theme and styling
├── utils/         # Utility functions
└── services/      # API and external services
```

## Author

**Vikash Vishwakarma**

## License

This project is open source and available under the [MIT License](LICENSE).
