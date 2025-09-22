# ES6 Features Documentation

⚡ **Comprehensive guide to ES6 features demonstrated in the React Native showcase app**

## 🎯 Overview

This document provides in-depth explanations, practical examples, and best practices for each ES6 (ECMAScript 2015+) feature implemented in the React Native ES6 Showcase app.

---

## 1. 🔄 Destructuring Assignment

**Purpose**: Extract values from arrays or properties from objects into distinct variables

### Object Destructuring

**Basic Syntax**:
```javascript
const { property1, property2 } = object;
```

**Real-world Examples from the App**:

```javascript
// Context destructuring in components
const HomeScreen = ({ navigation }) => {
  // Destructuring from useAppContext hook
  const { theme, user, setUser, isLoading } = useAppContext();
  
  // Destructuring with default values
  const { name = 'Guest', email = 'No email' } = user || {};
  
  // Nested destructuring
  const { preferences: { notifications = true } = {} } = user || {};
  
  return (
    <View>
      <Text>Welcome, {name}!</Text>
      <Text>Theme: {theme}</Text>
    </View>
  );
};
```

**Advanced Object Destructuring**:
```javascript
// Renaming variables during destructuring
const { theme: currentTheme, user: currentUser } = useAppContext();

// Destructuring function parameters
const createUser = ({ name, email, age = 18 }) => {
  return {
    id: Date.now(),
    name,
    email,
    age,
    createdAt: new Date().toISOString()
  };
};

// Destructuring with computed property names
const key = 'userPreferences';
const { [key]: preferences } = appState;

// Rest operator in object destructuring
const { id, ...userWithoutId } = user;
```

### Array Destructuring

**Basic Syntax**:
```javascript
const [first, second, third] = array;
```

**Examples from the App**:

```javascript
// React hooks destructuring
const [isVisible, setIsVisible] = useState(false);
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);

// Multiple state variables
const [formData, setFormData] = useState({
  email: '',
  password: ''
});

// Array destructuring with default values
const [first = 'Default', second = 'Value'] = someArray;

// Skipping elements
const [, , third] = ['first', 'second', 'third'];

// Swapping variables
let a = 1, b = 2;
[a, b] = [b, a]; // Now a = 2, b = 1

// Destructuring function return values
const getCoordinates = () => [10, 20];
const [x, y] = getCoordinates();
```

**Advanced Array Destructuring**:
```javascript
// Rest operator in arrays
const [head, ...tail] = [1, 2, 3, 4, 5];
// head = 1, tail = [2, 3, 4, 5]

// Nested array destructuring
const matrix = [[1, 2], [3, 4]];
const [[a, b], [c, d]] = matrix;

// Destructuring in function parameters
const processCoordinates = ([x, y, z = 0]) => {
  return { x, y, z };
};
```

**Best Practices**:
- Use destructuring to make code more readable
- Provide default values to prevent undefined errors
- Use meaningful variable names
- Don't over-destructure; sometimes direct property access is clearer

---

## 2. 📦 Spread Operator (...)

**Purpose**: Expand iterables (arrays, objects) or collect multiple elements

### Object Spread

**Basic Syntax**:
```javascript
const newObject = { ...existingObject, newProperty: 'value' };
```

**Examples from the App**:

```javascript
// State updates with spread operator
const updateSettings = (newSettings) => {
  setSettings(prevSettings => ({
    ...prevSettings,  // Keep existing settings
    ...newSettings    // Override with new values
  }));
};

// Merging user data
const updateUser = (updates) => {
  const updatedUser = {
    ...currentUser,
    ...updates,
    lastModified: new Date().toISOString()
  };
  setUser(updatedUser);
};

// Creating new objects without mutation
const addUserPreference = (user, key, value) => {
  return {
    ...user,
    preferences: {
      ...user.preferences,
      [key]: value
    }
  };
};

// Conditional spreading
const createApiRequest = (data, includeAuth = false) => {
  return {
    ...data,
    timestamp: Date.now(),
    ...(includeAuth && { authorization: getAuthToken() })
  };
};
```

### Array Spread

**Examples from the App**:

```javascript
// Adding items to arrays
const addPost = (newPost) => {
  setPosts(prevPosts => [...prevPosts, newPost]);
};

// Prepending items
const addToTop = (newItem) => {
  setItems(prevItems => [newItem, ...prevItems]);
};

// Combining arrays
const allItems = [...fruits, ...vegetables, ...grains];

// Copying arrays (shallow copy)
const itemsCopy = [...originalItems];

// Converting NodeList to Array
const elements = [...document.querySelectorAll('.item')];

// Function arguments
const numbers = [1, 2, 3, 4, 5];
const max = Math.max(...numbers);
const min = Math.min(...numbers);
```

### Function Parameters (Rest)

**Examples from the App**:

```javascript
// Collecting function arguments
const logMessages = (...messages) => {
  messages.forEach(message => {
    console.log(`[${new Date().toISOString()}] ${message}`);
  });
};

// Usage
logMessages('User logged in', 'Session started', 'Data loaded');

// Rest parameters with other parameters
const processData = (operation, ...data) => {
  switch (operation) {
    case 'sum':
      return data.reduce((sum, num) => sum + num, 0);
    case 'multiply':
      return data.reduce((product, num) => product * num, 1);
    default:
      return data;
  }
};

// Destructuring with rest
const { id, name, ...otherProps } = user;
const [first, second, ...remaining] = items;
```

**Advanced Spread Usage**:

```javascript
// Deep cloning (shallow levels)
const cloneUser = (user) => {
  return {
    ...user,
    preferences: { ...user.preferences },
    settings: { ...user.settings }
  };
};

// Spread in JSX props
const UserCard = (props) => {
  const { user, ...cardProps } = props;
  
  return (
    <View {...cardProps}>
      <Text>{user.name}</Text>
      <Text>{user.email}</Text>
    </View>
  );
};

// Conditional array spreading
const createMenuItems = (isAdmin) => {
  return [
    { title: 'Home', route: 'Home' },
    { title: 'Profile', route: 'Profile' },
    ...(isAdmin ? [{ title: 'Admin', route: 'Admin' }] : [])
  ];
};
```

**Best Practices**:
- Use spread for immutable updates
- Be careful with deep objects (spread is shallow)
- Use rest parameters for flexible function signatures
- Prefer spread over Object.assign() for readability

---

## 3. 📝 Template Literals

**Purpose**: String interpolation with embedded expressions and multi-line strings

**Basic Syntax**:
```javascript
const string = `Hello, ${name}! Today is ${new Date().toDateString()}.`;
```

