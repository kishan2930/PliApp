import { StyleSheet, Platform } from 'react-native';
import { scale, verticalScale } from '../../utils/scaling';

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: scale(16),
    padding: scale(12),
    marginBottom: verticalScale(12),
    flexDirection: 'row',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  imageContainer: {
    width: scale(90),
    height: scale(90),
    borderRadius: scale(12),
    overflow: 'hidden',
    backgroundColor: '#E0E0E0',
  },
  eventImage: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    marginLeft: scale(12),
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
    marginRight: scale(8),
  },
  eventName: {
    fontSize: scale(16),
    fontWeight: '700',
    color: '#1B1A1F',
    lineHeight: scale(22),
  },
  dateLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(4),
    gap: scale(6),
  },
  eventDate: {
    fontSize: scale(11),
    fontWeight: '600',
    color: '#21D393',
    opacity: 1,
  },
  locationText: {
    fontSize: scale(11),
    fontWeight: '400',
    color: '#828282',
  },
  priceText: {
    fontSize: scale(13),
    fontWeight: '600',
    color: '#1B1A1F',
    marginTop: verticalScale(4),
  },
  arrowIcon: {
    width: scale(14),
    height: scale(14),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(2),
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(8),
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
    gap: scale(6),
  },
  tag: {
    borderRadius: scale(20),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    backgroundColor: '#F0FDF5',
    borderWidth: 1,
    borderColor: '#D1FADF',
  },
  tagText: {
    fontSize: scale(10),
    fontWeight: '600',
    color: '#21D393',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    marginLeft: scale(8),
  },
  actionButton: {
    padding: scale(6),
  },
});

export default styles;
