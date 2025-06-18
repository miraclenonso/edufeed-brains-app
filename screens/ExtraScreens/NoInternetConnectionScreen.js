import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  Alert,
  Platform,
  ScrollView,
} from 'react-native';
import {
  signUpWithGoogle,
  signOut,
  type GoogleCredential,
} from 'react-native-credentials-manager';

const WEB_CLIENT_ID =
  '631047687699-a53cr2raghsieg37rq3kv82qkg53320e.apps.googleusercontent.com'; // Replace with your actual Web client ID

const registerWithGoogleOnAndroid = async (): Promise<GoogleCredential | null> => {
  if (Platform.OS !== 'android') {
    console.warn('Google Sign-In is only available on Android.');
    return null;
  }

  try {
    const credential = await signUpWithGoogle({
      serverClientId: WEB_CLIENT_ID,
      autoSelectEnabled: false,
      nonce: 'OPTIONAL_NONCE_FOR_SECURITY',
    });

    if (credential.type === 'google-signin') {
      const { id, idToken, displayName } = credential;
      console.log('✅ Google Sign-In successful:', { id, idToken, displayName });
      return credential;
    } else {
      console.warn('Unexpected credential type:', credential.type);
      return null;
    }
  } catch (error) {
    console.error('❌ Google Sign-In failed:', error);
    return null;
  }
};

const NoInternetConnectionScreen = () => {
  const [loading, setLoading] = useState(false);
  const [idToken, setIdToken] = useState(''); // ✅ string only, not null

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const result = await registerWithGoogleOnAndroid();
      if (result) {
        setIdToken(result.idToken); // ✅ result.idToken is guaranteed to be a string
        Alert.alert('Success', `Welcome ${result.displayName || 'User'}!`);
      } else {
        Alert.alert('Failed', 'Google Sign-In returned no credential.');
      }
    } catch (e) {
      Alert.alert('Error', 'Google Sign-In failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      setIdToken('');
      Alert.alert('Success', 'Signed out successfully');
    } catch (error) {
      Alert.alert('Error', 'Sign out failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>No Internet Connection</Text>

      <Button
        title={loading ? 'Signing in...' : 'Sign in with Google'}
        onPress={handleGoogleSignIn}
        disabled={loading}
      />

      {idToken !== '' && (
        <>
          <Text style={styles.tokenLabel}>ID Token:</Text>
          <Text selectable style={styles.tokenText}>
            {idToken}
          </Text>

          <View style={{ height: 20 }} />
          <Button title="Sign Out" onPress={handleSignOut} disabled={loading} />
        </>
      )}
    </ScrollView>
  );
};

export default NoInternetConnectionScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 18,
    marginBottom: 20,
  },
  tokenLabel: {
    fontSize: 16,
    marginTop: 30,
    fontWeight: 'bold',
  },
  tokenText: {
    marginTop: 10,
    fontSize: 14,
    color: '#333',
  },
});
