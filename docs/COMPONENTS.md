# React Native Components Documentation

📱 **Comprehensive guide to all React Native components demonstrated in the showcase app**

## 🎯 Overview

This document provides detailed explanations, code examples, and best practices for each React Native component used in the ES6 Showcase app.

---

## 📝 Basic Components

### 1. Text Component

**Purpose**: Display text content with styling options

**Key Features**:
- Text rendering and styling
- Nested text elements
- Text selection and accessibility
- Platform-specific font handling

**Code Example**:
```javascript
import { Text, StyleSheet } from 'react-native';

const TextExample = () => {
  return (
    <Text style={styles.title}>
      Welcome to {/* ES6 template literal */}
      <Text style={styles.highlight}>React Native</Text>
    </Text>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center'
  },
  highlight: {
    color: '#007AFF'
  }
});
```

**Props Demonstrated**:
- `style`: Styling object or array
- `numberOfLines`: Limit text lines
- `ellipsizeMode`: Text truncation behavior
- `selectable`: Enable text selection

**Best Practices**:
- Use StyleSheet for consistent styling
- Consider accessibility with proper font sizes
- Handle text overflow gracefully
- Use semantic text hierarchy

---

### 2. View Component

**Purpose**: Container component for layout and styling

**Key Features**:
- Flexbox layout system
- Background styling
- Border and shadow effects
- Touch handling

**Code Example**:
```javascript
import { View, StyleSheet } from 'react-native';

const ViewExample = () => {
  // ES6 destructuring for responsive design
  const { width } = Dimensions.get('window');
  
  return (
    <View style={[styles.container, { width: width - 32 }]}>
      <View style={styles.header}>
        {/* Header content */}
      </View>
      <View style={styles.content}>
        {/* Main content */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3 // Android shadow
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0'
  },
  content: {
    flex: 1,
    padding: 16
  }
});
```

**Layout Properties**:
- `flex`: Flex grow factor
- `flexDirection`: Layout direction (row/column)
- `justifyContent`: Main axis alignment
- `alignItems`: Cross axis alignment
- `padding/margin`: Spacing control

**Best Practices**:
- Use flex for responsive layouts
- Combine multiple style objects with arrays
- Consider platform-specific shadows
- Optimize nested View structures

---

### 3. Image Component

**Purpose**: Display images from various sources

**Key Features**:
- Multiple image sources (URI, local, base64)
- Resize modes and aspect ratio
- Loading states and error handling
- Performance optimization

**Code Example**:
```javascript
import { Image, StyleSheet, ActivityIndicator } from 'react-native';
import { useState } from 'react';

const ImageExample = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  
  // ES6 object destructuring for image props
  const imageProps = {
    source: { uri: 'https://picsum.photos/150/100' },
    style: styles.image,
    resizeMode: 'cover',
    onLoadStart: () => setIsLoading(true),
    onLoadEnd: () => setIsLoading(false),
    onError: () => {
      setHasError(true);
      setIsLoading(false);
    }
  };
  
  return (
    <View style={styles.container}>
      {isLoading && (
        <ActivityIndicator 
          style={styles.loader} 
          size="small" 
          color="#007AFF" 
        />
      )}
      {!hasError ? (
        <Image {...imageProps} /> {/* ES6 spread operator */}
      ) : (
        <View style={styles.errorContainer}>
          <Text>Failed to load image</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 150,
    height: 100,
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center'
  },
  image: {
    width: '100%',
    height: '100%'
  },
  loader: {
    position: 'absolute',
    zIndex: 1
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFE6E6'
  }
});
```

**Resize Modes**:
- `cover`: Scale to fill container (may crop)
- `contain`: Scale to fit container (may letterbox)
- `stretch`: Stretch to fill container
- `center`: Center image without scaling

**Best Practices**:
- Always handle loading and error states
- Use appropriate resize modes
- Optimize image sizes for performance
- Consider caching for remote images

---

### 4. Button Component

**Purpose**: Interactive button with press handling

**Key Features**:
- Touch feedback and press handling
- Customizable appearance
- Accessibility support
- Disabled state management

**Code Example**:
```javascript
import { Button, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';

const ButtonExample = () => {
  const [isLoading, setIsLoading] = useState(false);
  
  // ES6 async/await for button action
  const handlePress = async () => {
    try {
      setIsLoading(true);
      
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      Alert.alert('Success', 'Operation completed!');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <View style={styles.container}>
      <Button
        title={isLoading ? 'Processing...' : 'Press Me'}
        onPress={handlePress}
        disabled={isLoading}
        color="#007AFF"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 16
  }
});
```

