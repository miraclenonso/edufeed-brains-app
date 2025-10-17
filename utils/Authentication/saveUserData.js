import { ToastAndroid } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import supabase from '../../supabase/supabase'; // ✅ Make sure this points to your Supabase config
import { setImageSliders } from '../../storage/imageSliders';
import { setUserData } from '../../storage/userData';

// ✅ Main function for validating and saving user profile data
export const saveUserData = async ({
  userName,
  grade,
  level,
  department,
  Institution,
  course,
  examPrep,
  gender,
  navigation,
  setLoading,
}) => {
  // ✅ Step 1: Basic form validations
  if (userName.trim() === '') {
    ToastAndroid.show('Please enter a username to continue.', ToastAndroid.SHORT);
  } else if (userName.trim().length < 4) {
    ToastAndroid.show('Username cannot be less than 4 characters.', ToastAndroid.SHORT);
  } else if (grade === 'Select your grade') {
    ToastAndroid.show('Please select your grade to continue.', ToastAndroid.SHORT);
  } else if (level === 'Select your level' && grade !== 'Exam Preparation') {
    ToastAndroid.show('Please select your level to continue.', ToastAndroid.SHORT);
  } else if (grade === 'Senior Secondary' && department === "Select your department") {
    ToastAndroid.show('Please select your department to continue.', ToastAndroid.SHORT);
  } else if (grade === 'Higher Institution' && Institution === "Select your institution") {
    ToastAndroid.show('Please select your institution to continue.', ToastAndroid.SHORT);
  } else if (grade === 'Higher Institution' && course === "Select your course") {
    ToastAndroid.show('Please select your course to continue.', ToastAndroid.SHORT);
  } else if (grade === 'Exam Preparation' && examPrep === "Select exam") {
    ToastAndroid.show('Please select the exam you are preparing for.', ToastAndroid.SHORT);
  } else if (gender === 'Select your gender') {
    ToastAndroid.show('Please select your gender to continue.', ToastAndroid.SHORT);
  } else {
    try {
      setLoading(true);
      // ✅ Step 2: Get current authenticated user
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) {
        ToastAndroid.show('User not authenticated. Please sign in again.', ToastAndroid.SHORT);
        setLoading(false);
        return;
      }

      const { id, email, user_metadata } = user;

      // ✅ Step 3: Check if the username is already taken
      const { data: existingUser, error: checkError } = await supabase
        .from('users')
        .select('id')
        .eq('username', userName.toLowerCase())
        .single();

      if (existingUser) {
        ToastAndroid.show('Username is already taken. Please choose another.', ToastAndroid.SHORT);
        setLoading(false);
        return;
      } else if (checkError && checkError.code !== 'PGRST116') {
        // PGRST116 means no match was found, which is okay here
        console.error("❌ Error checking username:", checkError.message);
        ToastAndroid.show('Something went wrong checking username.', ToastAndroid.SHORT);
        setLoading(false);
        return;
      }

      // ✅ Step 4: Prepare the user data to save
      const userPayload = {
        id,
        email,
        name: user_metadata?.full_name || user_metadata?.name || 'Test Name',
        username: userName.toLowerCase(),
        gender,
        grade,
        exam: examPrep !== 'Select exam' ? examPrep : '',
        profile_url: user_metadata?.avatar_url || user_metadata?.picture || '',
        profile_complete: true,
      };

      // ✅ Step 5: Save user data to Supabase users table
      const { error } = await supabase.from('users').upsert(userPayload);
      if (error) {
        console.error("❌ Supabase error:", error.message);
        
        if (error.code === '23505' && error.message.includes('username')) {
          ToastAndroid.show('Username is already taken. Please choose another.', ToastAndroid.SHORT);
        } else {
          ToastAndroid.show('Could not save profile. Please try again.', ToastAndroid.SHORT);
        }
        
        setLoading(false);
      } else {
        // ✅ Step 6: Save to MMKV Storage
        setUserData(userPayload);

        // ✅ Step 7: Cache slider images if it's "Exam Preparation"
        if (userPayload.grade === 'Exam Preparation' && userPayload.exam) {
          try {
            const { data: sliders, error: sliderError } = await supabase
              .from('image_sliders')
              .select('*')
              .eq('category', userPayload.exam) // Only fetch images for that exam category
              .order('updated_at', { ascending: false }) // Prioritize latest images
              .limit(4); // Limit to 4 images only

            if (sliderError) {
              console.error("❌ Error fetching sliders:", sliderError.message);
            } else if (sliders && sliders.length > 0) {
              // ✅ Save the slider data to AsyncStorage for use in the homepage
              setImageSliders(sliders); // ✅ save to MMKV
              console.log("✅ Slider data cached from Signuptwo");
            }
          } catch (sliderErr) {
            console.error("❌ Unexpected error while caching slider:", sliderErr);
          }
        }

        // ✅ Step 8A: Mark notifications as opened for this new user
        await supabase.from('notification_opens').upsert({
          user_id: userPayload.id,
          last_opened: new Date().toISOString(),
        }, {
          onConflict: ['user_id']
        });

        // ✅ Step 8B: Navigate to home after success
        ToastAndroid.show('Profile saved successfully!', ToastAndroid.SHORT);
        navigation.replace("HomeScreen");

      }
    } catch (err) {
      // ✅ Step 9: Catch any unexpected error
      console.error("❌ Unexpected error:", err);
      ToastAndroid.show('Unexpected error occurred. Please try again.', ToastAndroid.SHORT);
      setLoading(false);  
    }
  }
};
