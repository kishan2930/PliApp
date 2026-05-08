import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MCIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Event } from '../types';
import styles from './styles/EventCardStyles';

interface EventCardProps {
  item: Event;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const EventCard: React.FC<EventCardProps> = ({
  item,
  isFavorite,
  onToggleFavorite,
}) => {
  const getPriceText = () => {
    if (item.event_price_from === 0 && item.event_price_to === 0) {
      return 'Free';
    }
    if (item.event_price_from === item.event_price_to) {
      return `€${item.event_price_from}`;
    }
    return `€${item.event_price_from} - €${item.event_price_to}`;
  };

  const getDateText = () => {
    if (item.readable_to_date) {
      return `${item.readable_from_date} - ${item.readable_to_date}`;
    }
    return item.readable_from_date;
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.event_profile_img }}
          style={styles.eventImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.topRow}>
          <View style={styles.titleContainer}>
            <Text style={styles.eventName} numberOfLines={1}>
              {item.event_name}
            </Text>
            <View style={styles.dateLocationRow}>
              <Text style={styles.eventDate}>{getDateText()}</Text>
              <Text style={styles.locationText}>
                {item.city}, {item.country}
              </Text>
            </View>
            <Text style={styles.priceText}>{getPriceText()}</Text>
          </View>
          <TouchableOpacity style={styles.arrowIcon}>
            <Icon name="arrow-right" size={20} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        <View style={styles.bottomRow}>
          <View style={styles.tagsContainer}>
            {item.danceStyles.map(ds => (
              <View key={ds.ds_id} style={styles.tag}>
                <Text style={styles.tagText}>{ds.ds_name}</Text>
              </View>
            ))}
          </View>
          <View style={styles.actionsContainer}>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="share-2" size={20} color="#828282" />
            </TouchableOpacity>
            <TouchableOpacity onPress={onToggleFavorite} style={styles.actionButton}>
              <MCIcon
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite ? '#EF4444' : '#828282'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default EventCard;
