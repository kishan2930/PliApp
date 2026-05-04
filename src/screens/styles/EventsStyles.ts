import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const scale = (size: number) => (width / 375) * size;
const verticalScale = (size: number) => (height / 812) * size;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerContainer: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(12),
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
    paddingBottom: verticalScale(16),
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
