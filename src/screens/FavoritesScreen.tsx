import React from 'react';
import { View, Text, FlatList, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleFavorite } from '../store/favoritesSlice';
import { Event } from '../types';
import EventCard from '../components/EventCard';
import styles from './styles/FavoritesStyles';

const FavoritesScreen = () => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const favoriteItems = useSelector(
    (state: RootState) => state.favorites.items,
  );

  const handleToggleFavorite = (item: Event) => {
    dispatch(toggleFavorite(item));
  };

  const renderItem = ({ item }: { item: Event }) => (
    <EventCard
      item={item}
      isFavorite={true}
      onToggleFavorite={() => handleToggleFavorite(item)}
    />
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>
          Hello {user?.usr_fname || 'User'}!
        </Text>
        <Text style={styles.headerSubtitle}>Are you ready to dance?</Text>
      </View>
      <FlatList
        data={favoriteItems}
        keyExtractor={(item, index) =>
          `fav-${item.event_id}-${item.event_date_id}-${index}`
        }
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No favourites yet</Text>
        }
      />
    </View>
  );
};

export default FavoritesScreen;
