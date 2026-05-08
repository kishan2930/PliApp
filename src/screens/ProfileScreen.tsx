import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Feather';
import { RootState } from '../store';
import { logout } from '../store/authSlice';
import { RootStackParamList } from '../types';
import styles from './styles/ProfileStyles';

type ProfileNavProp = NativeStackNavigationProp<RootStackParamList>;

const MENU_ITEMS = [
  { icon: 'user', color: '#21D393', label: 'Edit Profile' },
  { icon: 'calendar', color: '#F59E0B', label: 'My Events' },
  { icon: 'settings', color: '#3B82F6', label: 'Settings' },
  { icon: 'help-circle', color: '#8B5CF6', label: 'Help & Support' },
  { icon: 'shield', color: '#EC4899', label: 'Privacy Policy' },
];

const ProfileScreen = () => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const navigation = useNavigation<ProfileNavProp>();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          dispatch(logout());
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          });
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent={false} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.logoutIcon} onPress={handleLogout}>
          <Icon name="log-out" size={22} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <Icon name="user" size={36} color="#21D393" />
        </View>
        <Text style={styles.userName}>
          {user?.usr_fname} {user?.usr_lname}
        </Text>
        <Text style={styles.userEmail}>{user?.usr_email}</Text>
      </View>

      {/* Menu */}
      <Text style={styles.sectionTitle}>Menu</Text>
      {MENU_ITEMS.map(item => (
        <TouchableOpacity key={item.label} style={styles.menuItem}>
          <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
            <Icon name={item.icon} size={18} color={item.color} />
          </View>
          <Text style={styles.menuText}>{item.label}</Text>
          <Icon name="chevron-right" size={18} color="#828282" />
        </TouchableOpacity>
      ))}

      <Text style={styles.versionText}>Version 1.0.0</Text>
    </View>
  );
};

export default ProfileScreen;