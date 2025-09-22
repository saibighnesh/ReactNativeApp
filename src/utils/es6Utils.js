// ES6 Utility functions demonstrating various ES6 features

// ES6 String methods demonstration
export const stringMethods = {
  // Template literals with expressions
  createGreeting: (name, time = 'day') => {
    const timeGreetings = {
      morning: 'Good morning',
      afternoon: 'Good afternoon',
      evening: 'Good evening',
      day: 'Hello'
    };
    
    return `${timeGreetings[time] || 'Hello'}, ${name}! Welcome to our React Native ES6 Showcase.`;
  },
  
  // String padding methods
  formatId: (id) => {
    return `ID-${String(id).padStart(4, '0')}`; // padStart example
  },
  
  formatPrice: (price) => {
    return `$${price.toFixed(2).padEnd(8, '0')}`; // padEnd example
  },
  
  // String search methods
  searchInText: (text, searchTerm) => {
    const lowerText = text.toLowerCase();
    const lowerTerm = searchTerm.toLowerCase();
    
    return {
      includes: lowerText.includes(lowerTerm),
      startsWith: lowerText.startsWith(lowerTerm),
      endsWith: lowerText.endsWith(lowerTerm),
      indexOf: lowerText.indexOf(lowerTerm)
    };
  },
  
  // String repeat and manipulation
  createProgressBar: (progress, length = 20) => {
    const filled = Math.round((progress / 100) * length);
    const empty = length - filled;
    return `[${'█'.repeat(filled)}${' '.repeat(empty)}] ${progress}%`;
  }
};

// ES6 Array methods with callbacks
export const arrayUtils = {
  // Higher-order functions with callbacks
  processArray: (array, callback) => {
    return array.map(callback); // Callback pattern
  },
  
  // Filter with custom callback
  filterBy: (array, predicate) => {
    return array.filter(predicate); // Predicate callback
  },
  
  // Reduce with callback
  aggregateData: (array, reducer, initialValue) => {
    return array.reduce(reducer, initialValue); // Reducer callback
  },
  
  // forEach with callback (side effects)
  processEach: (array, processor) => {
    array.forEach(processor); // Processor callback
  },
  
  // Complex array operations
  transformAndFilter: (array, transformer, filter) => {
    return array
      .map(transformer) // Transform each item
      .filter(filter); // Filter transformed items
  },
  
  // Chaining array methods
  getTopItems: (array, scoreKey, limit = 5) => {
    return array
      .filter(item => item[scoreKey] !== undefined) // Filter items with score
      .sort((a, b) => b[scoreKey] - a[scoreKey]) // Sort by score descending
      .slice(0, limit) // Take top items
      .map(({ [scoreKey]: score, ...rest }) => ({ // Destructuring with computed property
        ...rest,
        score,
        rank: array.indexOf(rest) + 1
      }));
  }
};

