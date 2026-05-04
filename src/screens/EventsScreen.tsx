import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { toggleFavorite } from '../store/favoritesSlice';
import apiClient from '../api/apiClient';
import { Event, EventsResponse } from '../types';
import EventCard from '../components/EventCard';
import styles from './styles/EventsStyles';

const EventsScreen = () => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const { user, token } = useSelector((state: RootState) => state.auth);
  const favoriteItems = useSelector(
    (state: RootState) => state.favorites.items,
  );
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      if (!token) return;

      try {
        const response = await apiClient.post<EventsResponse>(
          '/events-listing',
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        if (response.data.success) {
          setEvents(response.data.data.events);
        }
      } catch (error) {
        console.log('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [token]);

  const handleToggleFavorite = (item: Event) => {
    dispatch(toggleFavorite(item));
  };

  const isFavorite = (eventDateId: number) =>
    favoriteItems.some(e => e.event_date_id === eventDateId);

  const renderItem = ({ item }: { item: Event }) => (
    <EventCard
      item={item}
      isFavorite={isFavorite(item.event_date_id)}
      onToggleFavorite={() => handleToggleFavorite(item)}
    />
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#1A1A1A" />
        <ActivityIndicator size="large" color="#21D393" />
      </View>
    );
  }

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
        data={events}
        keyExtractor={(item, index) =>
          `${item.event_id}-${item.event_date_id}-${index}`
        }
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No events found</Text>
        }
      />
    </View>
  );
};

export default EventsScreen;