### String Interpolation

**Examples from the App**:

```javascript
// Dynamic greetings
const createGreeting = (name, timeOfDay) => {
  const greetings = {
    morning: 'Good morning',
    afternoon: 'Good afternoon',
    evening: 'Good evening'
  };
  
  return `${greetings[timeOfDay] || 'Hello'}, ${name}! Welcome to React Native.`;
};

// Status messages
const getStatusMessage = (user, isOnline) => {
  return `${user.name} is currently ${isOnline ? 'online' : 'offline'}.`;
};

// Dynamic URLs
const createApiUrl = (endpoint, params = {}) => {
  const baseUrl = 'https://api.example.com';
  const queryString = Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');
  
  return `${baseUrl}/${endpoint}${queryString ? `?${queryString}` : ''}`;
};

// Conditional content
const createNotification = (count) => {
  return `You have ${count} ${count === 1 ? 'notification' : 'notifications'}.`;
};
```

### Multi-line Strings

**Examples from the App**:

```javascript
// Multi-line descriptions
const appDescription = `
  React Native ES6 Showcase
  
  This application demonstrates:
  • Modern JavaScript (ES6+) features
  • React Native component usage
  • Cross-platform development
  • Best practices and patterns
  
  Built with ❤️ for learning
`;

// SQL-like queries (if using a query builder)
const query = `
  SELECT users.name, users.email, profiles.avatar
  FROM users
  JOIN profiles ON users.id = profiles.user_id
  WHERE users.active = true
  ORDER BY users.created_at DESC
`;

// HTML-like templates
const emailTemplate = `
  <div style="font-family: Arial, sans-serif;">
    <h1>Welcome, ${userName}!</h1>
    <p>Thank you for joining our app.</p>
    <p>Your account has been created successfully.</p>
  </div>
`;
```

### Tagged Template Literals

**Advanced Examples**:

```javascript
// Custom formatting function
const currency = (strings, ...values) => {
  return strings.reduce((result, string, i) => {
    const value = values[i];
    const formattedValue = typeof value === 'number' 
      ? `$${value.toFixed(2)}` 
      : value;
    return result + string + (formattedValue || '');
  }, '');
};

// Usage
const price = 29.99;
const tax = 2.40;
const message = currency`Total: ${price} + tax: ${tax} = ${price + tax}`;
// Result: "Total: $29.99 + tax: $2.40 = $32.39"

// Styling helper
const css = (strings, ...values) => {
  return strings.reduce((result, string, i) => {
    return result + string + (values[i] || '');
  }, '');
};

const primaryColor = '#007AFF';
const buttonStyle = css`
  background-color: ${primaryColor};
  border-radius: 8px;
  padding: 16px;
  color: white;
`;
```

### Expression Evaluation

**Examples from the App**:

```javascript
// Mathematical expressions
const progress = `Progress: ${Math.round((completed / total) * 100)}%`;

// Function calls
const timestamp = `Last updated: ${new Date().toLocaleString()}`;

// Conditional expressions
const status = `Status: ${isLoading ? 'Loading...' : 'Ready'}`;

// Array operations
const summary = `Found ${results.length} result${results.length !== 1 ? 's' : ''}`;

// Object property access
const userInfo = `${user.firstName} ${user.lastName} (${user.email})`;

// Complex expressions
const timeAgo = `${Math.floor((Date.now() - post.createdAt) / (1000 * 60))} minutes ago`;
```

**Best Practices**:
- Use template literals for any string with variables
- Prefer template literals over string concatenation
- Keep expressions simple and readable
- Use multi-line strings for better formatting
- Consider tagged templates for complex formatting

---

## 4. 🔤 Modern String Methods

**Purpose**: Enhanced string manipulation and searching capabilities

### String Padding

**Methods**: `padStart()`, `padEnd()`

**Examples from the App**:

```javascript
// ID formatting
const formatId = (id) => {
  return `ID-${String(id).padStart(4, '0')}`;
};
// formatId(42) → "ID-0042"
// formatId(1234) → "ID-1234"

// Time formatting
const formatTime = (hours, minutes, seconds) => {
  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  const s = String(seconds).padStart(2, '0');
  return `${h}:${m}:${s}`;
};
// formatTime(9, 5, 3) → "09:05:03"

// Price formatting
const formatPrice = (price) => {
  return `$${price.toFixed(2).padEnd(8, '0')}`;
};
// formatPrice(29.5) → "$29.5000"

// Progress bar creation
const createProgressBar = (progress, length = 20) => {
  const filled = Math.round((progress / 100) * length);
  const empty = length - filled;
  return `[${'█'.repeat(filled).padEnd(length, ' ')}] ${progress}%`;
};
// createProgressBar(75, 10) → "[███████   ] 75%"
```

### String Searching

**Methods**: `includes()`, `startsWith()`, `endsWith()`

**Examples from the App**:

```javascript
// Search functionality
const searchInText = (text, searchTerm) => {
  const lowerText = text.toLowerCase();
  const lowerTerm = searchTerm.toLowerCase();
  
  return {
    includes: lowerText.includes(lowerTerm),
    startsWith: lowerText.startsWith(lowerTerm),
    endsWith: lowerText.endsWith(lowerTerm),
    position: lowerText.indexOf(lowerTerm)
  };
};

// File type validation
const isImageFile = (filename) => {
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
  return imageExtensions.some(ext => 
    filename.toLowerCase().endsWith(ext)
  );
};

// URL validation
const isSecureUrl = (url) => {
  return url.startsWith('https://') || url.startsWith('wss://');
};

// Email domain checking
const isCompanyEmail = (email) => {
  const companyDomains = ['@company.com', '@corp.company.com'];
  return companyDomains.some(domain => email.endsWith(domain));
};

// Filter implementation
const filterUsers = (users, searchTerm) => {
  if (!searchTerm) return users;
  
  return users.filter(user => {
    const searchableText = `${user.name} ${user.email} ${user.department}`;
    return searchableText.toLowerCase().includes(searchTerm.toLowerCase());
  });
};
```

### String Repetition

**Method**: `repeat()`

**Examples from the App**:

```javascript
// Visual indicators
const createRating = (rating, maxRating = 5) => {
  const filled = '★'.repeat(rating);
  const empty = '☆'.repeat(maxRating - rating);
  return filled + empty;
};
// createRating(3) → "★★★☆☆"

// Loading animation
const createLoadingDots = (frame) => {
  const dots = '.'.repeat((frame % 3) + 1);
  return `Loading${dots.padEnd(3, ' ')}`;
};
// Cycles through: "Loading.  ", "Loading.. ", "Loading..."

// Indentation helper
const indent = (text, level = 1, char = '  ') => {
  const indentation = char.repeat(level);
  return text.split('\n').map(line => indentation + line).join('\n');
};

// Border creation
const createBorder = (width, char = '-') => {
  return char.repeat(width);
};
```

