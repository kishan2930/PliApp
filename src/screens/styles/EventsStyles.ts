import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/scaling';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(16),
    borderBottomLeftRadius: scale(24),
    borderBottomRightRadius: scale(24),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  headerTitle: {
    fontSize: scale(28),
    fontWeight: '700',
    color: '#1B1A1F',
  },
  headerSubtitle: {
    fontSize: scale(14),
    fontWeight: '400',
    color: '#828282',
    marginTop: verticalScale(4),
  },
  listContainer: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(16),
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: verticalScale(60),
    paddingHorizontal: scale(40),
  },
  emptyIcon: {
    marginBottom: verticalScale(16),
    backgroundColor: '#F0FDF5',
    padding: scale(20),
    borderRadius: scale(24),
  },
  emptyText: {
    fontSize: scale(16),
    fontWeight: '500',
    color: '#828282',
    textAlign: 'center',
    marginTop: verticalScale(8),
  },
  emptySubtext: {
    fontSize: scale(13),
    fontWeight: '400',
    color: '#A0A0A0',
    textAlign: 'center',
    marginTop: verticalScale(4),
  },
});

export default styles;
