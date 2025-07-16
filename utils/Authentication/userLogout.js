import { ToastAndroid } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import supabase from '../../supabase/supabase';

export const userLogout = async (navigation) => {
  try {
    await supabase.auth.signOut(); // End session
    await AsyncStorage.removeItem('user_data');
    await AsyncStorage.removeItem('exam_slider');

    ToastAndroid.show('Logged out successfully', ToastAndroid.SHORT);
    navigation.replace('OnboardingScreen');
  } catch (err) {
    console.error("❌ Logout failed:", err);
    ToastAndroid.show('Error logging out. Try again.', ToastAndroid.SHORT);
  }
};