### Advanced String Operations

**Examples from the App**:

```javascript
// String validation utilities
const stringUtils = {
  // Check if string is empty or whitespace
  isEmpty: (str) => !str || !str.trim(),
  
  // Capitalize first letter
  capitalize: (str) => str.charAt(0).toUpperCase() + str.slice(1),
  
  // Title case conversion
  toTitleCase: (str) => {
    return str.toLowerCase().split(' ').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  },
  
  // Truncate with ellipsis
  truncate: (str, maxLength, suffix = '...') => {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength - suffix.length) + suffix;
  },
  
  // Remove extra whitespace
  normalizeWhitespace: (str) => {
    return str.replace(/\s+/g, ' ').trim();
  },
  
  // Extract initials
  getInitials: (fullName) => {
    return fullName
      .split(' ')
      .map(name => name.charAt(0).toUpperCase())
      .join('');
  }
};

// Usage examples
const user = {
  name: '  john   doe  ',
  bio: 'This is a very long biography that needs to be truncated for display purposes'
};

const displayName = stringUtils.toTitleCase(stringUtils.normalizeWhitespace(user.name));
const initials = stringUtils.getInitials(displayName);
const shortBio = stringUtils.truncate(user.bio, 50);
```

**Best Practices**:
- Use modern string methods instead of regex when possible
- Always handle case sensitivity in searches
- Consider performance for large text operations
- Validate inputs to prevent errors
- Use meaningful method names for custom utilities

---

## 5. 🔄 Advanced Array Methods

**Purpose**: Functional programming with arrays for data transformation and manipulation

### Transformation Methods

#### `map()` - Transform Each Element

**Examples from the App**:

```javascript
// Transform user data for display
const formatUsersForDisplay = (users) => {
  return users.map(user => ({
    id: user.id,
    displayName: `${user.firstName} ${user.lastName}`,
    email: user.email.toLowerCase(),
    avatar: user.avatar || '/default-avatar.png',
    isOnline: user.lastSeen > Date.now() - 300000 // 5 minutes
  }));
};

// Create navigation items
const createNavItems = (routes) => {
  return routes.map(route => ({
    ...route,
    key: route.name.toLowerCase(),
    isActive: currentRoute === route.name
  }));
};

// Process API response
const processApiData = (rawData) => {
  return rawData.map(item => ({
    ...item,
    createdAt: new Date(item.created_at),
    updatedAt: new Date(item.updated_at),
    tags: item.tags ? item.tags.split(',') : []
  }));
};

// Generate component props
const generateButtonProps = (actions) => {
  return actions.map((action, index) => ({
    key: `action-${index}`,
    title: action.label,
    onPress: () => handleAction(action.type, action.payload),
    disabled: action.disabled || false,
    style: [baseButtonStyle, action.style]
  }));
};
```

#### `filter()` - Select Elements by Condition

**Examples from the App**:

```javascript
// Filter active users
const getActiveUsers = (users) => {
  return users.filter(user => 
    user.isActive && 
    user.lastLogin > Date.now() - (30 * 24 * 60 * 60 * 1000) // 30 days
  );
};

// Search functionality
const searchPosts = (posts, searchTerm) => {
  if (!searchTerm) return posts;
  
  const term = searchTerm.toLowerCase();
  return posts.filter(post => 
    post.title.toLowerCase().includes(term) ||
    post.content.toLowerCase().includes(term) ||
    post.tags.some(tag => tag.toLowerCase().includes(term))
  );
};

// Filter by multiple criteria
const filterProducts = (products, filters) => {
  return products.filter(product => {
    // Price range filter
    if (filters.minPrice && product.price < filters.minPrice) return false;
    if (filters.maxPrice && product.price > filters.maxPrice) return false;
    
    // Category filter
    if (filters.category && product.category !== filters.category) return false;
    
    // Availability filter
    if (filters.inStock && product.stock <= 0) return false;
    
    // Rating filter
    if (filters.minRating && product.rating < filters.minRating) return false;
    
    return true;
  });
};

// Remove duplicates
const removeDuplicateUsers = (users) => {
  const seen = new Set();
  return users.filter(user => {
    if (seen.has(user.email)) {
      return false;
    }
    seen.add(user.email);
    return true;
  });
};
```

#### `reduce()` - Accumulate Values

**Examples from the App**:

```javascript
// Calculate statistics
const calculateStats = (numbers) => {
  return numbers.reduce((stats, num) => ({
    sum: stats.sum + num,
    count: stats.count + 1,
    min: Math.min(stats.min, num),
    max: Math.max(stats.max, num)
  }), { sum: 0, count: 0, min: Infinity, max: -Infinity });
};

// Group data by property
const groupByCategory = (items) => {
  return items.reduce((groups, item) => {
    const category = item.category;
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(item);
    return groups;
  }, {});
};

// Create lookup object
const createUserLookup = (users) => {
  return users.reduce((lookup, user) => {
    lookup[user.id] = user;
    return lookup;
  }, {});
};

// Calculate totals
const calculateOrderTotal = (orderItems) => {
  return orderItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
};

// Flatten nested arrays
const flattenCategories = (categories) => {
  return categories.reduce((flat, category) => {
    return flat.concat(category.subcategories || []);
  }, []);
};

// Count occurrences
const countTags = (posts) => {
  return posts.reduce((counts, post) => {
    post.tags.forEach(tag => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
    return counts;
  }, {});
};
```

### Search and Test Methods

#### `find()` and `findIndex()` - Locate Elements

**Examples from the App**:

```javascript
// Find user by ID
const findUserById = (users, userId) => {
  return users.find(user => user.id === userId);
};

// Find first available slot
const findAvailableSlot = (timeSlots) => {
  return timeSlots.find(slot => 
    !slot.isBooked && 
    slot.startTime > Date.now()
  );
};

// Find index for insertion
const findInsertionIndex = (sortedArray, newItem) => {
  return sortedArray.findIndex(item => item.priority < newItem.priority);
};

// Find matching configuration
const findConfig = (configs, environment) => {
  return configs.find(config => 
    config.environment === environment && config.isActive
  );
};
```

#### `some()` and `every()` - Test Conditions

**Examples from the App**:

