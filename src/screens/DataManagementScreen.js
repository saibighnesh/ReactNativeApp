import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  Alert,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { fetchDataAsync, generateMockUsers, generateMockPosts, arrayMethodsDemo } from '../data/mockData';
import { asyncUtils, promiseUtils } from '../utils/es6Utils';

const DataManagementScreen = ({ navigation }) => {
  // ES6 destructuring from context
  const { theme, posts, setPosts, setLoading, isLoading, setError, error } = useAppContext();
  
  // ES6 destructuring with default values for local state
  const [screenState, setScreenState] = useState({
    users: [],
    selectedTab: 'users',
    refreshing: false,
    statistics: null,
    lastUpdated: null,
    ...{} // Spread operator demonstration
  });

  // ES6 destructuring assignment
  const {
    users,
    selectedTab,
    refreshing,
    statistics,
    lastUpdated
  } = screenState;

  // ES6 arrow function with destructuring parameters
  const updateScreenState = (updates) => {
    setScreenState(prevState => ({
      ...prevState, // ES6 spread operator
      ...updates
    }));
  };

  // ES6 async/await function for fetching users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API call with async/await
      const result = await fetchDataAsync('users', 1500);
      
      if (result.success) {
        updateScreenState({ 
          users: result.data,
          lastUpdated: new Date().toLocaleTimeString()
        });
        
        // Calculate statistics using ES6 array methods
        const activeUsers = result.data.filter(({ isActive }) => isActive);
        const totalUsers = result.data.length;
        const activePercentage = Math.round((activeUsers.length / totalUsers) * 100);
        
        updateScreenState({
          statistics: {
            total: totalUsers,
            active: activeUsers.length,
            inactive: totalUsers - activeUsers.length,
            activePercentage
          }
        });
      } else {
        setError(result.error);
        Alert.alert('Error', `Failed to fetch users: ${result.error}`);
      }
    } catch (error) {
      setError(error.message);
      Alert.alert('Error', `Unexpected error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // ES6 async/await function for fetching posts
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API call with async/await
      const result = await fetchDataAsync('posts', 2000);
      
      if (result.success) {
        setPosts(result.data);
        updateScreenState({ 
          lastUpdated: new Date().toLocaleTimeString()
        });
        
        // Calculate post statistics using ES6 array methods
        const postStats = arrayMethodsDemo.getPostStatistics(result.data);
        updateScreenState({ statistics: postStats });
      } else {
        setError(result.error);
        Alert.alert('Error', `Failed to fetch posts: ${result.error}`);
      }
    } catch (error) {
      setError(error.message);
      Alert.alert('Error', `Unexpected error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // ES6 async/await with Promise.all for parallel operations
  const fetchAllData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Parallel async operations using Promise.all
      const [usersResult, postsResult] = await Promise.all([
        fetchDataAsync('users', 1000),
        fetchDataAsync('posts', 1200)
      ]);
      
      // ES6 destructuring and error handling
      if (usersResult.success && postsResult.success) {
        const { data: userData } = usersResult;
        const { data: postData } = postsResult;
        
        updateScreenState({ 
          users: userData,
          lastUpdated: new Date().toLocaleTimeString()
        });
        setPosts(postData);
        
        // Combined statistics using ES6 features
        const combinedStats = {
          users: {
            total: userData.length,
            active: userData.filter(({ isActive }) => isActive).length
          },
          posts: arrayMethodsDemo.getPostStatistics(postData),
          fetchTime: new Date().toISOString()
        };
        
        updateScreenState({ statistics: combinedStats });
        Alert.alert('Success', 'All data fetched successfully!');
      } else {
        const errors = [];
        if (!usersResult.success) errors.push(`Users: ${usersResult.error}`);
        if (!postsResult.success) errors.push(`Posts: ${postsResult.error}`);
        
        const errorMessage = errors.join('\n');
        setError(errorMessage);
        Alert.alert('Partial Error', errorMessage);
      }
    } catch (error) {
      setError(error.message);
      Alert.alert('Error', `Failed to fetch data: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // ES6 async/await with timeout demonstration
  const fetchWithTimeout = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Using async utility with timeout
      const fetchFunction = () => fetchDataAsync(selectedTab, 3000); // Slow request
      const result = await asyncUtils.fetchWithTimeout(fetchFunction, 2000); // 2 second timeout
      
      if (result.success) {
        Alert.alert('Success', 'Data fetched within timeout!');
      } else {
        setError(result.error);
        Alert.alert('Timeout', result.error);
      }
    } catch (error) {
      setError(error.message);
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  // ES6 useCallback with dependencies
  const handleRefresh = useCallback(async () => {
    updateScreenState({ refreshing: true });
    
    try {
      if (selectedTab === 'users') {
        await fetchUsers();
      } else if (selectedTab === 'posts') {
        await fetchPosts();
      } else {
        await fetchAllData();
      }
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      updateScreenState({ refreshing: false });
    }
  }, [selectedTab]); // ES6 dependency array

  // ES6 useEffect with async operations
  useEffect(() => {
    const initializeData = async () => {
      // Initial data load
      if (selectedTab === 'users' && users.length === 0) {
        await fetchUsers();
      } else if (selectedTab === 'posts' && posts.length === 0) {
        await fetchPosts();
      }
    };

    initializeData();
  }, [selectedTab]); // ES6 dependency array with selectedTab

  // ES6 destructuring in FlatList renderItem
  const renderUserItem = ({ item: user, index }) => {
    // ES6 destructuring with renaming and defaults
    const { id, name, email, isActive, joinDate } = user;
    const formattedDate = new Date(joinDate).toLocaleDateString();
    
    return (
      <View style={styles.listItem}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemTitle}>{name}</Text>
          <View style={[
            styles.statusBadge, 
            { backgroundColor: isActive ? '#4ECDC4' : '#95A5A6' }
          ]}>
            <Text style={styles.statusText}>
              {isActive ? 'Active' : 'Inactive'}
            </Text>
          </View>
        </View>
        <Text style={styles.itemSubtitle}>{email}</Text>
        <Text style={styles.itemMeta}>Joined: {formattedDate}</Text>
      </View>
    );
  };

  // ES6 destructuring in FlatList renderItem for posts
  const renderPostItem = ({ item: post, index }) => {
    // ES6 destructuring with computed properties
    const { id, title, author, likes, comments, createdAt } = post;
    const timeAgo = new Date(createdAt).toLocaleDateString();
    
    return (
      <View style={styles.listItem}>
        <Text style={styles.itemTitle}>{title}</Text>
        <Text style={styles.itemSubtitle}>By {author}</Text>
        <View style={styles.postMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="heart" size={16} color="#FF6B6B" />
            <Text style={styles.metaText}>{likes}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="chatbubble" size={16} color="#007AFF" />
            <Text style={styles.metaText}>{comments}</Text>
          </View>
          <Text style={styles.itemMeta}>{timeAgo}</Text>
        </View>
      </View>
    );
  };

  // ES6 object with computed property names for tab data
  const tabData = {
    users: { data: users, renderItem: renderUserItem, emptyText: 'No users found' },
    posts: { data: posts, renderItem: renderPostItem, emptyText: 'No posts found' },
    combined: { data: [...users, ...posts], renderItem: null, emptyText: 'No data found' }
  };

  // ES6 template literals for dynamic styling
  const dynamicStyles = {
    container: {
      backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F8F9FA'
    },
    headerText: {
      color: theme === 'dark' ? '#FFFFFF' : '#333333'
    }
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      {/* Header with controls */}
      <View style={styles.header}>
        <Text style={[styles.title, dynamicStyles.headerText]}>
          Data Management & Async Operations
        </Text>
        
        {lastUpdated && (
          <Text style={styles.lastUpdated}>
            {/* ES6 template literal */}
            {`Last updated: ${lastUpdated}`}
          </Text>
        )}
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {/* ES6 array with object destructuring */}
        {[
          { key: 'users', title: 'Users', icon: 'people' },
          { key: 'posts', title: 'Posts', icon: 'document-text' },
          { key: 'combined', title: 'All Data', icon: 'layers' }
        ].map(({ key, title, icon }) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.tab,
              selectedTab === key && styles.activeTab
            ]}
            onPress={() => updateScreenState({ selectedTab: key })}
          >
            <Ionicons 
              name={icon} 
              size={20} 
              color={selectedTab === key ? '#FFFFFF' : '#007AFF'} 
            />
            <Text style={[
              styles.tabText,
              selectedTab === key && styles.activeTabText
            ]}>
              {title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={selectedTab === 'users' ? fetchUsers : selectedTab === 'posts' ? fetchPosts : fetchAllData}
          disabled={isLoading}
        >
          <Ionicons name="refresh" size={20} color="#FFFFFF" />
          <Text style={styles.actionButtonText}>
            {/* ES6 template literal with conditional */}
            {`Fetch ${selectedTab === 'combined' ? 'All' : selectedTab}`}
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: '#FF6B6B' }]} 
          onPress={fetchWithTimeout}
          disabled={isLoading}
        >
          <Ionicons name="timer" size={20} color="#FFFFFF" />
          <Text style={styles.actionButtonText}>Timeout Test</Text>
        </TouchableOpacity>
      </View>

      {/* Statistics Display */}
      {statistics && (
        <View style={styles.statsContainer}>
          <Text style={[styles.statsTitle, dynamicStyles.headerText]}>Statistics</Text>
          
          {selectedTab === 'combined' ? (
            // Combined statistics display
            <View>
              <Text style={styles.statText}>
                Users: {statistics.users?.total || 0} (Active: {statistics.users?.active || 0})
              </Text>
              <Text style={styles.statText}>
                Posts: {statistics.posts?.totalPosts || 0} (Likes: {statistics.posts?.totalLikes || 0})
              </Text>
              <Text style={styles.statText}>
                Most Popular: {statistics.posts?.mostPopular || 'N/A'}
              </Text>
            </View>
          ) : selectedTab === 'users' ? (
            // User statistics
            <View>
              <Text style={styles.statText}>Total Users: {statistics.total}</Text>
              <Text style={styles.statText}>Active: {statistics.active}</Text>
              <Text style={styles.statText}>Inactive: {statistics.inactive}</Text>
              <Text style={styles.statText}>Active Rate: {statistics.activePercentage}%</Text>
            </View>
          ) : (
            // Post statistics
            <View>
              <Text style={styles.statText}>Total Posts: {statistics.totalPosts}</Text>
              <Text style={styles.statText}>Total Likes: {statistics.totalLikes}</Text>
              <Text style={styles.statText}>Average Likes: {statistics.averageLikes}</Text>
              <Text style={styles.statText}>Most Popular: {statistics.mostPopular}</Text>
            </View>
          )}
        </View>
      )}

      {/* Error Display */}
      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={24} color="#FF6B6B" />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Data List */}
      <View style={styles.listContainer}>
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>
              {/* ES6 template literal */}
              {`Loading ${selectedTab}...`}
            </Text>
          </View>
        ) : selectedTab === 'combined' ? (
          // Combined view with statistics
          <ScrollView 
            style={styles.combinedView}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
          >
            <Text style={[styles.sectionTitle, dynamicStyles.headerText]}>Users ({users.length})</Text>
            {users.slice(0, 3).map((user, index) => (
              <View key={`user-${user.id}`}>
                {renderUserItem({ item: user, index })}
              </View>
            ))}
            
            <Text style={[styles.sectionTitle, dynamicStyles.headerText]}>Posts ({posts.length})</Text>
            {posts.slice(0, 3).map((post, index) => (
              <View key={`post-${post.id}`}>
                {renderPostItem({ item: post, index })}
              </View>
            ))}
          </ScrollView>
        ) : (
          <FlatList
            data={tabData[selectedTab].data}
            renderItem={tabData[selectedTab].renderItem}
            keyExtractor={(item) => `${selectedTab}-${item.id}`}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Ionicons name="folder-open" size={48} color="#CCC" />
                <Text style={styles.emptyText}>{tabData[selectedTab].emptyText}</Text>
              </View>
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  lastUpdated: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
    marginLeft: 6,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  actionContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 15,
    gap: 10,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  statsContainer: {
    margin: 20,
    padding: 15,
    backgroundColor: 'rgba(78, 205, 196, 0.1)',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4ECDC4',
  },
  statsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  statText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 20,
    padding: 15,
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  errorText: {
    flex: 1,
    fontSize: 14,
    color: '#FF6B6B',
    marginLeft: 10,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  listItem: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
  },
  itemSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  itemMeta: {
    fontSize: 12,
    color: '#999',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#007AFF',
    marginTop: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#CCC',
    marginTop: 10,
  },
  combinedView: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 15,
  },
});

export default DataManagementScreen;