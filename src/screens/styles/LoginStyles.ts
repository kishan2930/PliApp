import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');
const scale = (size: number) => (width / 375) * size;
const verticalScale = (size: number) => (height / 812) * size;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroContainer: {
    width: '100%',
    height: verticalScale(280),
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: scale(40),
    fontFamily: 'Roboto',
    fontWeight: '700',
    color: '#000000',
    letterSpacing: 1,
  },
  heroImagePlaceholder: {
    width: scale(60),
    height: scale(60),
    backgroundColor: '#C0C0C0',
    borderRadius: scale(8),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: verticalScale(16),
  },
  formContainer: {
    paddingHorizontal: scale(24),
    paddingTop: verticalScale(24),
    gap: verticalScale(8),
  },
  inputLabel: {
    fontSize: scale(12),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#000000',
    marginBottom: verticalScale(4),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: scale(6),
    backgroundColor: '#FFFFFF',
    paddingHorizontal: scale(12),
    height: verticalScale(40),
  },
  input: {
    flex: 1,
    fontSize: scale(12),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#000000',
    padding: 0,
  },
  eyeIcon: {
    padding: scale(4),
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: verticalScale(4),
  },
  forgotPasswordText: {
    fontSize: scale(10),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#828282',
  },
  signInButton: {
    backgroundColor: '#E2C300',
    borderRadius: scale(4),
    paddingVertical: verticalScale(10),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    paddingHorizontal: scale(24),
    marginTop: verticalScale(8),
  },
  signInButtonText: {
    fontSize: scale(16),
    fontFamily: 'Roboto',
    fontWeight: '500',
    color: '#1F1F1F',
    textAlign: 'center',
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: verticalScale(8),
  },
  signUpText: {
    fontSize: scale(12),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#000000',
    textAlign: 'center',
  },
  signUpLink: {
    fontSize: scale(12),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#000000',
    textDecorationLine: 'underline',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(16),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E5E5',
  },
  dividerText: {
    marginHorizontal: scale(12),
    fontSize: scale(12),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#828282',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: scale(16),
    marginTop: verticalScale(16),
  },
  socialButton: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(4),
    borderWidth: 1,
    borderColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  guestText: {
    fontSize: scale(12),
    fontFamily: 'Roboto',
    fontWeight: '400',
    color: '#828282',
    textAlign: 'right',
    marginTop: verticalScale(16),
    marginBottom: verticalScale(24),
  },
});

export default styles;