```javascript
// Check permissions
const hasPermission = (user, requiredPermissions) => {
  return requiredPermissions.every(permission => 
    user.permissions.includes(permission)
  );
};

// Validate form data
const isFormValid = (formFields) => {
  return formFields.every(field => 
    field.isRequired ? field.value && field.value.trim() : true
  );
};

// Check if any items need attention
const hasUrgentItems = (tasks) => {
  return tasks.some(task => 
    task.priority === 'urgent' && !task.isCompleted
  );
};

// Check browser support
const isBrowserSupported = (requiredFeatures) => {
  return requiredFeatures.every(feature => 
    typeof window[feature] !== 'undefined'
  );
};

// Check if user has any admin roles
const isAdmin = (user) => {
  const adminRoles = ['admin', 'superadmin', 'moderator'];
  return user.roles.some(role => adminRoles.includes(role));
};
```

### Method Chaining

**Examples from the App**:

```javascript
// Complex data processing pipeline
const processUserData = (rawUsers) => {
  return rawUsers
    .filter(user => user.isActive) // Only active users
    .map(user => ({ // Transform data
      ...user,
      fullName: `${user.firstName} ${user.lastName}`,
      age: calculateAge(user.birthDate)
    }))
    .filter(user => user.age >= 18) // Adults only
    .sort((a, b) => a.fullName.localeCompare(b.fullName)) // Sort by name
    .slice(0, 50); // Limit results
};

// Analytics processing
const analyzeUserActivity = (activities) => {
  return activities
    .filter(activity => activity.timestamp > getLastWeek())
    .map(activity => ({
      ...activity,
      day: new Date(activity.timestamp).getDay(),
      hour: new Date(activity.timestamp).getHours()
    }))
    .reduce((analysis, activity) => {
      const key = `${activity.day}-${activity.hour}`;
      analysis[key] = (analysis[key] || 0) + 1;
      return analysis;
    }, {});
};

// Search and ranking
const searchAndRankResults = (items, searchTerm) => {
  return items
    .filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .map(item => ({
      ...item,
      relevanceScore: calculateRelevance(item, searchTerm)
    }))
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 20);
};
```

### Performance Considerations

**Examples from the App**:

```javascript
// Memoized expensive operations
const useMemoizedProcessing = (data, dependencies) => {
  return useMemo(() => {
    return data
      .filter(item => item.isVisible)
      .map(item => expensiveTransformation(item))
      .sort(expensiveComparison);
  }, dependencies);
};

// Lazy evaluation for large datasets
const createLazyProcessor = (data) => {
  let processed = null;
  
  return {
    get results() {
      if (!processed) {
        processed = data
          .filter(heavyFilterOperation)
          .map(heavyTransformation);
      }
      return processed;
    },
    invalidate() {
      processed = null;
    }
  };
};

// Chunked processing for large arrays
const processInChunks = async (largeArray, chunkSize = 1000) => {
  const results = [];
  
  for (let i = 0; i < largeArray.length; i += chunkSize) {
    const chunk = largeArray.slice(i, i + chunkSize);
    const processedChunk = chunk.map(heavyProcessing);
    results.push(...processedChunk);
    
    // Allow other operations to run
    await new Promise(resolve => setTimeout(resolve, 0));
  }
  
  return results;
};
```

