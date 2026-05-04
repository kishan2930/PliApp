import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const scale = (size: number) => (width / 375) * size;
export const verticalScale = (size: number) => (height / 812) * size;
