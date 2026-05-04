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
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: verticalScale(40),
    paddingHorizontal: scale(24),
  },
  avatarContainer: {
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: scale(20),
    fontFamily: 'Roboto',
    fontWeight: '600',
    color: '#000000',
    marginTop: verticalScale(16),
  },
  userEmail: {
    fontSize: scale(14),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#828282',
    marginTop: verticalScale(4),
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E74C3C',
    borderRadius: scale(8),
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(24),
    marginTop: verticalScale(40),
    gap: scale(8),
  },
  logoutText: {
    fontSize: scale(16),
    fontFamily: 'Roboto',
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default styles;