**Best Practices**:
- Chain methods for readable data transformations
- Use appropriate methods for the task (don't use `map()` for side effects)
- Consider performance for large datasets
- Use `some()` and `every()` for early termination
- Combine methods efficiently to minimize iterations

---

## 6. 🔄 Callback Patterns

**Purpose**: Higher-order functions and function composition for flexible, reusable code

### Higher-Order Functions

**Definition**: Functions that take other functions as arguments or return functions

**Examples from the App**:

```javascript
// Generic array processor
const processArray = (array, callback) => {
  return array.map(callback);
};

// Usage with different callbacks
const numbers = [1, 2, 3, 4, 5];
const doubled = processArray(numbers, x => x * 2);
const squared = processArray(numbers, x => x * x);
const formatted = processArray(numbers, x => `Number: ${x}`);

// Event handler factory
const createEventHandler = (action, payload) => {
  return (event) => {
    event.preventDefault();
    console.log(`Action: ${action}`, payload);
    // Dispatch action or call API
  };
};

// Usage in components
const buttons = [
  { label: 'Save', action: 'SAVE_DATA', payload: { id: 1 } },
  { label: 'Delete', action: 'DELETE_DATA', payload: { id: 1 } },
  { label: 'Cancel', action: 'CANCEL_ACTION', payload: null }
];

const ButtonList = () => {
  return (
    <View>
      {buttons.map(({ label, action, payload }) => (
        <TouchableOpacity
          key={action}
          onPress={createEventHandler(action, payload)}
        >
          <Text>{label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
```

### Function Composition

**Examples from the App**:

```javascript
// Compose utility function
const compose = (...functions) => {
  return (value) => {
    return functions.reduceRight((acc, fn) => fn(acc), value);
  };
};

// Pipe utility (left to right composition)
const pipe = (...functions) => {
  return (value) => {
    return functions.reduce((acc, fn) => fn(acc), value);
  };
};

// Data transformation pipeline
const sanitizeInput = (str) => str.trim().toLowerCase();
const removeSpecialChars = (str) => str.replace(/[^a-z0-9\s]/g, '');
const capitalizeWords = (str) => str.replace(/\b\w/g, l => l.toUpperCase());

// Composed function
const processUserInput = pipe(
  sanitizeInput,
  removeSpecialChars,
  capitalizeWords
);

// Usage
const userInput = '  Hello, World!  ';
const processed = processUserInput(userInput); // "Hello World"

// Validation pipeline
const isNotEmpty = (value) => value.length > 0;
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isMinLength = (min) => (value) => value.length >= min;

const validateEmail = (email) => {
  const validators = [
    isNotEmpty,
    isValidEmail,
    isMinLength(5)
  ];
  
  return validators.every(validator => validator(email));
};
```

### Callback-Based APIs

**Examples from the App**:

```javascript
// Generic API caller with callbacks
const apiCall = (url, options = {}) => {
  const {
    onStart = () => {},
    onSuccess = () => {},
    onError = () => {},
    onComplete = () => {}
  } = options;
  
  onStart();
  
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      onSuccess(data);
      return data;
    })
    .catch(error => {
      onError(error);
      throw error;
    })
    .finally(() => {
      onComplete();
    });
};

// Usage in component
const DataComponent = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fetchData = () => {
    apiCall('/api/users', {
      onStart: () => {
        setLoading(true);
        setError(null);
      },
      onSuccess: (userData) => {
        setData(userData);
      },
      onError: (err) => {
        setError(err.message);
      },
      onComplete: () => {
        setLoading(false);
      }
    });
  };
  
  return (
    <View>
      {loading && <ActivityIndicator />}
      {error && <Text>Error: {error}</Text>}
      {data && <UserList users={data} />}
      <Button title="Fetch Data" onPress={fetchData} />
    </View>
  );
};
```

### Event Handling Patterns

**Examples from the App**:

```javascript
// Debounced callback
const createDebouncedCallback = (callback, delay) => {
  let timeoutId;
  
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
};

// Throttled callback
const createThrottledCallback = (callback, limit) => {
  let inThrottle;
  
  return (...args) => {
    if (!inThrottle) {
      callback(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Usage in search component
const SearchComponent = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  
  // Debounced search to avoid excessive API calls
  const debouncedSearch = useMemo(
    () => createDebouncedCallback(async (searchQuery) => {
      if (searchQuery.length > 2) {
        const searchResults = await searchAPI(searchQuery);
        setResults(searchResults);
      } else {
        setResults([]);
      }
    }, 300),
    []
  );
  
  const handleInputChange = (text) => {
    setQuery(text);
    debouncedSearch(text);
  };
  
  return (
    <View>
      <TextInput
        value={query}
        onChangeText={handleInputChange}
        placeholder="Search..."
      />
      <SearchResults results={results} />
    </View>
  );
};
```

### Functional Programming Patterns

**Examples from the App**:

```javascript
// Currying - partial application
const createValidator = (rules) => (data) => {
  return rules.every(rule => rule(data));
};

// Create specific validators
const validateUser = createValidator([
  user => user.name && user.name.length > 0,
  user => user.email && user.email.includes('@'),
  user => user.age && user.age >= 18
]);

const validateProduct = createValidator([
  product => product.name && product.name.length > 0,
  product => product.price && product.price > 0,
  product => product.category && product.category.length > 0
]);

// Memoization with callbacks
const memoize = (fn) => {
  const cache = new Map();
  
  return (...args) => {
    const key = JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key);
    }
    
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};

// Expensive calculation with memoization
const expensiveCalculation = memoize((numbers) => {
  console.log('Performing expensive calculation...');
  return numbers.reduce((sum, num) => sum + Math.sqrt(num), 0);
});

// Observer pattern with callbacks
const createObservable = (initialValue) => {
  let value = initialValue;
  const observers = [];
  
  return {
    get: () => value,
    set: (newValue) => {
      value = newValue;
      observers.forEach(callback => callback(newValue));
    },
    subscribe: (callback) => {
      observers.push(callback);
      return () => {
        const index = observers.indexOf(callback);
        if (index > -1) observers.splice(index, 1);
      };
    }
  };
};

// Usage
const userState = createObservable({ name: 'John', age: 30 });

const unsubscribe = userState.subscribe((newUser) => {
  console.log('User updated:', newUser);
});

userState.set({ name: 'Jane', age: 25 }); // Triggers callback
```

### Error Handling with Callbacks

**Examples from the App**:

```javascript
// Safe callback execution
const safeCallback = (callback, fallback = () => {}) => {
  return (...args) => {
    try {
      return callback(...args);
    } catch (error) {
      console.error('Callback error:', error);
      return fallback(...args);
    }
  };
};

// Retry mechanism with callbacks
const withRetry = (fn, maxRetries = 3, delay = 1000) => {
  return async (...args) => {
    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await fn(...args);
      } catch (error) {
        lastError = error;
        
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, delay * attempt));
        }
      }
    }
    
    throw lastError;
  };
};

// Usage
const reliableApiCall = withRetry(async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Network error');
  return response.json();
});
```

**Best Practices**:
- Use callbacks for flexible, reusable functions
- Implement proper error handling in callbacks
- Consider performance implications of callback chains
- Use memoization for expensive callback operations
- Prefer function composition over deep nesting

---

## 7. 🔄 Promise-based Operations

**Purpose**: Handle asynchronous operations with chainable, composable syntax

### Promise Creation and Basic Usage

**Examples from the App**:

```javascript
// Basic Promise creation
const delay = (ms) => {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
};

// Promise with success/failure simulation
const simulateApiCall = (data, shouldFail = false, delayMs = 1000) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Simulated API failure'));
      } else {
        resolve({
          success: true,
          data,
          timestamp: new Date().toISOString()
        });
      }
    }, delayMs);
  });
};

// File reading simulation
const readFile = (filename) => {
  return new Promise((resolve, reject) => {
    // Simulate file reading
    setTimeout(() => {
      if (filename.endsWith('.txt')) {
        resolve(`Content of ${filename}`);
      } else {
        reject(new Error('Unsupported file type'));
      }
    }, 500);
  });
};
```

### Promise Chaining

**Examples from the App**:

```javascript
// Data processing chain
const processUserData = (userId) => {
  return fetchUser(userId)
    .then(user => {
      console.log('User fetched:', user.name);
      return fetchUserPosts(user.id);
    })
    .then(posts => {
      console.log(`Found ${posts.length} posts`);
      return posts.map(post => ({
        ...post,
        processed: true,
        processedAt: new Date().toISOString()
      }));
    })
    .then(processedPosts => {
      console.log('Posts processed');
      return {
        user,
        posts: processedPosts,
        summary: {
          totalPosts: processedPosts.length,
          lastProcessed: new Date().toISOString()
        }
      };
    })
    .catch(error => {
      console.error('Error in processing chain:', error);
      throw error; // Re-throw to allow caller to handle
    });
};

// Authentication flow
const authenticateUser = (credentials) => {
  return validateCredentials(credentials)
    .then(isValid => {
      if (!isValid) {
        throw new Error('Invalid credentials');
      }
      return generateToken(credentials.username);
    })
    .then(token => {
      return storeToken(token)
        .then(() => token); // Return token after storing
    })
    .then(token => {
      return fetchUserProfile(token);
    })
    .then(profile => {
      return {
        token,
        profile,
        loginTime: new Date().toISOString()
      };
    })
    .catch(error => {
      console.error('Authentication failed:', error);
      return {
        success: false,
        error: error.message
      };
    });
};
```

### Promise Combinators

#### `Promise.all()` - Parallel Execution

**Examples from the App**:

```javascript
// Fetch multiple data sources in parallel
const loadDashboardData = async () => {
  try {
    const [users, posts, analytics, notifications] = await Promise.all([
      fetchUsers(),
      fetchRecentPosts(),
      fetchAnalytics(),
      fetchNotifications()
    ]);
    
    return {
      users,
      posts,
      analytics,
      notifications,
      loadedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('Failed to load dashboard data:', error);
    throw error;
  }
};

// Validate multiple inputs
const validateFormData = (formData) => {
  const validations = [
    validateEmail(formData.email),
    validatePassword(formData.password),
    validatePhoneNumber(formData.phone),
    checkUsernameAvailability(formData.username)
  ];
  
  return Promise.all(validations)
    .then(results => {
      const [emailValid, passwordValid, phoneValid, usernameAvailable] = results;
      
      return {
        isValid: emailValid && passwordValid && phoneValid && usernameAvailable,
        errors: {
          email: !emailValid ? 'Invalid email format' : null,
          password: !passwordValid ? 'Password too weak' : null,
          phone: !phoneValid ? 'Invalid phone number' : null,
          username: !usernameAvailable ? 'Username not available' : null
        }
      };
    });
};

// Process multiple files
const processFiles = (files) => {
  const processingPromises = files.map(file => {
    return readFile(file.path)
      .then(content => processContent(content))
      .then(processed => ({
        filename: file.name,
        size: file.size,
        processed,
        processedAt: new Date().toISOString()
      }));
  });
  
  return Promise.all(processingPromises);
};
```

#### `Promise.allSettled()` - Handle Mixed Results

**Examples from the App**:

```javascript
// Fetch data from multiple APIs (some may fail)
const fetchFromMultipleSources = async (sources) => {
  const promises = sources.map(source => 
    fetch(source.url)
      .then(response => response.json())
      .then(data => ({ source: source.name, data }))
  );
  
  const results = await Promise.allSettled(promises);
  
  const successful = results
    .filter(result => result.status === 'fulfilled')
    .map(result => result.value);
  
  const failed = results
    .filter(result => result.status === 'rejected')
    .map((result, index) => ({
      source: sources[index].name,
      error: result.reason.message
    }));
  
  return {
    successful,
    failed,
    summary: {
      total: sources.length,
      succeeded: successful.length,
      failed: failed.length
    }
  };
};

// Batch operations with partial failure tolerance
const batchUpdateUsers = async (userUpdates) => {
  const updatePromises = userUpdates.map(update => 
    updateUser(update.id, update.data)
      .then(result => ({ id: update.id, success: true, result }))
      .catch(error => ({ id: update.id, success: false, error: error.message }))
  );
  
  const results = await Promise.allSettled(updatePromises);
  
  return results.map(result => result.value);
};
```

#### `Promise.race()` - First to Complete

**Examples from the App**:

```javascript
// Timeout implementation
const withTimeout = (promise, timeoutMs) => {
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error(`Operation timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });
  
  return Promise.race([promise, timeoutPromise]);
};

