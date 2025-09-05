import { Platform, ToastAndroid } from 'react-native';
import { signUpWithGoogle } from 'react-native-credentials-manager';
import supabase from '../../supabase/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setImageSliders } from '../../storage/imageSliders';
import { setUserData } from '../../storage/userData';

/**
 * Web Client ID from Google Cloud Console
 */
const WEB_CLIENT_ID = '631047687699-a53cr2raghsieg37rq3kv82qkg53320e.apps.googleusercontent.com';

/**
 * Handles Google Sign-In for Android devices.
 * Returns Google credentials (id, idToken, displayName) or null if failed.
 */
export const registerWithGoogleOnAndroid = async () => {
  if (Platform.OS !== 'android') {
    console.warn('Google Sign-In is only available on Android.');
    return null;
  }

  try {
    const credential = await signUpWithGoogle({
      serverClientId: WEB_CLIENT_ID,
      autoSelectEnabled: false,
      filterByAuthorizedAccounts: false,
      nonce: 'OPTIONAL_NONCE_FOR_SECURITY',
    });

    if (credential?.type === 'google-signin') {
      console.log('✅ Google Sign-In successful:', credential);
      return credential;
    } else {
      console.warn('Unexpected credential type:', credential?.type);
      return null;
    }
  } catch (error) {
    console.error('❌ Google Sign-In failed:', error);
    return null;
  }
};

/**
 * Signs in to Supabase using a Google ID token.
 * On success, navigates to SignuptwoScreen.
 * On failure, shows a toast error.
 */

export const handleGoogleSignIn = async ({ navigation, setLoading, setIdToken }) => {
  setLoading(true);

  try {
    const result = await registerWithGoogleOnAndroid();

    if (!result?.idToken) {
      ToastAndroid.show('We couldn’t sign you in. Please check your connection and try again.', ToastAndroid.LONG);
      return;
    }

    setIdToken(result.idToken);
    ToastAndroid.show(`Welcome ${result.displayName || 'User'}!`, ToastAndroid.SHORT);

    // ✅ Step 1: Authenticate with Supabase
    const { error: signInError } = await supabase.auth.signInWithIdToken({
      provider: 'google',
      token: result.idToken,
    });

    if (signInError) {
      console.error("❌ Supabase Sign-In Error:", signInError.message);
      ToastAndroid.show('We couldn’t sign you in. Please try again.', ToastAndroid.SHORT);
      return;
    }

    // ✅ Step 2: Get authenticated user from Supabase
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      console.error('❌ Error fetching authenticated user:', userError?.message);
      ToastAndroid.show('Error fetching user info.', ToastAndroid.SHORT);
      return;
    }

    const userId = user.id;

    // ✅ Step 3: Check if user profile exists in `users` table
    const { data: existingUser, error: fetchError } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (fetchError) {
      console.error('❌ Error fetching user profile:', fetchError.message);
      ToastAndroid.show('Error loading profile.', ToastAndroid.SHORT);
      return;
    }

    if (existingUser) {
      // ✅ Step 4: Rebuild payload manually to match your Signuptwo style
      const userPayload = {
        id: existingUser.id,
        email: existingUser.email || user.email || '',
        name: existingUser.name || user.user_metadata?.name || '',
        username: existingUser.username || '',
        gender: existingUser.gender || '',
        grade: existingUser.grade || '',
        exam: existingUser.exam || '',
        profile_url: existingUser.profile_url || user.user_metadata?.avatar_url || '',
        profile_complete: existingUser.profile_complete ?? true,
      };

      // ✅ Step 5: Save full profile to MMKV Storage
      setUserData(userPayload);

      // ✅ Step 6: Save image_slider cache (if applicable)
      if (userPayload.grade === 'Exam Preparation' && userPayload.exam) {
        try {
          const { data: sliders, error: sliderError } = await supabase
            .from('image_sliders')
            .select('*')
            .eq('category', userPayload.exam)
            .order('updated_at', { ascending: false })
            .limit(4);

          if (!sliderError && sliders?.length > 0) {
            setImageSliders(sliders); // ✅ save to MMKV
            console.log('✅ Slider data cached');
          }
        } catch (sliderErr) {
          console.error("❌ Error caching slider:", sliderErr);
        }
      }

      // ✅ Step 7: Navigate to HomeScreen
      navigation.replace('HomeScreen');
    } else {
      // 🚧 New user — send to signup form
      navigation.replace('SignuptwoScreen');
    }

  } catch (err) {
    console.error('Google Sign-In Error:', err);
    ToastAndroid.show(`Error: ${err?.message || err}`, ToastAndroid.LONG);
  } finally {
    setLoading(false);
  }
};
