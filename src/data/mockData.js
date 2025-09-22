// Mock data demonstrating ES6 features

// ES6 template literals and array methods
export const generateMockUsers = () => {
  const firstNames = ['John', 'Jane', 'Mike', 'Sarah', 'David'];
  const lastNames = ['Doe', 'Smith', 'Johnson', 'Williams', 'Brown'];
  
  // ES6 array methods: map, find, filter
  return firstNames.map((firstName, index) => {
    const lastName = lastNames[index % lastNames.length];
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`;
    
    return {
      id: index + 1,
      name: `${firstName} ${lastName}`, // Template literal
      email,
      avatar: `https://picsum.photos/100/100?random=${index + 1}`,
      isActive: Math.random() > 0.3,
      joinDate: new Date(2020 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28))
    };
  });
};

// ES6 string methods demonstration
export const formatUserName = (name) => {
  if (!name || typeof name !== 'string') return 'Unknown User';
  
  // ES6 string methods: trim, split, map, join
  return name
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

// ES6 string methods: includes, startsWith, endsWith, padStart
export const validateEmail = (email) => {
  if (!email || !email.includes('@')) return false;
  if (!email.includes('.')) return false;
  if (email.startsWith('@') || email.endsWith('@')) return false;
  return true;
};

// Mock posts data with ES6 features
export const generateMockPosts = () => {
  const titles = [
    'Getting Started with React Native',
    'ES6 Features Every Developer Should Know',
    'Building Cross-Platform Mobile Apps',
    'JavaScript Best Practices in 2024',
    'State Management with Context API'
  ];
  
  const authors = generateMockUsers();
  
  // ES6 array methods and destructuring
  return titles.map((title, index) => {
    const { name: authorName, id: authorId } = authors[index % authors.length]; // Destructuring
    
    return {
      id: index + 1,
      title,
      content: `This is the content for "${title}". Lorem ipsum dolor sit amet, consectetur adipiscing elit.`,
      author: authorName,
      authorId,
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      likes: Math.floor(Math.random() * 100),
      comments: Math.floor(Math.random() * 20),
      tags: ['react-native', 'javascript', 'mobile'].filter(() => Math.random() > 0.5) // Random tags
    };
  });
};

// ES6 advanced array methods demonstration
export const arrayMethodsDemo = {
  // Filter method
  getActivePosts: (posts) => posts.filter(post => post.likes > 50),
  
  // Find method
  findPostById: (posts, id) => posts.find(post => post.id === id),
  
  // Some method
  hasPopularPosts: (posts) => posts.some(post => post.likes > 80),
  
  // Every method
  allPostsHaveContent: (posts) => posts.every(post => post.content && post.content.length > 0),
  
  // Reduce method
  getTotalLikes: (posts) => posts.reduce((total, post) => total + post.likes, 0),
  
  // Map and sort combination
  getPostsByPopularity: (posts) => {
    return [...posts] // Spread operator to avoid mutation
      .sort((a, b) => b.likes - a.likes)
      .map(({ id, title, likes }) => ({ id, title, likes })); // Destructuring in map
  },
  
  // Complex array operations
  getPostStatistics: (posts) => {
    const totalPosts = posts.length;
    const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
    const averageLikes = totalPosts > 0 ? Math.round(totalLikes / totalPosts) : 0;
    const mostPopular = posts.reduce((max, post) => post.likes > max.likes ? post : max, posts[0] || {});
    
    return {
      totalPosts,
      totalLikes,
      averageLikes,
      mostPopular: mostPopular.title || 'No posts'
    };
  }
};

// ES6 Promise-based data fetching simulation
export const fetchMockData = (type, delay = 1000) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        switch (type) {
          case 'users':
            resolve(generateMockUsers());
            break;
          case 'posts':
            resolve(generateMockPosts());
            break;
          default:
            reject(new Error(`Unknown data type: ${type}`));
        }
      } catch (error) {
        reject(error);
      }
    }, delay);
  });
};

// ES6 async/await wrapper for data fetching
export const fetchDataAsync = async (type, delay = 1000) => {
  try {
    const data = await fetchMockData(type, delay);
    return { success: true, data, error: null };
  } catch (error) {
    return { success: false, data: null, error: error.message };
  }
};

// ES6 destructuring and spread operator examples
export const dataUtils = {
  // Merge user data with defaults
  mergeUserDefaults: (user) => {
    const defaults = {
      isActive: true,
      notifications: true,
      theme: 'light'
    };
    
    return {
      ...defaults, // Spread defaults first
      ...user, // User data overwrites defaults
      profile: {
        ...defaults.profile,
        ...user.profile // Nested spread
      }
    };
  },
  
  // Extract specific fields from objects
  extractUserInfo: (users) => {
    return users.map(({ id, name, email }) => ({ id, name, email })); // Destructuring in parameter
  },
  
  // Group posts by author
  groupPostsByAuthor: (posts) => {
    return posts.reduce((groups, post) => {
      const { author } = post; // Destructuring
      return {
        ...groups,
        [author]: [...(groups[author] || []), post] // Spread existing posts and add new one
      };
    }, {});
  }
};

export default {
  generateMockUsers,
  generateMockPosts,
  fetchMockData,
  fetchDataAsync,
  arrayMethodsDemo,
  dataUtils
};