// Usage
const fetchWithTimeout = (url, timeout = 5000) => {
  return withTimeout(fetch(url), timeout);
};

// Fastest response from multiple servers
const fetchFromFastestServer = (urls) => {
  const requests = urls.map(url => 
    fetch(url)
      .then(response => response.json())
      .then(data => ({ url, data }))
  );
  
  return Promise.race(requests);
};

// User interaction timeout
const waitForUserAction = (timeoutMs = 30000) => {
  let resolveAction;
  
  const actionPromise = new Promise(resolve => {
    resolveAction = resolve;
  });
  
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error('User action timeout'));
    }, timeoutMs);
  });
  
  return {
    promise: Promise.race([actionPromise, timeoutPromise]),
    trigger: resolveAction
  };
};
```

### Error Handling Patterns

**Examples from the App**:

```javascript
// Centralized error handling
const handleApiError = (error) => {
  if (error.name === 'NetworkError') {
    return { type: 'NETWORK_ERROR', message: 'Check your internet connection' };
  }
  
  if (error.status === 401) {
    return { type: 'AUTH_ERROR', message: 'Please log in again' };
  }
  
  if (error.status === 403) {
    return { type: 'PERMISSION_ERROR', message: 'Access denied' };
  }
  
  return { type: 'UNKNOWN_ERROR', message: 'Something went wrong' };
};

// Retry mechanism with exponential backoff
const retryWithBackoff = (fn, maxRetries = 3, baseDelay = 1000) => {
  return new Promise((resolve, reject) => {
    const attempt = (retryCount) => {
      fn()
        .then(resolve)
        .catch(error => {
          if (retryCount < maxRetries) {
            const delay = baseDelay * Math.pow(2, retryCount);
            console.log(`Retry ${retryCount + 1}/${maxRetries} in ${delay}ms`);
            
            setTimeout(() => {
              attempt(retryCount + 1);
            }, delay);
          } else {
            reject(error);
          }
        });
    };
    
    attempt(0);
  });
};

// Circuit breaker pattern
const createCircuitBreaker = (fn, threshold = 5, timeout = 60000) => {
  let failureCount = 0;
  let lastFailureTime = null;
  let state = 'CLOSED'; // CLOSED, OPEN, HALF_OPEN
  
  return (...args) => {
    if (state === 'OPEN') {
      if (Date.now() - lastFailureTime > timeout) {
        state = 'HALF_OPEN';
      } else {
        return Promise.reject(new Error('Circuit breaker is OPEN'));
      }
    }
    
    return fn(...args)
      .then(result => {
        // Success - reset failure count
        failureCount = 0;
        state = 'CLOSED';
        return result;
      })
      .catch(error => {
        failureCount++;
        lastFailureTime = Date.now();
        
        if (failureCount >= threshold) {
          state = 'OPEN';
        }
        
        throw error;
      });
  };
};
```

### Promise Utilities

**Examples from the App**:

```javascript
// Promise-based event emitter
const createPromiseEmitter = () => {
  const listeners = new Map();
  
  return {
    emit: (event, data) => {
      const eventListeners = listeners.get(event) || [];
      eventListeners.forEach(resolve => resolve(data));
      listeners.delete(event); // One-time listeners
    },
    
    once: (event) => {
      return new Promise(resolve => {
        const eventListeners = listeners.get(event) || [];
        eventListeners.push(resolve);
        listeners.set(event, eventListeners);
      });
    }
  };
};

// Usage
const emitter = createPromiseEmitter();

// Wait for user login
emitter.once('user:login').then(user => {
  console.log('User logged in:', user);
});

// Trigger the event
emitter.emit('user:login', { id: 1, name: 'John' });