**Props**:
- `title`: Button text
- `onPress`: Press handler function
- `disabled`: Disable interaction
- `color`: Button color (platform-specific)

**Best Practices**:
- Provide clear, action-oriented titles
- Handle loading states appropriately
- Use disabled state during async operations
- Consider accessibility labels

---

## 📝 Input Components

### 5. TextInput Component

**Purpose**: Text input with validation and formatting

**Key Features**:
- Text input and editing
- Input validation
- Keyboard handling
- Placeholder and formatting

**Code Example**:
```javascript
import { TextInput, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

const TextInputExample = () => {
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(true);
  
  // ES6 arrow function with validation
  const validateEmail = (text) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(text);
  };
  
  // ES6 destructuring in event handler
  const handleEmailChange = (text) => {
    setEmail(text);
    setIsValid(validateEmail(text) || text === '');
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Email Address</Text>
      <TextInput
        style={[styles.input, !isValid && styles.inputError]}
        value={email}
        onChangeText={handleEmailChange}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="done"
      />
      {!isValid && (
        <Text style={styles.errorText}>Please enter a valid email</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 16
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF'
  },
  inputError: {
    borderColor: '#FF3B30'
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 14,
    marginTop: 4
  }
});
```

**Key Props**:
- `value`: Controlled input value
- `onChangeText`: Text change handler
- `placeholder`: Placeholder text
- `keyboardType`: Keyboard type (email, numeric, etc.)
- `secureTextEntry`: Password input
- `multiline`: Multi-line input

**Best Practices**:
- Use controlled components with state
- Implement proper validation
- Handle keyboard types appropriately
- Provide clear error messages

---

### 6. Switch Component

**Purpose**: Boolean toggle control

**Key Features**:
- Boolean state toggling
- Platform-specific styling
- Accessibility support
- Custom colors and sizing

**Code Example**:
```javascript
import { Switch, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

const SwitchExample = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoSync: true
  });
  
  // ES6 destructuring and spread operator
  const updateSetting = (key, value) => {
    setSettings(prevSettings => ({
      ...prevSettings,
      [key]: value
    }));
  };
  
  // ES6 array method to render switches
  const settingsConfig = [
    { key: 'notifications', label: 'Push Notifications' },
    { key: 'darkMode', label: 'Dark Mode' },
    { key: 'autoSync', label: 'Auto Sync' }
  ];
  
  return (
    <View style={styles.container}>
      {settingsConfig.map(({ key, label }) => (
        <View key={key} style={styles.settingRow}>
          <Text style={styles.settingLabel}>{label}</Text>
          <Switch
            value={settings[key]}
            onValueChange={(value) => updateSetting(key, value)}
            trackColor={{ false: '#E0E0E0', true: '#81C784' }}
            thumbColor={settings[key] ? '#4CAF50' : '#FFFFFF'}
            ios_backgroundColor="#E0E0E0"
          />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0'
  },
  settingLabel: {
    fontSize: 16,
    color: '#333333',
    flex: 1
  }
});
```

**Props**:
- `value`: Boolean switch state
- `onValueChange`: Change handler
- `trackColor`: Track colors for on/off states
- `thumbColor`: Thumb color
- `disabled`: Disable interaction

**Best Practices**:
- Use for boolean settings only
- Provide clear labels
- Consider platform-specific styling
- Handle state changes immediately

---

### 7. Slider Component

**Purpose**: Range input for numeric values

**Key Features**:
- Numeric range selection
- Customizable appearance
- Step increments
- Real-time value updates

