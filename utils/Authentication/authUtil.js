import { ToastAndroid } from 'react-native';
import supabase from '../../supabase/supabase';
import { setImageSliders } from '../../storage/imageSliders';
import { setUserData } from '../../storage/userData';

/**
 * Handles Email/Password Sign-In using Supabase
 */
export const handleEmailLogin = async ({ navigation, setLoading, email, password }) => {
  if (!email || !password) {
    ToastAndroid.show('Please enter both email and password.', ToastAndroid.SHORT);
    return;
  }

  setLoading(true);

  try {
    // ✅ Step 1: Sign in with email and password
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      console.error("❌ Supabase Sign-In Error:", error.message);
      ToastAndroid.show("Invalid email or password.", ToastAndroid.SHORT);
      return;
    }

    const user = data?.user;
    if (!user) {
      ToastAndroid.show("Error fetching user info.", ToastAndroid.SHORT);
      return;
    }

    const userId = user.id;

    // ✅ Step 2: Check if user profile exists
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
      // ✅ Step 3: Build user data payload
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

      // ✅ Step 4: Save locally
      setUserData(userPayload);

      // ✅ Step 5: Cache image sliders if user is in "Exam Preparation"
      if (userPayload.grade === 'Exam Preparation' && userPayload.exam) {
        try {
          const { data: sliders, error: sliderError } = await supabase
            .from('image_sliders')
            .select('*')
            .eq('category', userPayload.exam)
            .order('updated_at', { ascending: false })
            .limit(4);

          if (!sliderError && sliders?.length > 0) {
            setImageSliders(sliders);
            console.log('✅ Slider data cached');
          }
        } catch (sliderErr) {
          console.error("❌ Error caching slider:", sliderErr);
        }
      }

      // ✅ Step 6: Navigate to Home
      navigation.replace('HomeScreen');
    } else {
      // 🚧 No record yet – redirect to profile completion
      navigation.replace('SignuptwoScreen');
    }

  } catch (err) {
    console.error('❌ Error:', err);
    ToastAndroid.show(`Error: ${err?.message || err}`, ToastAndroid.LONG);
  } finally {
    setLoading(false);
  }
};
