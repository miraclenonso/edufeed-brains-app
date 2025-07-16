import AsyncStorage from '@react-native-async-storage/async-storage';
import { ToastAndroid } from 'react-native';
import supabase from '../../supabase/supabase';

/**
 * Checks the user's session and redirects to the appropriate screen:
 * - If no session → OnboardingScreen
 * - If session exists but user profile is incomplete → SignuptwoScreen
 * - If session and full profile exist → HomeScreen
 *
 * The check starts 100ms after splash loads.
 * Final navigation happens 2.9s after splash starts (to allow animation).
 */
export const checkSessionAndRedirect = async (navigation) => {
  // Begin session check after a short delay (to let splash screen start smoothly)
  setTimeout(async () => {
    let targetScreen = 'OnboardingScreen'; // default fallback screen

    // 🔍 Step 1: Check for existing Supabase session
    const { data, error } = await supabase.auth.getSession();

    if (data?.session?.user) {
      const userId = data.session.user.id;

      // 🔍 Step 2: Check if user already has a profile in the "users" table
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id, grade, exam')
        .eq('id', userId)
        .maybeSingle();

      if (userData) {
        // 🧠 Step 3: If user is in "Exam Preparation" grade, fetch image slider
        if (userData.grade === 'Exam Preparation' && userData.exam) {
          try {
            const { data: sliders, error: sliderError } = await supabase
              .from('image_sliders')
              .select('*')
              .eq('category', userData.exam) // e.g., UTME, POST-UTME, etc.
              .order('updated_at', { ascending: false })
              .limit(4);

            // ✅ Save fetched slider data to AsyncStorage (cache it)
            if (!sliderError && sliders?.length > 0) {
              await AsyncStorage.setItem('exam_slider', JSON.stringify(sliders));
              console.log("✅ Exam slider data cached for", userData.exam);
            }
          } catch (err) {
            console.error("❌ Error while caching slider data:", err);
          }
        }

        // ✅ Profile complete, go to Home
        targetScreen = 'HomeScreen';
      } else {
        // 📝 Profile not yet filled → show Sign-up continuation screen
        targetScreen = 'SignuptwoScreen';
      }
    } else {
      // 🚫 No session found, send to Onboarding
      targetScreen = 'HomeScreen';
    }

    // Final step: navigate after splash screen finishes (~2.9s total)
    setTimeout(() => {
      navigation.replace(targetScreen);
    }, 2300); // already waited 100ms before
  }, 100); // start session check after 100ms
};