**Code Example**:
```javascript
import { Slider, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

const SliderExample = () => {
  const [volume, setVolume] = useState(50);
  const [brightness, setBrightness] = useState(75);
  
  // ES6 template literals for display
  const formatValue = (value, unit = '%') => `${Math.round(value)}${unit}`;
  
  const sliderConfigs = [
    {
      label: 'Volume',
      value: volume,
      onValueChange: setVolume,
      minimumValue: 0,
      maximumValue: 100,
      step: 1
    },
    {
      label: 'Brightness',
      value: brightness,
      onValueChange: setBrightness,
      minimumValue: 10,
      maximumValue: 100,
      step: 5
    }
  ];
  
  return (
    <View style={styles.container}>
      {sliderConfigs.map(({ label, value, onValueChange, ...sliderProps }) => (
        <View key={label} style={styles.sliderContainer}>
          <View style={styles.labelContainer}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{formatValue(value)}</Text>
          </View>
          <Slider
            style={styles.slider}
            value={value}
            onValueChange={onValueChange}
            minimumTrackTintColor="#007AFF"
            maximumTrackTintColor="#E0E0E0"
            thumbStyle={styles.thumb}
            {...sliderProps} {/* ES6 spread operator */}
          />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  sliderContainer: {
    marginBottom: 24
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  label: {
    fontSize: 16,
    color: '#333333'
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF'
  },
  slider: {
    width: '100%',
    height: 40
  },
  thumb: {
    backgroundColor: '#007AFF',
    width: 20,
    height: 20
  }
});
```

**Props**:
- `value`: Current slider value
- `onValueChange`: Value change handler
- `minimumValue/maximumValue`: Range limits
- `step`: Increment step size
- `minimumTrackTintColor`: Active track color
- `maximumTrackTintColor`: Inactive track color

**Best Practices**:
- Provide visual feedback for current value
- Use appropriate step sizes
- Consider accessibility for touch targets
- Handle real-time updates efficiently

---

## 📋 List Components

### 8. FlatList Component

**Purpose**: Efficient rendering of large lists

**Key Features**:
- Virtual scrolling for performance
- Pull-to-refresh functionality
- Item separators and headers
- Horizontal and vertical scrolling

**Code Example**:
```javascript
import { FlatList, StyleSheet, Text, View, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';

const FlatListExample = () => {
  const [data, setData] = useState([
    { id: '1', title: 'First Item', description: 'Description 1' },
    { id: '2', title: 'Second Item', description: 'Description 2' },
    // ... more items
  ]);
  const [refreshing, setRefreshing] = useState(false);
  
  // ES6 async/await for refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // ES6 spread operator to add new items
      const newItems = [
        { id: Date.now().toString(), title: 'New Item', description: 'Fresh data' },
        ...data
      ];
      setData(newItems);
    } catch (error) {
      console.error('Refresh failed:', error);
    } finally {
      setRefreshing(false);
    }
  }, [data]);
  
  // ES6 destructuring in render function
  const renderItem = ({ item, index }) => (
    <View style={[styles.item, index % 2 === 0 && styles.evenItem]}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );
  
  const renderSeparator = () => <View style={styles.separator} />;
  
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No items found</Text>
    </View>
  );
  
  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={renderSeparator}
      ListEmptyComponent={renderEmpty}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  item: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2
  },
  evenItem: {
    backgroundColor: '#F8F9FA'
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4
  },
  description: {
    fontSize: 14,
    color: '#666666'
  },
  separator: {
    height: 12
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40
  },
  emptyText: {
    fontSize: 16,
    color: '#999999'
  }
});
```

**Key Props**:
- `data`: Array of items to render
- `renderItem`: Function to render each item
- `keyExtractor`: Function to extract unique keys
- `ItemSeparatorComponent`: Separator between items
- `ListEmptyComponent`: Component when list is empty
- `refreshControl`: Pull-to-refresh control

**Performance Tips**:
- Use `keyExtractor` for unique keys
- Implement `getItemLayout` for fixed-size items
- Use `removeClippedSubviews` for large lists
- Optimize `renderItem` function

---

### 9. SectionList Component

**Purpose**: Grouped list with section headers

**Key Features**:
- Sectioned data organization
- Section headers and footers
- Sticky headers
- Performance optimization

**Code Example**:
```javascript
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { useMemo } from 'react';

const SectionListExample = () => {
  // ES6 array methods to organize data
  const rawData = [
    { id: 1, name: 'Apple', category: 'Fruits' },
    { id: 2, name: 'Banana', category: 'Fruits' },
    { id: 3, name: 'Carrot', category: 'Vegetables' },
    { id: 4, name: 'Broccoli', category: 'Vegetables' }
  ];
  
  // ES6 reduce to group by category
  const sections = useMemo(() => {
    const grouped = rawData.reduce((acc, item) => {
      const { category } = item;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {});
    
    // ES6 Object.entries and map
    return Object.entries(grouped).map(([title, data]) => ({
      title,
      data
    }));
  }, []);
  
  // ES6 destructuring in render functions
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.name}</Text>
    </View>
  );
  
  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
  
  const renderSectionFooter = ({ section }) => (
    <View style={styles.sectionFooter}>
      <Text style={styles.footerText}>
        {/* ES6 template literal */}
        {`${section.data.length} item${section.data.length !== 1 ? 's' : ''}`}
      </Text>
    </View>
  );
  
  return (
    <SectionList
      sections={sections}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      renderSectionFooter={renderSectionFooter}
      keyExtractor={(item) => item.id.toString()}
      stickySectionHeadersEnabled={true}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  sectionHeader: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 6,
    marginBottom: 8
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF'
  },
  item: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    marginLeft: 16,
    marginBottom: 4,
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF'
  },
  itemText: {
    fontSize: 16,
    color: '#333333'
  },
  sectionFooter: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 16
  },
  footerText: {
    fontSize: 12,
    color: '#666666',
    fontStyle: 'italic'
  }
});
```

