import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import apiClient from '../api/apiClient';
import { Event, EventsResponse } from '../types';
import styles from './styles/EventsStyles';

const EventsScreen = () => {
  const insets = useSafeAreaInsets();
  const { user, token } = useSelector((state: RootState) => state.auth);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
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

  const renderItem = ({ item }: { item: Event }) => (
    <View style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
      <Text style={{ fontWeight: '600' }}>{item.event_name}</Text>
      <Text style={{ color: '#828282', marginTop: 4 }}>
        {item.readable_from_date} - {item.city}, {item.country}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        <ActivityIndicator size="large" color="#E2C300" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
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
