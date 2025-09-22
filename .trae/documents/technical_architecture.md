# React Native ES6 Showcase App - Technical Architecture Document

## 1. Architecture Design

```mermaid
graph TD
  A[User Device] --> B[React Native App]
  B --> C[Expo SDK]
  C --> D[Native Platform APIs]
  B --> E[AsyncStorage]
  B --> F[External APIs]

  subgraph "Frontend Layer"
    B
    G[Navigation Stack]
    H[Component Library]
    I[State Management]
  end

  subgraph "Platform Layer"
    C
    D
  end

  subgraph "Data Layer"
    E
    F
  end
```

## 2. Technology Description

- **Frontend**: React Native@0.72 + Expo SDK@49 + TypeScript@5.1
- **Navigation**: @react-navigation/native@6 + @react-navigation/stack@6
- **Styling**: React Native StyleSheet + @expo/vector-icons
- **State Management**: React Context API + React Hooks
- **Storage**: @react-native-async-storage/async-storage
- **Development**: Expo CLI + Metro bundler
- **Platform Support**: iOS, Android, Web (Expo Web)

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| /home | Home screen with welcome message and navigation menu |
| /components | Component gallery showcasing React Native components |
| /es6-features | ES6 features demonstration with interactive examples |
| /data-management | Async operations and state management demos |
| /settings | App settings and user preferences |
| /component-detail/:id | Detailed view of specific React Native component |
| /es6-detail/:feature | Detailed view of specific ES6 feature with code examples |

## 4. API Definitions

### 4.1 Core API

**Mock Data Service**
```typescript
// GET /api/users - Fetch user data for async demo
interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
}

// GET /api/posts - Fetch posts for list components
interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}
```

**Local Storage API**
```typescript
// AsyncStorage operations for settings persistence
interface AppSettings {
  theme: 'light' | 'dark';
  notifications: boolean;
  language: string;
}

// Methods
storeSettings(settings: AppSettings): Promise<void>
getSettings(): Promise<AppSettings | null>
clearSettings(): Promise<void>
```

## 5. Server Architecture Diagram

```mermaid
graph TD
  A[React Native App] --> B[Expo Runtime]
  B --> C[Platform Bridge]
  C --> D[iOS Native]
  C --> E[Android Native]
  C --> F[Web Browser]

  subgraph "App Layer"
    G[Screen Components]
    H[Reusable Components]
    I[Hooks & Context]
    J[Utils & Services]
  end

  A --> G
  G --> H
  H --> I
  I --> J
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
  APP_STATE {
    string theme
    boolean isLoading
    object user
    array posts
    object settings
  }
  
  USER {
    number id PK
    string name
    string email
    string avatar
  }
  
  POST {
    number id PK
    string title
    string content
    string author
    string createdAt
  }
  
  SETTINGS {
    string theme
    boolean notifications
    string language
  }
  
  COMPONENT_DEMO {
    string id PK
    string name
    string description
    string category
    object props
  }
  
  ES6_FEATURE {
    string id PK
    string name
    string description
    string codeExample
    string category
  }
```

### 6.2 Data Definition Language

**TypeScript Interfaces**

```typescript
// Core App State
interface AppState {
  theme: 'light' | 'dark';
  isLoading: boolean;
  user: User | null;
  posts: Post[];
  settings: AppSettings;
}

// User Interface
interface User {
  id: number;
  name: string;
  email: string;
  avatar: string;
}

// Post Interface
interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

// Settings Interface
interface AppSettings {
  theme: 'light' | 'dark';
  notifications: boolean;
  language: string;
}

// Component Demo Interface
interface ComponentDemo {
  id: string;
  name: string;
  description: string;
  category: 'basic' | 'input' | 'list' | 'layout' | 'interactive';
  props: Record<string, any>;
}

// ES6 Feature Interface
interface ES6Feature {
  id: string;
  name: string;
  description: string;
  codeExample: string;
  category: 'syntax' | 'arrays' | 'objects' | 'async' | 'strings';
}
```

**Mock Data Initialization**

```typescript
// Initial mock data for demonstrations
const MOCK_USERS: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://via.placeholder.com/100'
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    avatar: 'https://via.placeholder.com/100'
  }
];

const MOCK_POSTS: Post[] = [
  {
    id: 1,
    title: 'React Native Best Practices',
    content: 'Learn about the best practices for React Native development...',
    author: 'John Doe',
    createdAt: '2024-01-15T10:00:00Z'
  }
];

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  notifications: true,
  language: 'en'
};
```