**Key Props**:
- `sections`: Array of section objects
- `renderItem`: Function to render items
- `renderSectionHeader`: Function to render section headers
- `renderSectionFooter`: Function to render section footers
- `stickySectionHeadersEnabled`: Sticky headers behavior

**Best Practices**:
- Group related data logically
- Use sticky headers for navigation
- Optimize section rendering
- Provide clear section titles

---

## 📱 Layout Components

### 10. ScrollView Component

**Purpose**: Scrollable container for content

**Key Features**:
- Vertical and horizontal scrolling
- Zoom and pan gestures
- Scroll indicators
- Content insets and offsets

**Code Example**:
```javascript
import { ScrollView, StyleSheet, Text, View, Dimensions } from 'react-native';
import { useState } from 'react';

const ScrollViewExample = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const { height } = Dimensions.get('window');
  
  // ES6 array method to generate content
  const contentItems = Array.from({ length: 20 }, (_, index) => ({
    id: index,
    title: `Item ${index + 1}`,
    content: `This is the content for item ${index + 1}`
  }));
  
  // ES6 destructuring in scroll handler
  const handleScroll = ({ nativeEvent }) => {
    const { contentOffset } = nativeEvent;
    setScrollPosition(contentOffset.y);
  };
  
  return (
    <View style={styles.container}>
      {/* Scroll position indicator */}
      <View style={styles.indicator}>
        <Text style={styles.indicatorText}>
          {/* ES6 template literal */}
          Scroll Position: {Math.round(scrollPosition)}px
        </Text>
      </View>
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={true}
        bounces={true}
        alwaysBounceVertical={false}
      >
        {contentItems.map(({ id, title, content }) => (
          <View key={id} style={styles.item}>
            <Text style={styles.itemTitle}>{title}</Text>
            <Text style={styles.itemContent}>{content}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA'
  },
  indicator: {
    backgroundColor: '#007AFF',
    padding: 8,
    alignItems: 'center'
  },
  indicatorText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600'
  },
  scrollView: {
    flex: 1
  },
  contentContainer: {
    padding: 16
  },
  item: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8
  },
  itemContent: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20
  }
});
```

**Key Props**:
- `contentContainerStyle`: Style for scroll content
- `onScroll`: Scroll event handler
- `scrollEventThrottle`: Scroll event frequency
- `showsVerticalScrollIndicator`: Show scroll indicator
- `bounces`: Enable bounce effect
- `horizontal`: Enable horizontal scrolling

**Performance Considerations**:
- Use FlatList for large datasets
- Throttle scroll events appropriately
- Avoid heavy computations in scroll handlers
- Consider content size and memory usage

---

### 11. SafeAreaView Component

**Purpose**: Handle device safe areas (notches, status bars)

**Key Features**:
- Automatic safe area detection
- Platform-specific behavior
- Flexible edge handling
- Status bar integration

**Code Example**:
```javascript
import { SafeAreaView, StyleSheet, Text, View, StatusBar, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SafeAreaExample = () => {
  // ES6 destructuring for safe area insets
  const { top, bottom, left, right } = useSafeAreaInsets();
  
  // ES6 object with computed properties
  const safeAreaInfo = {
    top: `${top}px`,
    bottom: `${bottom}px`,
    left: `${left}px`,
    right: `${right}px`,
    platform: Platform.OS
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Safe Area Demo</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.subtitle}>Safe Area Insets:</Text>
        
        {/* ES6 Object.entries to render insets */}
        {Object.entries(safeAreaInfo).map(([key, value]) => (
          <View key={key} style={styles.insetRow}>
            <Text style={styles.insetLabel}>{key}:</Text>
            <Text style={styles.insetValue}>{value}</Text>
          </View>
        ))}
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>Content respects safe areas</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 16,
    alignItems: 'center'
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF'
  },
  content: {
    flex: 1,
    padding: 16
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16
  },
  insetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0'
  },
  insetLabel: {
    fontSize: 16,
    color: '#666666',
    textTransform: 'capitalize'
  },
  insetValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF'
  },
  footer: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0'
  },
  footerText: {
    fontSize: 14,
    color: '#666666'
  }
});
```

