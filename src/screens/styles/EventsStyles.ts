import { StyleSheet } from 'react-native';
import { scale, verticalScale } from '../../utils/scaling';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  headerContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(16),
  },
  headerTitle: {
    fontSize: scale(28),
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#000000',
  },
  headerSubtitle: {
    fontSize: scale(14),
    fontFamily: 'Roboto',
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
    backgroundColor: '#F2F2F2',
  },
  emptyText: {
    fontSize: scale(14),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#828282',
    textAlign: 'center',
    marginTop: verticalScale(40),
  },
});

export default styles;
