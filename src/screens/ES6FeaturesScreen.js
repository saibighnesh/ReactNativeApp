import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { stringMethods, arrayUtils, promiseUtils, asyncUtils, destructuringUtils, spreadUtils } from '../utils/es6Utils';

const { width } = Dimensions.get('window');

const ES6FeaturesScreen = ({ navigation }) => {
  // ES6 destructuring from context
  const { theme } = useAppContext();
  
  // ES6 destructuring with default values
  const [demoStates, setDemoStates] = useState({
    selectedFeature: 'destructuring',
    inputText: 'Hello ES6 World',
    arrayData: [1, 2, 3, 4, 5],
    objectData: { name: 'John', age: 30, city: 'New York' },
    promiseResult: null,
    asyncResult: null,
    isLoading: false,
    ...{} // Spread operator demonstration
  });

  // ES6 destructuring assignment
  const {
    selectedFeature,
    inputText,
    arrayData,
    objectData,
    promiseResult,
    asyncResult,
    isLoading
  } = demoStates;

  // ES6 arrow function with destructuring parameters
  const updateDemoState = (updates) => {
    setDemoStates(prevState => ({
      ...prevState, // ES6 spread operator
      ...updates
    }));
  };

  // ES6 Features categories using object shorthand
  const es6Features = {
    destructuring: 'Destructuring',
    spread: 'Spread Operator',
    strings: 'String Methods',
    arrays: 'Array Methods',
    promises: 'Promises',
    async: 'Async/Await'
  };

  // ES6 Destructuring Examples
  const renderDestructuringDemo = () => {
    // Object destructuring with renaming and defaults
    const { name: userName, age: userAge, city = 'Unknown', country = 'USA' } = objectData;
    
    // Array destructuring with rest operator
    const [first, second, ...rest] = arrayData;
    
    // Nested destructuring example
    const complexObject = {
      user: { profile: { firstName: 'Jane', lastName: 'Doe' } },
      settings: { theme: 'dark', notifications: true }
    };
    
    const {
      user: { profile: { firstName, lastName } },
      settings: { theme: userTheme, notifications }
    } = complexObject;

    return (
      <View style={styles.featureContainer}>
        <Text style={[styles.featureTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
          Destructuring Assignment
        </Text>
        
        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Object Destructuring:</Text>
          <Text style={styles.codeText}>
            {`const { name: userName, age: userAge, city = 'Unknown' } = objectData;`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>User Name: {userName}</Text>
          <Text style={styles.resultText}>User Age: {userAge}</Text>
          <Text style={styles.resultText}>City: {city}</Text>
          <Text style={styles.resultText}>Country: {country}</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Array Destructuring:</Text>
          <Text style={styles.codeText}>
            {`const [first, second, ...rest] = arrayData;`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>First: {first}</Text>
          <Text style={styles.resultText}>Second: {second}</Text>
          <Text style={styles.resultText}>Rest: [{rest.join(', ')}]</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Nested Destructuring:</Text>
          <Text style={styles.codeText}>
            {`const { user: { profile: { firstName, lastName } } } = complexObject;`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>First Name: {firstName}</Text>
          <Text style={styles.resultText}>Last Name: {lastName}</Text>
          <Text style={styles.resultText}>Theme: {userTheme}</Text>
          <Text style={styles.resultText}>Notifications: {notifications.toString()}</Text>
        </View>
      </View>
    );
  };

  // ES6 Spread Operator Examples
  const renderSpreadDemo = () => {
    // Array spreading
    const array1 = [1, 2, 3];
    const array2 = [4, 5, 6];
    const combinedArray = [...array1, ...array2];
    const arrayWithNew = [...arrayData, 6, 7, 8];
    
    // Object spreading
    const baseObject = { a: 1, b: 2 };
    const extendedObject = { ...baseObject, c: 3, d: 4 };
    const mergedObject = { ...objectData, country: 'USA', isActive: true };
    
    // Function arguments spreading
    const numbers = [10, 20, 30, 40, 50];
    const sum = spreadUtils.calculateSum(...numbers);

    return (
      <View style={styles.featureContainer}>
        <Text style={[styles.featureTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
          Spread Operator (...)
        </Text>
        
        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Array Spreading:</Text>
          <Text style={styles.codeText}>
            {`const combinedArray = [...array1, ...array2];`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>Array1: [{array1.join(', ')}]</Text>
          <Text style={styles.resultText}>Array2: [{array2.join(', ')}]</Text>
          <Text style={styles.resultText}>Combined: [{combinedArray.join(', ')}]</Text>
          <Text style={styles.resultText}>With New: [{arrayWithNew.join(', ')}]</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Object Spreading:</Text>
          <Text style={styles.codeText}>
            {`const extendedObject = { ...baseObject, c: 3, d: 4 };`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>Base: {JSON.stringify(baseObject)}</Text>
          <Text style={styles.resultText}>Extended: {JSON.stringify(extendedObject)}</Text>
          <Text style={styles.resultText}>Merged: {JSON.stringify(mergedObject)}</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Function Arguments:</Text>
          <Text style={styles.codeText}>
            {`const sum = calculateSum(...numbers);`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>Numbers: [{numbers.join(', ')}]</Text>
          <Text style={styles.resultText}>Sum: {sum}</Text>
        </View>
      </View>
    );
  };

  // ES6 String Methods Examples
  const renderStringMethodsDemo = () => {
    // Template literals
    const greeting = stringMethods.createGreeting('Developer', 'morning');
    
    // String padding
    const formattedId = stringMethods.formatId(42);
    const formattedPrice = stringMethods.formatPrice(29.99);
    
    // String search methods
    const searchResults = stringMethods.searchInText(inputText, 'ES6');
    
    // Progress bar with repeat
    const progressBar = stringMethods.createProgressBar(75);

    return (
      <View style={styles.featureContainer}>
        <Text style={[styles.featureTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
          String Methods & Template Literals
        </Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Test String:</Text>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={(text) => updateDemoState({ inputText: text })}
            placeholder="Enter text to test string methods"
          />
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Template Literals:</Text>
          <Text style={styles.codeText}>
            {`const greeting = \`Good morning, \${name}! Welcome...\`;`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Result:</Text>
          <Text style={styles.resultText}>{greeting}</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>String Padding:</Text>
          <Text style={styles.codeText}>
            {`String(id).padStart(4, '0')`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>Formatted ID: {formattedId}</Text>
          <Text style={styles.resultText}>Formatted Price: {formattedPrice}</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>String Search Methods:</Text>
          <Text style={styles.codeText}>
            {`text.includes('ES6'), text.startsWith('Hello')`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Search Results for 'ES6':</Text>
          <Text style={styles.resultText}>Includes: {searchResults.includes.toString()}</Text>
          <Text style={styles.resultText}>Starts with: {searchResults.startsWith.toString()}</Text>
          <Text style={styles.resultText}>Ends with: {searchResults.endsWith.toString()}</Text>
          <Text style={styles.resultText}>Index: {searchResults.indexOf}</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>String Repeat:</Text>
          <Text style={styles.codeText}>
            {`'█'.repeat(filled) + ' '.repeat(empty)`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Progress Bar (75%):</Text>
          <Text style={[styles.resultText, { fontFamily: 'monospace' }]}>{progressBar}</Text>
        </View>
      </View>
    );
  };

  // ES6 Array Methods Examples
  const renderArrayMethodsDemo = () => {
    // Array methods demonstrations
    const doubled = arrayData.map(x => x * 2);
    const evens = arrayData.filter(x => x % 2 === 0);
    const sum = arrayData.reduce((acc, curr) => acc + curr, 0);
    const found = arrayData.find(x => x > 3);
    const hasEven = arrayData.some(x => x % 2 === 0);
    const allPositive = arrayData.every(x => x > 0);
    
    // Complex array operations
    const complexArray = [
      { name: 'Alice', score: 85, active: true },
      { name: 'Bob', score: 92, active: false },
      { name: 'Charlie', score: 78, active: true },
      { name: 'Diana', score: 96, active: true }
    ];
    
    const activeUsers = complexArray.filter(({ active }) => active);
    const topScorers = complexArray
      .filter(user => user.score > 80)
      .map(({ name, score }) => ({ name, score }))
      .sort((a, b) => b.score - a.score);

    return (
      <View style={styles.featureContainer}>
        <Text style={[styles.featureTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
          Array Methods
        </Text>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Original Array:</Text>
          <Text style={styles.resultText}>[{arrayData.join(', ')}]</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Map, Filter, Reduce:</Text>
          <Text style={styles.codeText}>
            {`array.map(x => x * 2)`}
          </Text>
          <Text style={styles.codeText}>
            {`array.filter(x => x % 2 === 0)`}
          </Text>
          <Text style={styles.codeText}>
            {`array.reduce((acc, curr) => acc + curr, 0)`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>Doubled: [{doubled.join(', ')}]</Text>
          <Text style={styles.resultText}>Evens: [{evens.join(', ')}]</Text>
          <Text style={styles.resultText}>Sum: {sum}</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Find, Some, Every:</Text>
          <Text style={styles.codeText}>
            {`array.find(x => x > 3)`}
          </Text>
          <Text style={styles.codeText}>
            {`array.some(x => x % 2 === 0)`}
          </Text>
          <Text style={styles.codeText}>
            {`array.every(x => x > 0)`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Results:</Text>
          <Text style={styles.resultText}>First > 3: {found}</Text>
          <Text style={styles.resultText}>Has Even: {hasEven.toString()}</Text>
          <Text style={styles.resultText}>All Positive: {allPositive.toString()}</Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Complex Chaining:</Text>
          <Text style={styles.codeText}>
            {`users.filter(({active}) => active).map(({name, score}) => ({name, score}))`}
          </Text>
        </View>
        
        <View style={styles.resultBlock}>
          <Text style={styles.resultTitle}>Active Users:</Text>
          {activeUsers.map((user, index) => (
            <Text key={index} style={styles.resultText}>
              {user.name} (Score: {user.score})
            </Text>
          ))}
          <Text style={styles.resultTitle}>Top Scorers (>80):</Text>
          {topScorers.map((user, index) => (
            <Text key={index} style={styles.resultText}>
              {index + 1}. {user.name}: {user.score}
            </Text>
          ))}
        </View>
      </View>
    );
  };

  // ES6 Promises Examples
  const renderPromisesDemo = () => {
    const handlePromiseDemo = () => {
      updateDemoState({ isLoading: true, promiseResult: null });
      
      // Promise chain example
      promiseUtils.simulateApiCall({ message: 'Hello from Promise!' }, false, 1500)
        .then(result => {
          updateDemoState({ 
            promiseResult: `Success: ${result.data.message}`,
            isLoading: false 
          });
        })
        .catch(error => {
          updateDemoState({ 
            promiseResult: `Error: ${error.message}`,
            isLoading: false 
          });
        });
    };

    const handlePromiseAllDemo = async () => {
      updateDemoState({ isLoading: true, promiseResult: null });
      
      try {
        const urls = ['api/users', 'api/posts', 'api/comments'];
        const result = await promiseUtils.fetchMultipleData(urls);
        
        if (result.success) {
          updateDemoState({ 
            promiseResult: `Promise.all completed: ${result.count} requests successful`,
            isLoading: false 
          });
        } else {
          updateDemoState({ 
            promiseResult: `Promise.all failed: ${result.error}`,
            isLoading: false 
          });
        }
      } catch (error) {
        updateDemoState({ 
          promiseResult: `Error: ${error.message}`,
          isLoading: false 
        });
      }
    };

    return (
      <View style={styles.featureContainer}>
        <Text style={[styles.featureTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
          Promises
        </Text>
        
        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Promise Creation:</Text>
          <Text style={styles.codeText}>
            {`new Promise((resolve, reject) => {\n  setTimeout(() => resolve(data), 1000);\n})`}
          </Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Promise Chaining:</Text>
          <Text style={styles.codeText}>
            {`promise.then(result => {\n  return processResult(result);\n}).catch(error => {\n  handleError(error);\n})`}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.demoButton} 
            onPress={handlePromiseDemo}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>Test Promise Chain</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.demoButton} 
            onPress={handlePromiseAllDemo}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>Test Promise.all</Text>
          </TouchableOpacity>
        </View>
        
        {isLoading && (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        )}
        
        {promiseResult && (
          <View style={styles.resultBlock}>
            <Text style={styles.resultTitle}>Promise Result:</Text>
            <Text style={styles.resultText}>{promiseResult}</Text>
          </View>
        )}
      </View>
    );
  };

  // ES6 Async/Await Examples
  const renderAsyncAwaitDemo = () => {
    const handleAsyncDemo = async () => {
      updateDemoState({ isLoading: true, asyncResult: null });
      
      try {
        // Sequential async operations
        const userResult = await asyncUtils.fetchUserData(123);
        
        if (userResult.success) {
          const userData = userResult.data;
          updateDemoState({ 
            asyncResult: `User fetched: ${userData.name} (${userData.email})`,
            isLoading: false 
          });
        } else {
          updateDemoState({ 
            asyncResult: `Error: ${userResult.error}`,
            isLoading: false 
          });
        }
      } catch (error) {
        updateDemoState({ 
          asyncResult: `Async Error: ${error.message}`,
          isLoading: false 
        });
      }
    };

    const handleParallelAsyncDemo = async () => {
      updateDemoState({ isLoading: true, asyncResult: null });
      
      try {
        const userIds = [1, 2, 3];
        const result = await asyncUtils.processUserParallel(userIds);
        
        if (result.success) {
          const successCount = result.data.filter(r => r.success).length;
          updateDemoState({ 
            asyncResult: `Parallel processing: ${successCount}/${userIds.length} users processed`,
            isLoading: false 
          });
        } else {
          updateDemoState({ 
            asyncResult: `Parallel Error: ${result.error}`,
            isLoading: false 
          });
        }
      } catch (error) {
        updateDemoState({ 
          asyncResult: `Async Error: ${error.message}`,
          isLoading: false 
        });
      }
    };

    return (
      <View style={styles.featureContainer}>
        <Text style={[styles.featureTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
          Async/Await
        </Text>
        
        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Async Function:</Text>
          <Text style={styles.codeText}>
            {`async function fetchData() {\n  try {\n    const result = await apiCall();\n    return result;\n  } catch (error) {\n    handleError(error);\n  }\n}`}
          </Text>
        </View>

        <View style={styles.codeBlock}>
          <Text style={styles.codeTitle}>Sequential vs Parallel:</Text>
          <Text style={styles.codeText}>
            {`// Sequential\nconst user1 = await fetchUser(1);\nconst user2 = await fetchUser(2);\n\n// Parallel\nconst [user1, user2] = await Promise.all([\n  fetchUser(1), fetchUser(2)\n]);`}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.demoButton} 
            onPress={handleAsyncDemo}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>Sequential Async</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.demoButton} 
            onPress={handleParallelAsyncDemo}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>Parallel Async</Text>
          </TouchableOpacity>
        </View>
        
        {isLoading && (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Processing async operations...</Text>
          </View>
        )}
        
        {asyncResult && (
          <View style={styles.resultBlock}>
            <Text style={styles.resultTitle}>Async Result:</Text>
            <Text style={styles.resultText}>{asyncResult}</Text>
          </View>
        )}
      </View>
    );
  };

  // Feature renderers using ES6 object with computed property names
  const featureRenderers = {
    destructuring: renderDestructuringDemo,
    spread: renderSpreadDemo,
    strings: renderStringMethodsDemo,
    arrays: renderArrayMethodsDemo,
    promises: renderPromisesDemo,
    async: renderAsyncAwaitDemo
  };

  // ES6 template literals for dynamic styling
  const dynamicStyles = {
    container: {
      backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F8F9FA'
    }
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      {/* Feature Navigation */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {/* ES6 Object.entries with destructuring */}
          {Object.entries(es6Features).map(([key, title]) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.tab,
                selectedFeature === key && styles.activeTab
              ]}
              onPress={() => updateDemoState({ selectedFeature: key })}
            >
              <Text style={[
                styles.tabText,
                selectedFeature === key && styles.activeTabText
              ]}>
                {title}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* ES6 optional chaining and function call */}
        {featureRenderers[selectedFeature]?.()}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabContainer: {
    paddingTop: 60,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginHorizontal: 4,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
  },
  activeTab: {
    backgroundColor: '#FF6B6B',
  },
  tabText: {
    fontSize: 13,
    color: '#FF6B6B',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  featureContainer: {
    padding: 20,
  },
  featureTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  codeBlock: {
    backgroundColor: '#2D3748',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  codeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#81C784',
    marginBottom: 8,
  },
  codeText: {
    fontSize: 12,
    color: '#E2E8F0',
    fontFamily: 'monospace',
    lineHeight: 18,
  },
  resultBlock: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#4ECDC4',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  resultText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 4,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: 15,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 15,
  },
  demoButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 120,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#007AFF',
    fontStyle: 'italic',
  },
});

export default ES6FeaturesScreen;