**Best Practices**:
- Always use SafeAreaView as root container
- Consider platform-specific safe areas
- Test on devices with notches/dynamic islands
- Handle orientation changes appropriately

---

### 12. Modal Component

**Purpose**: Overlay presentation for dialogs and sheets

**Key Features**:
- Full-screen and partial overlays
- Animation and presentation styles
- Backdrop handling
- Keyboard avoidance

**Code Example**:
```javascript
import { Modal, StyleSheet, Text, View, TouchableOpacity, Animated } from 'react-native';
import { useState, useRef, useEffect } from 'react';

const ModalExample = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [modalType, setModalType] = useState('alert');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  // ES6 object with modal configurations
  const modalConfigs = {
    alert: {
      title: 'Alert Modal',
      content: 'This is an alert-style modal with important information.',
      animationType: 'fade'
    },
    sheet: {
      title: 'Bottom Sheet',
      content: 'This modal slides up from the bottom like a sheet.',
      animationType: 'slide'
    },
    fullscreen: {
      title: 'Fullscreen Modal',
      content: 'This modal covers the entire screen.',
      animationType: 'slide'
    }
  };
  
  // ES6 destructuring for current config
  const { title, content, animationType } = modalConfigs[modalType];
  
  // ES6 arrow function for modal animation
  const showModal = (type) => {
    setModalType(type);
    setIsVisible(true);
    
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true
    }).start();
  };
  
  const hideModal = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true
    }).start(() => {
      setIsVisible(false);
    });
  };
  
  return (
    <View style={styles.container}>
      {/* Modal trigger buttons */}
      <View style={styles.buttonContainer}>
        {/* ES6 Object.keys to render buttons */}
        {Object.keys(modalConfigs).map((type) => (
          <TouchableOpacity
            key={type}
            style={styles.button}
            onPress={() => showModal(type)}
          >
            <Text style={styles.buttonText}>
              {/* ES6 template literal with capitalization */}
              Show {type.charAt(0).toUpperCase() + type.slice(1)} Modal
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Modal
        visible={isVisible}
        animationType={animationType}
        transparent={modalType === 'alert'}
        onRequestClose={hideModal}
      >
        <View style={[
          styles.modalContainer,
          modalType === 'alert' && styles.alertContainer
        ]}>
          <Animated.View style={[
            styles.modalContent,
            modalType === 'alert' && styles.alertContent,
            { opacity: fadeAnim }
          ]}>
            <Text style={styles.modalTitle}>{title}</Text>
            <Text style={styles.modalText}>{content}</Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton]}
                onPress={hideModal}
              >
                <Text style={styles.cancelButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center'
  },
  buttonContainer: {
    gap: 12
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600'
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },
  alertContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContent: {
    flex: 1,
    padding: 20
  },
  alertContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    maxWidth: 300,
    width: '90%'
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
    textAlign: 'center'
  },
  modalText: {
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 20
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'center'
  },
  cancelButton: {
    backgroundColor: '#FF3B30'
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600'
  }
});
```

**Key Props**:
- `visible`: Modal visibility state
- `animationType`: Animation style (slide, fade, none)
- `transparent`: Transparent background
- `onRequestClose`: Android back button handler
- `presentationStyle`: iOS presentation style

**Best Practices**:
- Handle Android back button with onRequestClose
- Use appropriate animation types
- Consider keyboard behavior
- Provide clear close mechanisms

---

## 🎯 Interactive Components

### 13. TouchableOpacity Component

**Purpose**: Touchable wrapper with opacity feedback

**Key Features**:
- Touch feedback with opacity
- Customizable active opacity
- Accessibility support
- Nested touchable handling

