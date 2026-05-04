import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/scaling';

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: scale(8),
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    padding: scale(8),
    marginBottom: verticalScale(10),
    flexDirection: 'row',
  },
  imageContainer: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(4),
    overflow: 'hidden',
    backgroundColor: '#E0E0E0',
  },
  eventImage: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    marginLeft: scale(8),
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 1,
    marginRight: scale(4),
  },
  eventName: {
    fontSize: scale(16),
    fontWeight: '600',
    color: '#1B1A1F',
    lineHeight: scale(19),
  },
  dateLocationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScale(2),
  },
  eventDate: {
    fontSize: scale(12),
    fontWeight: '500',
    color: '#34A853',
    opacity: 0.8,
  },
  locationText: {
    fontSize: scale(11),
    fontWeight: '400',
    color: '#828282',
  },
  priceText: {
    fontSize: scale(11),
    fontWeight: '400',
    color: '#828282',
    opacity: 0.8,
    marginTop: verticalScale(1),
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
    marginTop: verticalScale(6),
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
    gap: scale(5),
  },
  tag: {
    borderColor: '#E5E5E5',
    borderRadius: scale(10),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(3),
    backgroundColor: '#F2F2F2',
  },
  tagText: {
    fontSize: scale(10),
    fontWeight: '400',
    color: '#000000',
  },
  actionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginLeft: scale(8),
  },
});

export default styles;