// Promise queue for sequential execution
const createPromiseQueue = () => {
  let queue = Promise.resolve();
  
  return {
    add: (promiseFactory) => {
      queue = queue
        .then(() => promiseFactory())
        .catch(error => {
          console.error('Queue item failed:', error);
          // Continue with next item even if current fails
        });
      
      return queue;
    }
  };
};

// Usage
const queue = createPromiseQueue();

queue.add(() => processItem(1));
queue.add(() => processItem(2));
queue.add(() => processItem(3));
```

**Best Practices**:
- Always handle Promise rejections with `.catch()`
- Use `Promise.all()` for parallel operations
- Use `Promise.allSettled()` when some failures are acceptable
- Implement proper timeout mechanisms
- Consider using circuit breakers for external services
- Chain Promises for sequential operations
- Use meaningful error messages and types

---

## 8. ⚡ Async/Await Syntax

**Purpose**: Write asynchronous code that looks and behaves like synchronous code

### Basic Async/Await Usage

**Examples from the App**:

```javascript
// Basic async function
const fetchUserData = async (userId) => {
  try {
    const response = await fetch(`/api/users/${userId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const userData = await response.json();
    
    return {
      success: true,
      data: userData,
      fetchedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('Failed to fetch user data:', error);
    
    return {
      success: false,
      error: error.message,
      fetchedAt: new Date().toISOString()
    };
  }
};

// Component with async data loading
const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const result = await fetchUserData(userId);
        
        if (result.success) {
          setUser(result.data);
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    loadUser();
  }, [userId]);
  
  if (loading) return <ActivityIndicator />;
  if (error) return <Text>Error: {error}</Text>;
  if (!user) return <Text>No user found</Text>;
  
  return (
    <View>
      <Text>{user.name}</Text>
      <Text>{user.email}</Text>
    </View>
  );
};
```

### Sequential vs Parallel Operations

**Sequential Operations**:

```javascript
// Sequential - operations wait for each other
const processUserSequentially = async (userId) => {
  try {
    console.log('Starting sequential processing...');
    
    // Step 1: Fetch user
    console.log('Fetching user...');
    const user = await fetchUser(userId);
    
    // Step 2: Fetch user posts (depends on user data)
    console.log('Fetching posts...');
    const posts = await fetchUserPosts(user.id);
    
    // Step 3: Fetch user analytics (depends on posts)
    console.log('Fetching analytics...');
    const analytics = await fetchUserAnalytics(posts);
    
    console.log('Sequential processing complete');
    
    return {
      user,
      posts,
      analytics,
      processingTime: 'Sequential'
    };
  } catch (error) {
    console.error('Sequential processing failed:', error);
    throw error;
  }
};

**Parallel Operations**:

```javascript
// Parallel - operations run simultaneously
const processUserParallel = async (userId) => {
  try {
    console.log('Starting parallel processing...');
    
    // All operations start simultaneously
    const [user, posts, settings] = await Promise.all([
      fetchUser(userId),
      fetchUserPosts(userId), // Can run in parallel if doesn't depend on user data
      fetchUserSettings(userId)
    ]);
    
    console.log('Parallel processing complete');
    
    return {
      user,
      posts,
      settings,
      processingTime: 'Parallel'
    };
  } catch (error) {
    console.error('Parallel processing failed:', error);
    throw error;
  }
};

// Mixed approach - some sequential, some parallel
const processUserMixed = async (userId) => {
  try {
    // Step 1: Must fetch user first
    const user = await fetchUser(userId);
    
    // Step 2: Now we can fetch dependent data in parallel
    const [posts, friends, notifications] = await Promise.all([
      fetchUserPosts(user.id),
      fetchUserFriends(user.id),
      fetchUserNotifications(user.id)
    ]);
    
    // Step 3: Process results that depend on previous data
    const analytics = await generateAnalytics(user, posts);
    
    return {
      user,
      posts,
      friends,
      notifications,
      analytics
    };
  } catch (error) {
    console.error('Mixed processing failed:', error);
    throw error;
  }
};
```

### Error Handling with Async/Await

**Examples from the App**:

```javascript
// Comprehensive error handling
const robustApiCall = async (url, options = {}) => {
  const { retries = 3, timeout = 5000 } = options;
  
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`Attempt ${attempt}/${retries}`);
      
      // Create timeout promise
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Request timeout')), timeout);
      });
      
      // Race between fetch and timeout
      const response = await Promise.race([
        fetch(url),
        timeoutPromise
      ]);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log(`Success on attempt ${attempt}`);
      
      return {
        success: true,
        data,
        attempt,
        timestamp: new Date().toISOString()
      };
      
    } catch (error) {
      console.error(`Attempt ${attempt} failed:`, error.message);
      
      // If this was the last attempt, throw the error
      if (attempt === retries) {
        throw new Error(`Failed after ${retries} attempts: ${error.message}`);
      }
      
      // Wait before retrying (exponential backoff)
      const delay = Math.pow(2, attempt - 1) * 1000;
      console.log(`Waiting ${delay}ms before retry...`);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};

// Graceful degradation
const loadDashboardWithFallback = async () => {
  const results = {
    users: null,
    posts: null,
    analytics: null,
    errors: []
  };
  
  // Try to load each data source independently
  try {
    results.users = await fetchUsers();
  } catch (error) {
    results.errors.push({ source: 'users', error: error.message });
    results.users = []; // Fallback to empty array
  }
  
  try {
    results.posts = await fetchPosts();
  } catch (error) {
    results.errors.push({ source: 'posts', error: error.message });
    results.posts = []; // Fallback to empty array
  }
  
  try {
    results.analytics = await fetchAnalytics();
  } catch (error) {
    results.errors.push({ source: 'analytics', error: error.message });
    results.analytics = { views: 0, clicks: 0 }; // Fallback data
  }
  
  return results;
};
```

### Async Iteration and Loops

**Examples from the App**:

```javascript
// Process items sequentially
const processItemsSequentially = async (items) => {
  const results = [];
  
  for (const item of items) {
    try {
      console.log(`Processing item ${item.id}...`);
      const result = await processItem(item);
      results.push({ ...result, success: true });
    } catch (error) {
      console.error(`Failed to process item ${item.id}:`, error);
      results.push({ id: item.id, success: false, error: error.message });
    }
  }
  
  return results;
};

// Process items in batches
const processItemsInBatches = async (items, batchSize = 5) => {
  const results = [];
  
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    console.log(`Processing batch ${Math.floor(i / batchSize) + 1}...`);
    
    try {
      // Process batch items in parallel
      const batchResults = await Promise.all(
        batch.map(async (item) => {
          try {
            return await processItem(item);
          } catch (error) {
            return { id: item.id, error: error.message };
          }
        })
      );
      
      results.push(...batchResults);
      
      // Small delay between batches to avoid overwhelming the system
      if (i + batchSize < items.length) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    } catch (error) {
      console.error(`Batch processing failed:`, error);
    }
  }
  
  return results;
};

