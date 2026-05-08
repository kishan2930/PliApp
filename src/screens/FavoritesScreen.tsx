import React from 'react';
import { View, Text, FlatList, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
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
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent={false} />
      <View style={[styles.headerContainer, { paddingTop: insets.top + 16 }]}>
        <Text style={styles.headerTitle}>
          Hello {user?.usr_fname || 'User'}!
        </Text>
        <Text style={styles.headerSubtitle}>Your favourite events</Text>
      </View>
      <FlatList
        data={favoriteItems}
        keyExtractor={(item, index) =>
          `fav-${item.event_id}-${item.event_date_id}-${index}`
        }
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <Icon name="heart" size={28} color="#E57373" />
            </View>
            <Text style={styles.emptyText}>No favourites yet</Text>
            <Text style={styles.emptySubtext}>
              Tap the heart icon on events to save them here.
            </Text>
          </View>
        }
      />
    </View>
  );
};

export default FavoritesScreen;
