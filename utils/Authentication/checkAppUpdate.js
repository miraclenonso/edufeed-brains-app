import DeviceInfo from 'react-native-device-info';
import NetInfo from '@react-native-community/netinfo';
import supabase from '../../supabase/supabase';
import { checkSessionAndRedirect } from '../Authentication/checkSessionAndRedirect';

// helper to wait (ms)
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const checkAppUpdate = async (navigation) => {
  try {
    // 1. Check internet
    const state = await NetInfo.fetch();
    if (!state.isConnected) {
      // ⏳ wait 1.8s on splash, then go to No Internet screen
      await wait(1800);
      navigation.replace('NoInternetConnectionScreen');
      return;
    }

    // 2. Get current version
    const currentVersion = DeviceInfo.getVersion(); // e.g. "1.0.0"

    // 3. Fetch latest update info
    const { data, error } = await supabase
      .from('app_updates')
      .select('*')
      .order('id', { ascending: false })
      .limit(1)
      .single();

    if (error || !data) {
      console.log("Update check failed:", error?.message);
      checkSessionAndRedirect(navigation);
      return;
    }

    const { versionname, required } = data;

    // 4. Compare versions
    if (versionname !== currentVersion) {
      // 🔴 Needs update
      navigation.replace('UpdateappScreen', { data });
    } else {
      // ✅ No update → continue normal flow
      checkSessionAndRedirect(navigation);
    }

  } catch (err) {
    console.log("Update check exception:", err);
    checkSessionAndRedirect(navigation);
  }
};