**Code Example**:
```javascript
import { TouchableOpacity, StyleSheet, Text, View, Alert } from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

const TouchableOpacityExample = () => {
  const [pressCount, setPressCount] = useState(0);
  const [lastPressed, setLastPressed] = useState(null);
  
  // ES6 arrow function with destructuring
  const handlePress = (buttonId) => {
    setPressCount(prev => prev + 1);
    setLastPressed(buttonId);
    
    // ES6 template literal for alert
    Alert.alert(
      'Button Pressed',
      `You pressed ${buttonId}. Total presses: ${pressCount + 1}`
    );
  };
  
  // ES6 array of button configurations
  const buttons = [
    {
      id: 'primary',
      title: 'Primary Action',
      icon: 'checkmark-circle',
      color: '#007AFF',
      activeOpacity: 0.7
    },
    {
      id: 'secondary',
      title: 'Secondary Action',
      icon: 'information-circle',
      color: '#34C759',
      activeOpacity: 0.8
    },
    {
      id: 'danger',
      title: 'Danger Action',
      icon: 'warning',
      color: '#FF3B30',
      activeOpacity: 0.6
    }
  ];
  
  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          {/* ES6 template literals */}
          Total Presses: {pressCount}
        </Text>
        {lastPressed && (
          <Text style={styles.lastPressedText}>
            Last Pressed: {lastPressed}
          </Text>
        )}
      </View>
      
      <View style={styles.buttonContainer}>
        {/* ES6 destructuring in map */}
        {buttons.map(({ id, title, icon, color, activeOpacity }) => (
          <TouchableOpacity
            key={id}
            style={[styles.button, { backgroundColor: color }]}
            activeOpacity={activeOpacity}
            onPress={() => handlePress(id)}
            accessibilityLabel={title}
            accessibilityRole="button"
          >
            <Ionicons name={icon} size={24} color="#FFFFFF" />
            <Text style={styles.buttonText}>{title}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {/* Custom shaped touchable */}
      <TouchableOpacity
        style={styles.circleButton}
        activeOpacity={0.8}
        onPress={() => handlePress('circle')}
      >
        <Ionicons name="add" size={32} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8F9FA'
  },
  infoContainer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center'
  },
  infoText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333'
  },
  lastPressedText: {
    fontSize: 14,
    color: '#666666',
    marginTop: 4
  },
  buttonContainer: {
    gap: 12,
    marginBottom: 20
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
    flex: 1
  },
  circleButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8
  }
});
```

**Key Props**:
- `activeOpacity`: Opacity when pressed (0-1)
- `onPress`: Press handler function
- `disabled`: Disable touch interaction
- `accessibilityLabel`: Accessibility description
- `accessibilityRole`: Accessibility role

**Best Practices**:
- Use appropriate activeOpacity values (0.6-0.8)
- Provide accessibility labels
- Handle disabled states visually
- Consider touch target sizes (minimum 44px)

---

### 14. Pressable Component

**Purpose**: Modern touchable component with advanced feedback

**Key Features**:
- Multiple interaction states
- Customizable feedback
- Hit area configuration
- Advanced gesture handling

