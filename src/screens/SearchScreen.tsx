import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StatusBar,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import styles from './styles/SearchStyles';

const CATEGORIES = [
  { id: 1, name: 'Salsa', icon: 'music' },
  { id: 2, name: 'Bachata', icon: 'heart' },
  { id: 3, name: 'Tango', icon: 'star' },
  { id: 4, name: 'Hip Hop', icon: 'zap' },
  { id: 5, name: 'Jazz', icon: 'sun' },
  { id: 6, name: 'Ballet', icon: 'feather' },
];

const RECENT_SEARCHES = ['Festival 2025', 'Salsa night', 'Bachata weekend'];

const SearchScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { user } = useSelector((state: RootState) => state.auth);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleCategoryPress = (name: string) => {
    setActiveCategory(activeCategory === name ? null : name);
    setQuery(name);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent={false} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.headerTitle}>Hello {user?.usr_fname || 'User'}!</Text>
        <Text style={styles.headerSubtitle}>What are you looking for?</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color="#828282" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search events..."
            placeholderTextColor="#aaa"
            value={query}
            onChangeText={setQuery}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Icon name="x" size={18} color="#828282" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Categories</Text>
      <FlatList
        horizontal
        data={CATEGORIES}
        keyExtractor={item => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              activeCategory === item.name && styles.categoryChipActive,
            ]}
            onPress={() => handleCategoryPress(item.name)}
          >
            <Icon
              name={item.icon}
              size={16}
              color={activeCategory === item.name ? '#FFFFFF' : '#1B1A1F'}
            />
            <Text
              style={[
                styles.categoryText,
                activeCategory === item.name && styles.categoryTextActive,
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Recent Searches */}
      <Text style={styles.sectionTitle}>Recent Searches</Text>
      {RECENT_SEARCHES.map(search => (
        <TouchableOpacity
          key={search}
          style={styles.recentItem}
          onPress={() => setQuery(search)}
        >
          <Icon name="clock" size={18} color="#828282" />
          <Text style={styles.recentItemText}>{search}</Text>
          <Icon name="arrow-up-right" size={16} color="#828282" />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default SearchScreen;