// Async generators for streaming data
async function* fetchDataStream(url) {
  let page = 1;
  let hasMore = true;
  
  while (hasMore) {
    try {
      const response = await fetch(`${url}?page=${page}&limit=10`);
      const data = await response.json();
      
      if (data.items.length === 0) {
        hasMore = false;
      } else {
        yield data.items;
        page++;
      }
    } catch (error) {
      console.error(`Failed to fetch page ${page}:`, error);
      break;
    }
  }
}

// Usage of async generator
const consumeDataStream = async () => {
  const allItems = [];
  
  for await (const batch of fetchDataStream('/api/items')) {
    console.log(`Received batch of ${batch.length} items`);
    allItems.push(...batch);
    
    // Process batch immediately if needed
    await processBatch(batch);
  }
  
  return allItems;
};
```

### Real-world Async Patterns

**Examples from the App**:

```javascript
// Form submission with validation
const handleFormSubmit = async (formData) => {
  try {
    // Show loading state
    setSubmitting(true);
    setErrors({});
    
    // Step 1: Client-side validation
    const clientValidation = validateFormData(formData);
    if (!clientValidation.isValid) {
      setErrors(clientValidation.errors);
      return;
    }
    
    // Step 2: Server-side validation
    const serverValidation = await validateOnServer(formData);
    if (!serverValidation.isValid) {
      setErrors(serverValidation.errors);
      return;
    }
    
    // Step 3: Submit data
    const result = await submitForm(formData);
    
    // Step 4: Handle success
    showSuccessMessage('Form submitted successfully!');
    resetForm();
    
    return result;
    
  } catch (error) {
    console.error('Form submission failed:', error);
    setErrors({ general: 'Submission failed. Please try again.' });
  } finally {
    setSubmitting(false);
  }
};

// File upload with progress
const uploadFileWithProgress = async (file, onProgress) => {
  try {
    // Step 1: Validate file
    if (!file || file.size > 10 * 1024 * 1024) { // 10MB limit
      throw new Error('File is too large or invalid');
    }
    
    // Step 2: Get upload URL
    onProgress(10, 'Getting upload URL...');
    const uploadUrl = await getUploadUrl(file.name, file.type);
    
    // Step 3: Upload file with progress tracking
    onProgress(20, 'Starting upload...');
    
    const result = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const progress = 20 + Math.round((event.loaded / event.total) * 70);
          onProgress(progress, 'Uploading...');
        }
      });
      
      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          resolve(JSON.parse(xhr.responseText));
        } else {
          reject(new Error(`Upload failed: ${xhr.statusText}`));
        }
      });
      
      xhr.addEventListener('error', () => {
        reject(new Error('Upload failed'));
      });
      
      const formData = new FormData();
      formData.append('file', file);
      
      xhr.open('POST', uploadUrl);
      xhr.send(formData);
    });
    
    // Step 4: Process uploaded file
    onProgress(95, 'Processing...');
    await processUploadedFile(result.fileId);
    
    onProgress(100, 'Complete!');
    return result;
    
  } catch (error) {
    console.error('File upload failed:', error);
    throw error;
  }
};

// Background sync with retry
const syncDataInBackground = async () => {
  const maxRetries = 3;
  let retryCount = 0;
  
  while (retryCount < maxRetries) {
    try {
      console.log(`Sync attempt ${retryCount + 1}/${maxRetries}`);
      
      // Get pending changes
      const pendingChanges = await getPendingChanges();
      
      if (pendingChanges.length === 0) {
        console.log('No pending changes to sync');
        return { success: true, synced: 0 };
      }
      
      // Sync changes
      const results = await Promise.allSettled(
        pendingChanges.map(change => syncChange(change))
      );
      
      // Process results
      const successful = results.filter(r => r.status === 'fulfilled');
      const failed = results.filter(r => r.status === 'rejected');
      
      // Mark successful changes as synced
      if (successful.length > 0) {
        await markChangesSynced(successful.map((_, i) => pendingChanges[i].id));
      }
      
      // If all succeeded, we're done
      if (failed.length === 0) {
        console.log(`Successfully synced ${successful.length} changes`);
        return { success: true, synced: successful.length };
      }
      
      // If some failed, retry only the failed ones
      console.log(`${failed.length} changes failed, retrying...`);
      retryCount++;
      
      if (retryCount < maxRetries) {
        // Exponential backoff
        const delay = Math.pow(2, retryCount) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
      
    } catch (error) {
      console.error(`Sync attempt ${retryCount + 1} failed:`, error);
      retryCount++;
      
      if (retryCount < maxRetries) {
        const delay = Math.pow(2, retryCount) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  throw new Error(`Sync failed after ${maxRetries} attempts`);
};
```

**Best Practices**:
- Always use try-catch blocks with async/await
- Use Promise.all() for parallel operations
- Implement proper timeout mechanisms
- Handle partial failures gracefully
- Use async generators for streaming data
- Implement retry logic with exponential backoff
- Provide meaningful error messages
- Consider performance implications of sequential vs parallel execution

---

## 📚 Summary

This comprehensive guide covers all ES6 features demonstrated in the React Native showcase app:

### Key Benefits of ES6 Features:

1. **Improved Readability**: Destructuring and template literals make code more readable
2. **Reduced Boilerplate**: Spread operator and arrow functions reduce code verbosity
3. **Better Error Handling**: Async/await provides cleaner error handling than callbacks
4. **Functional Programming**: Array methods enable functional programming patterns
5. **Immutability**: Spread operator helps maintain immutable data patterns
6. **Asynchronous Control**: Promises and async/await provide better async flow control

### Integration with React Native:

- **State Management**: Destructuring and spread for immutable state updates
- **Component Props**: Spread operator for passing props efficiently
- **Event Handling**: Arrow functions for proper `this` binding
- **Data Processing**: Array methods for transforming API responses
- **Async Operations**: Async/await for API calls and data loading
- **String Formatting**: Template literals for dynamic content

### Performance Considerations:

- Use memoization for expensive operations
- Prefer parallel execution where possible
- Implement proper error boundaries
- Consider memory usage with large datasets
- Use appropriate data structures for different use cases

For practical implementations and interactive examples, explore the showcase app where these features are demonstrated in real React Native components and screens.