// ES6 Promise utilities
export const promiseUtils = {
  // Basic Promise creation
  delay: (ms) => {
    return new Promise(resolve => {
      setTimeout(resolve, ms);
    });
  },
  
  // Promise with success/failure simulation
  simulateApiCall: (data, shouldFail = false, delay = 1000) => {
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
      }, delay);
    });
  },
  
  // Promise chaining example
  processDataChain: (initialData) => {
    return Promise.resolve(initialData)
      .then(data => ({ ...data, processed: true })) // Add processed flag
      .then(data => ({ ...data, timestamp: Date.now() })) // Add timestamp
      .then(data => ({ ...data, id: Math.random().toString(36).substr(2, 9) })); // Add random ID
  },
  
  // Promise.all example
  fetchMultipleData: async (urls) => {
    const promises = urls.map(url => 
      promiseUtils.simulateApiCall({ url }, false, Math.random() * 2000)
    );
    
    try {
      const results = await Promise.all(promises);
      return {
        success: true,
        data: results,
        count: results.length
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  },
  
  // Promise.race example
  raceRequests: (requests) => {
    const promises = requests.map(req => 
      promiseUtils.simulateApiCall(req.data, req.shouldFail, req.delay)
    );
    
    return Promise.race(promises);
  }
};

// ES6 Async/Await utilities
export const asyncUtils = {
  // Basic async function
  fetchUserData: async (userId) => {
    try {
      await promiseUtils.delay(500); // Simulate network delay
      
      if (!userId) {
        throw new Error('User ID is required');
      }
      
      const userData = {
        id: userId,
        name: `User ${userId}`,
        email: `user${userId}@example.com`,
        createdAt: new Date().toISOString()
      };
      
      return { success: true, data: userData };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  
  // Sequential async operations
  processUserSequentially: async (userIds) => {
    const results = [];
    
    for (const userId of userIds) {
      try {
        const result = await asyncUtils.fetchUserData(userId);
        results.push(result);
      } catch (error) {
        results.push({ success: false, error: error.message, userId });
      }
    }
    
    return results;
  },
  
  // Parallel async operations
  processUserParallel: async (userIds) => {
    try {
      const promises = userIds.map(id => asyncUtils.fetchUserData(id));
      const results = await Promise.all(promises);
      return { success: true, data: results };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },
  
  // Async with timeout
  fetchWithTimeout: async (fetchFunction, timeout = 5000) => {
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Request timeout')), timeout);
    });
    
    try {
      const result = await Promise.race([fetchFunction(), timeoutPromise]);
      return { success: true, data: result };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

// ES6 Destructuring utilities
export const destructuringUtils = {
  // Object destructuring examples
  extractUserInfo: (user) => {
    const {
      id,
      name,
      email,
      profile: { avatar, bio } = {}, // Default destructuring
      settings: { theme = 'light', notifications = true } = {} // Nested with defaults
    } = user;
    
    return { id, name, email, avatar, bio, theme, notifications };
  },
  
  // Array destructuring examples
  processCoordinates: (coordinates) => {
    const [x, y, z = 0] = coordinates; // Default value for z
    const [first, ...rest] = coordinates; // Rest operator
    
    return {
      x, y, z,
      first,
      remaining: rest,
      total: coordinates.length
    };
  },
  
  // Function parameter destructuring
  createUser: ({ name, email, age = 18, ...otherProps }) => {
    return {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      age,
      createdAt: new Date().toISOString(),
      ...otherProps // Spread remaining properties
    };
  },
  
  // Swapping variables with destructuring
  swapValues: (a, b) => {
    [a, b] = [b, a]; // ES6 destructuring swap
    return { a, b };
  }
};

// ES6 Spread operator utilities
export const spreadUtils = {
  // Array spreading
  combineArrays: (...arrays) => {
    return [...new Set([].concat(...arrays))]; // Combine and deduplicate
  },
  
  // Object spreading
  mergeObjects: (...objects) => {
    return objects.reduce((merged, obj) => ({ ...merged, ...obj }), {});
  },
  
  // Function arguments spreading
  calculateSum: (...numbers) => {
    return numbers.reduce((sum, num) => sum + num, 0);
  },
  
  // Cloning with spread
  deepClone: (obj) => {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj.getTime());
    if (obj instanceof Array) return obj.map(item => spreadUtils.deepClone(item));
    
    return Object.keys(obj).reduce((cloned, key) => ({
      ...cloned,
      [key]: spreadUtils.deepClone(obj[key])
    }), {});
  },
  
  // Adding/removing properties
  updateObject: (obj, updates, keysToRemove = []) => {
    const { [keysToRemove[0]]: removed, ...remaining } = obj; // Remove first key
    return {
      ...remaining,
      ...updates
    };
  }
};

// Export all utilities as default
export default {
  stringMethods,
  arrayUtils,
  promiseUtils,
  asyncUtils,
  destructuringUtils,
  spreadUtils
};