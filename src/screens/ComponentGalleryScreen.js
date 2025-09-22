import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Switch,
  Slider,
  FlatList,
  SectionList,
  Modal,
  Alert,
  Image,
  Button,
  Pressable,
  SafeAreaView,
  Dimensions,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { arrayUtils, spreadUtils } from '../utils/es6Utils';

const { width } = Dimensions.get('window');

const ComponentGalleryScreen = ({ navigation }) => {
  // ES6 destructuring from context
  const { theme } = useAppContext();
  
  // ES6 destructuring with default values for component states
  const [componentStates, setComponentStates] = useState({
    textInputValue: '',
    switchValue: false,
    sliderValue: 50,
    modalVisible: false,
    selectedTab: 'basic',
    isLoading: false,
    ...{} // Spread operator demonstration
  });

  // ES6 destructuring assignment
  const {
    textInputValue,
    switchValue,
    sliderValue,
    modalVisible,
    selectedTab,
    isLoading
  } = componentStates;

  // Mock data for list components using ES6 features
  const [listData] = useState(() => {
    // ES6 array methods and template literals
    return Array.from({ length: 10 }, (_, index) => ({
      id: index + 1,
      title: `Item ${index + 1}`,
      subtitle: `This is the subtitle for item ${index + 1}`,
      value: Math.floor(Math.random() * 100),
      isActive: Math.random() > 0.5
    }));
  });

  // Section data for SectionList using ES6 destructuring and spread
  const sectionData = [
    {
      title: 'Basic Components',
      data: ['Text', 'View', 'Image', 'Button']
    },
    {
      title: 'Input Components', 
      data: ['TextInput', 'Switch', 'Slider']
    },
    {
      title: 'List Components',
      data: ['FlatList', 'SectionList']
    }
  ];

  // ES6 arrow function with destructuring parameters
  const updateComponentState = (updates) => {
    setComponentStates(prevState => ({
      ...prevState, // ES6 spread operator
      ...updates
    }));
  };

  // Component categories using ES6 object shorthand
  const componentCategories = {
    basic: 'Basic Components',
    input: 'Input Components', 
    list: 'List Components',
    layout: 'Layout Components',
    interactive: 'Interactive Components'
  };

  // ES6 template literals and destructuring in render functions
  const renderBasicComponents = () => (
    <View style={styles.categoryContainer}>
      <Text style={[styles.categoryTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
        Basic Components
      </Text>
      
      {/* Text Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>Text Component</Text>
        <Text style={styles.demoText}>Regular text</Text>
        <Text style={[styles.demoText, { fontWeight: 'bold' }]}>Bold text</Text>
        <Text style={[styles.demoText, { fontStyle: 'italic', color: '#007AFF' }]}>
          {/* ES6 template literal */}
          {`Styled text with theme: ${theme}`}
        </Text>
      </View>

      {/* View Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>View Component</Text>
        <View style={styles.viewDemo1}>
          <Text style={styles.viewText}>Colored View</Text>
        </View>
        <View style={styles.viewDemo2}>
          <Text style={styles.viewText}>Rounded View</Text>
        </View>
      </View>

      {/* Image Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>Image Component</Text>
        <Image
          source={{ uri: 'https://picsum.photos/150/100' }}
          style={styles.demoImage}
          resizeMode="cover"
        />
      </View>

      {/* Button Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>Button Component</Text>
        <Button
          title="Press Me!"
          onPress={() => Alert.alert('Button Pressed', 'You pressed the button!')}
          color="#007AFF"
        />
      </View>
    </View>
  );

  // ES6 arrow functions and destructuring
  const renderInputComponents = () => (
    <View style={styles.categoryContainer}>
      <Text style={[styles.categoryTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
        Input Components
      </Text>
      
      {/* TextInput Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>TextInput Component</Text>
        <TextInput
          style={styles.textInput}
          placeholder="Type something here..."
          value={textInputValue}
          onChangeText={(text) => updateComponentState({ textInputValue: text })}
        />
        <Text style={styles.inputDisplay}>
          {/* ES6 template literal */}
          {`You typed: "${textInputValue}"`}
        </Text>
      </View>

      {/* Switch Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>Switch Component</Text>
        <View style={styles.switchContainer}>
          <Text style={styles.switchLabel}>
            {/* ES6 template literal with conditional */}
            {`Switch is ${switchValue ? 'ON' : 'OFF'}`}
          </Text>
          <Switch
            value={switchValue}
            onValueChange={(value) => updateComponentState({ switchValue: value })}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={switchValue ? '#007AFF' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Slider Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>Slider Component</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          value={sliderValue}
          onValueChange={(value) => updateComponentState({ sliderValue: Math.round(value) })}
          minimumTrackTintColor="#007AFF"
          maximumTrackTintColor="#d3d3d3"
          thumbStyle={{ backgroundColor: '#007AFF' }}
        />
        <Text style={styles.sliderValue}>
          {/* ES6 template literal */}
          {`Value: ${sliderValue}`}
        </Text>
      </View>
    </View>
  );

  // ES6 destructuring in FlatList renderItem
  const renderFlatListItem = ({ item, index }) => (
    <View style={styles.listItem}>
      <View style={styles.listItemContent}>
        <Text style={styles.listItemTitle}>{item.title}</Text>
        <Text style={styles.listItemSubtitle}>{item.subtitle}</Text>
      </View>
      <View style={styles.listItemMeta}>
        <Text style={styles.listItemValue}>{item.value}</Text>
        <View style={[styles.statusDot, { backgroundColor: item.isActive ? '#4ECDC4' : '#95A5A6' }]} />
      </View>
    </View>
  );

  // ES6 destructuring in SectionList renderItem and renderSectionHeader
  const renderSectionItem = ({ item }) => (
    <View style={styles.sectionItem}>
      <Text style={styles.sectionItemText}>{item}</Text>
    </View>
  );

  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>{title}</Text>
    </View>
  );

  const renderListComponents = () => (
    <View style={styles.categoryContainer}>
      <Text style={[styles.categoryTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
        List Components
      </Text>
      
      {/* FlatList Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>FlatList Component</Text>
        <FlatList
          data={listData.slice(0, 5)} // ES6 array method
          renderItem={renderFlatListItem}
          keyExtractor={({ id }) => id.toString()} // ES6 destructuring in parameter
          style={styles.flatList}
          showsVerticalScrollIndicator={false}
        />
      </View>

      {/* SectionList Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>SectionList Component</Text>
        <SectionList
          sections={sectionData}
          renderItem={renderSectionItem}
          renderSectionHeader={renderSectionHeader}
          keyExtractor={(item, index) => `${item}-${index}`}
          style={styles.sectionList}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );

  const renderLayoutComponents = () => (
    <View style={styles.categoryContainer}>
      <Text style={[styles.categoryTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
        Layout Components
      </Text>
      
      {/* SafeAreaView Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>SafeAreaView Component</Text>
        <SafeAreaView style={styles.safeAreaDemo}>
          <Text style={styles.safeAreaText}>Content inside SafeAreaView</Text>
        </SafeAreaView>
      </View>

      {/* Modal Component Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>Modal Component</Text>
        <Button
          title="Show Modal"
          onPress={() => updateComponentState({ modalVisible: true })}
        />
        
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => updateComponentState({ modalVisible: false })}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Modal Example</Text>
              <Text style={styles.modalText}>
                This is a modal component demonstration using ES6 features!
              </Text>
              <Button
                title="Close Modal"
                onPress={() => updateComponentState({ modalVisible: false })}
              />
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );

  const renderInteractiveComponents = () => (
    <View style={styles.categoryContainer}>
      <Text style={[styles.categoryTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
        Interactive Components
      </Text>
      
      {/* TouchableOpacity Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>TouchableOpacity Component</Text>
        <TouchableOpacity
          style={styles.touchableButton}
          onPress={() => Alert.alert('TouchableOpacity', 'You pressed TouchableOpacity!')}
          activeOpacity={0.7}
        >
          <Text style={styles.touchableButtonText}>Press Me (TouchableOpacity)</Text>
        </TouchableOpacity>
      </View>

      {/* Pressable Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>Pressable Component</Text>
        <Pressable
          style={({ pressed }) => [
            styles.pressableButton,
            { opacity: pressed ? 0.7 : 1 }
          ]}
          onPress={() => Alert.alert('Pressable', 'You pressed Pressable!')}
        >
          <Text style={styles.pressableButtonText}>Press Me (Pressable)</Text>
        </Pressable>
      </View>

      {/* ActivityIndicator Demo */}
      <View style={styles.componentDemo}>
        <Text style={styles.componentTitle}>ActivityIndicator Component</Text>
        <View style={styles.activityContainer}>
          <ActivityIndicator size="small" color="#007AFF" />
          <ActivityIndicator size="large" color="#FF6B6B" style={{ marginLeft: 20 }} />
        </View>
        <Button
          title={isLoading ? 'Stop Loading' : 'Start Loading'}
          onPress={() => updateComponentState({ isLoading: !isLoading })}
        />
        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        )}
      </View>
    </View>
  );

  // ES6 object with computed property names
  const categoryRenderers = {
    basic: renderBasicComponents,
    input: renderInputComponents,
    list: renderListComponents,
    layout: renderLayoutComponents,
    interactive: renderInteractiveComponents
  };

  // ES6 template literals for dynamic styling
  const dynamicStyles = {
    container: {
      backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F8F9FA'
    }
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {/* ES6 Object.entries with destructuring */}
          {Object.entries(componentCategories).map(([key, title]) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.tab,
                selectedTab === key && styles.activeTab
              ]}
              onPress={() => updateComponentState({ selectedTab: key })}
            >
              <Text style={[
                styles.tabText,
                selectedTab === key && styles.activeTabText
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
        {categoryRenderers[selectedTab]?.()}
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  categoryContainer: {
    padding: 20,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  componentDemo: {
    marginBottom: 30,
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  componentTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333333',
  },
  demoText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333333',
  },
  viewDemo1: {
    backgroundColor: '#007AFF',
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  viewDemo2: {
    backgroundColor: '#FF6B6B',
    padding: 15,
    borderRadius: 20,
    alignItems: 'center',
  },
  viewText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  demoImage: {
    width: '100%',
    height: 100,
    borderRadius: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  inputDisplay: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 16,
    color: '#333333',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderValue: {
    textAlign: 'center',
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  flatList: {
    maxHeight: 200,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  listItemContent: {
    flex: 1,
  },
  listItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  listItemSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  listItemMeta: {
    alignItems: 'center',
  },
  listItemValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  sectionList: {
    maxHeight: 200,
  },
  sectionHeader: {
    backgroundColor: '#F0F0F0',
    padding: 10,
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  sectionItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  sectionItemText: {
    fontSize: 16,
    color: '#333333',
  },
  safeAreaDemo: {
    backgroundColor: '#4ECDC4',
    padding: 20,
    borderRadius: 8,
  },
  safeAreaText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 20,
    width: width * 0.8,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333333',
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
    lineHeight: 24,
  },
  touchableButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  touchableButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  pressableButton: {
    backgroundColor: '#FF6B6B',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  pressableButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  activityContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 12,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#007AFF',
  },
});

export default ComponentGalleryScreen;