**Code Example**:
```javascript
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';

const PressableExample = () => {
  const [interactions, setInteractions] = useState([]);
  
  // ES6 arrow function to log interactions
  const logInteraction = (type, target) => {
    const timestamp = new Date().toLocaleTimeString();
    setInteractions(prev => [
      { type, target, timestamp, id: Date.now() },
      ...prev.slice(0, 4) // Keep only last 5 interactions
    ]);
  };
  
  // ES6 function that returns style based on state
  const getButtonStyle = ({ pressed, hovered, focused }) => [
    styles.pressableButton,
    pressed && styles.pressed,
    hovered && styles.hovered,
    focused && styles.focused
  ];
  
  const getTextStyle = ({ pressed }) => [
    styles.pressableText,
    pressed && styles.pressedText
  ];
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pressable Interactions</Text>
      
      {/* Basic Pressable */}
      <Pressable
        style={getButtonStyle}
        onPress={() => logInteraction('Press', 'Basic Button')}
        onPressIn={() => logInteraction('Press In', 'Basic Button')}
        onPressOut={() => logInteraction('Press Out', 'Basic Button')}
        onLongPress={() => logInteraction('Long Press', 'Basic Button')}
        delayLongPress={1000}
      >
        {({ pressed }) => (
          <Text style={getTextStyle({ pressed })}>
            Basic Pressable
          </Text>
        )}
      </Pressable>
      
      {/* Pressable with hit area */}
      <Pressable
        style={styles.smallButton}
        hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
        onPress={() => logInteraction('Press', 'Small Button')}
      >
        <Text style={styles.smallButtonText}>Small Button (Large Hit Area)</Text>
      </Pressable>
      
      {/* Custom feedback Pressable */}
      <Pressable
        style={({ pressed }) => [
          styles.customButton,
          {
            transform: [{ scale: pressed ? 0.95 : 1 }],
            backgroundColor: pressed ? '#FF6B6B' : '#007AFF'
          }
        ]}
        onPress={() => logInteraction('Press', 'Custom Button')}
        android_ripple={{ color: '#FFFFFF', borderless: false }}
      >
        <Text style={styles.customButtonText}>Custom Feedback</Text>
      </Pressable>
      
      {/* Interaction log */}
      <View style={styles.logContainer}>
        <Text style={styles.logTitle}>Recent Interactions:</Text>
        {interactions.length === 0 ? (
          <Text style={styles.noInteractions}>No interactions yet</Text>
        ) : (
          interactions.map(({ id, type, target, timestamp }) => (
            <View key={id} style={styles.logItem}>
              <Text style={styles.logText}>
                {/* ES6 template literal */}
                {`${timestamp} - ${type} on ${target}`}
              </Text>
            </View>
          ))
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8F9FA'
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 20,
    textAlign: 'center'
  },
  pressableButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  pressed: {
    backgroundColor: '#0056CC',
    shadowOpacity: 0.2,
    elevation: 6
  },
  hovered: {
    backgroundColor: '#0066FF'
  },
  focused: {
    borderWidth: 2,
    borderColor: '#FFD700'
  },
  pressableText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600'
  },
  pressedText: {
    color: '#E6F3FF'
  },
  smallButton: {
    backgroundColor: '#34C759',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 12,
    alignSelf: 'center'
  },
  smallButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600'
  },
  customButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20
  },
  customButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600'
  },
  logContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    maxHeight: 200
  },
  logTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8
  },
  noInteractions: {
    fontSize: 14,
    color: '#999999',
    fontStyle: 'italic',
    textAlign: 'center'
  },
  logItem: {
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0'
  },
  logText: {
    fontSize: 12,
    color: '#666666',
    fontFamily: 'monospace'
  }
});
```

**Key Props**:
- `onPress`: Press handler
- `onPressIn/onPressOut`: Press state handlers
- `onLongPress`: Long press handler
- `hitSlop`: Extend touchable area
- `android_ripple`: Android ripple effect
- `delayLongPress`: Long press delay

**Advanced Features**:
- State-based styling with function children
- Hit area extension with hitSlop
- Platform-specific ripple effects
- Multiple interaction event handlers

---

### 15. ActivityIndicator Component

**Purpose**: Loading spinner for async operations

**Key Features**:
- Platform-specific styling
- Customizable size and color
- Animation control
- Overlay presentations

**Code Example**:
```javascript
import { ActivityIndicator, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';

const ActivityIndicatorExample = () => {
  const [loadingStates, setLoadingStates] = useState({
    basic: false,
    overlay: false,
    inline: false
  });
  
  // ES6 async function to simulate loading
  const simulateLoading = async (type, duration = 3000) => {
    setLoadingStates(prev => ({ ...prev, [type]: true }));
    
    try {
      await new Promise(resolve => setTimeout(resolve, duration));
    } finally {
      setLoadingStates(prev => ({ ...prev, [type]: false }));
    }
  };
  
  // ES6 destructuring for loading states
  const { basic, overlay, inline } = loadingStates;
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activity Indicators</Text>
      
      {/* Basic indicators with different sizes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Different Sizes</Text>
        <View style={styles.indicatorRow}>
          <View style={styles.indicatorContainer}>
            <ActivityIndicator size="small" color="#007AFF" />
            <Text style={styles.indicatorLabel}>Small</Text>
          </View>
          <View style={styles.indicatorContainer}>
            <ActivityIndicator size="large" color="#34C759" />
            <Text style={styles.indicatorLabel}>Large</Text>
          </View>
          <View style={styles.indicatorContainer}>
            <ActivityIndicator size={50} color="#FF6B6B" />
            <Text style={styles.indicatorLabel}>Custom (50)</Text>
          </View>
        </View>
      </View>
      
      {/* Interactive loading examples */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Interactive Examples</Text>
        
        {/* Basic loading button */}
        <TouchableOpacity
          style={[styles.button, basic && styles.buttonLoading]}
          onPress={() => simulateLoading('basic')}
          disabled={basic}
        >
          {basic ? (
            <View style={styles.buttonContent}>
              <ActivityIndicator size="small" color="#FFFFFF" />
              <Text style={styles.buttonText}>Loading...</Text>
            </View>
          ) : (
            <Text style={styles.buttonText}>Start Basic Loading</Text>
          )}
        </TouchableOpacity>
        
        {/* Inline loading */}
        <View style={styles.inlineContainer}>
          <Text style={styles.inlineText}>Data Status: </Text>
          {inline ? (
            <View style={styles.inlineLoading}>
              <ActivityIndicator size="small" color="#007AFF" />
              <Text style={styles.inlineLoadingText}>Refreshing...</Text>
            </View>
          ) : (
            <TouchableOpacity onPress={() => simulateLoading('inline', 2000)}>
              <Text style={styles.refreshText}>Tap to refresh</Text>
            </TouchableOpacity>
          )}
        </View>
        
        {/* Overlay loading trigger */}
        <TouchableOpacity
          style={styles.overlayButton}
          onPress={() => simulateLoading('overlay', 4000)}
          disabled={overlay}
        >
          <Text style={styles.buttonText}>Show Overlay Loading</Text>
        </TouchableOpacity>
      </View>
      
      {/* Color variations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Color Variations</Text>
        <View style={styles.colorRow}>
          {/* ES6 array of colors */}
          {['#007AFF', '#34C759', '#FF6B6B', '#FF9500', '#AF52DE'].map((color, index) => (
            <View key={color} style={[styles.colorContainer, { backgroundColor: color + '20' }]}>
              <ActivityIndicator size="small" color={color} />
            </View>
          ))}
        </View>
      </View>
      
      {/* Overlay loading */}
      {overlay && (
        <View style={styles.overlay}>
          <View style={styles.overlayContent}>
            <ActivityIndicator size="large" color="#FFFFFF" />
            <Text style={styles.overlayText}>Processing...</Text>
            <Text style={styles.overlaySubtext}>Please wait while we process your request</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8F9FA'
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 20,
    textAlign: 'center'
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12
  },
  indicatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  indicatorContainer: {
    alignItems: 'center',
    padding: 16
  },
  indicatorLabel: {
    fontSize: 12,
    color: '#666666',
    marginTop: 8
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12
  },
  buttonLoading: {
    backgroundColor: '#0056CC'
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8
  },
  inlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12
  },
  inlineText: {
    fontSize: 16,
    color: '#333333'
  },
  inlineLoading: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  inlineLoadingText: {
    fontSize: 14,
    color: '#007AFF',
    marginLeft: 8
  },
  refreshText: {
    fontSize: 14,
    color: '#007AFF',
    textDecorationLine: 'underline'
  },
  overlayButton: {
    backgroundColor: '#FF6B6B',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center'
  },
  colorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  colorContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center'
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  overlayContent: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 200
  },
  overlayText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16
  },
  overlaySubtext: {
    color: '#CCCCCC',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8
  }
});
```

**Key Props**:
- `size`: Spinner size ('small', 'large', or number)
- `color`: Spinner color
- `animating`: Control animation (default: true)
- `hidesWhenStopped`: Hide when not animating (iOS only)

**Usage Patterns**:
- Inline loading states
- Overlay loading screens
- Button loading indicators
- List refresh indicators

**Best Practices**:
- Always provide loading context
- Use appropriate sizes for the UI
- Consider accessibility for screen readers
- Handle loading state cleanup properly

---

## 📚 Summary

This comprehensive guide covers all React Native components demonstrated in the ES6 Showcase app. Each component includes:

- **Detailed explanations** of purpose and features
- **Complete code examples** with ES6 integration
- **Styling patterns** and best practices
- **Performance considerations** and optimization tips
- **Accessibility guidelines** for inclusive design

The components are organized by category to help you understand their relationships and use cases. All examples demonstrate real-world usage patterns combined with modern ES6 JavaScript features.

### Key Takeaways:

1. **Component Composition**: Build complex UIs by combining simple components
2. **State Management**: Use hooks and context for component state
3. **Performance**: Optimize rendering with proper key extraction and memoization
4. **Accessibility**: Always consider screen readers and touch targets
5. **Platform Differences**: Handle iOS and Android specific behaviors
6. **ES6 Integration**: Leverage modern JavaScript features for cleaner code

For more detailed examples and interactive demonstrations, explore the showcase app screens where these components are implemented with full ES6 feature integration.